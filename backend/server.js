import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// ---------------------------------------------------------------------------
// POST /api/generate-image
// Accepts { prompt: string, aspectRatio?: string }
// Returns  { mimeType: string, data: string (base64) }
// ---------------------------------------------------------------------------
const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';

app.post('/api/generate-image', async (req, res) => {
  const { prompt, aspectRatio } = req.body;
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'A non-empty "prompt" field is required.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
  }

  const requestBody = {
    contents: [
      {
        parts: [{ text: prompt.trim() }],
      },
    ],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: {
        aspectRatio: aspectRatio || '16:9',
      },
    },
  };

  try {
    const geminiRes = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!geminiRes.ok) {
      const errorBody = await geminiRes.text();
      console.error(`Gemini API error (${geminiRes.status}):`, errorBody);

      const friendlyMessages = {
        429: 'Rate limit exceeded — please wait a minute and try again.',
        401: 'Invalid API key. Check your GEMINI_API_KEY in .env.',
        403: 'API key does not have access to this model.',
      };

      return res.status(geminiRes.status).json({
        error: friendlyMessages[geminiRes.status] || `Gemini API returned ${geminiRes.status}`,
        details: errorBody,
      });
    }

    const data = await geminiRes.json();

    // Extract image from response: candidates[0].content.parts[].inlineData
    const parts = data?.candidates?.[0]?.content?.parts;
    if (!parts || parts.length === 0) {
      console.error('Unexpected Gemini response structure:', JSON.stringify(data, null, 2));
      return res.status(502).json({ error: 'No image data in Gemini response.' });
    }

    const imagePart = parts.find((p) => p.inlineData);
    if (!imagePart) {
      console.error('No inlineData part found:', JSON.stringify(parts, null, 2));
      return res.status(502).json({ error: 'Gemini response did not contain an image.' });
    }

    return res.json({
      mimeType: imagePart.inlineData.mimeType,
      data: imagePart.inlineData.data,
    });
  } catch (err) {
    console.error('Error calling Gemini API:', err);
    return res.status(500).json({ error: 'Internal server error while generating image.' });
  }
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
