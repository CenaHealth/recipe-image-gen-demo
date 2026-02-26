import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GenerateImageRequest {
  prompt: string;
  aspectRatio?: string;
}

export interface GenerateImageResponse {
  mimeType: string;
  data: string;
}

export interface GenerateImageError {
  error: string;
  details?: string;
}

@Injectable({ providedIn: 'root' })
export class ImageGenerationService {
  constructor(private http: HttpClient) {}

  generate(request: GenerateImageRequest): Observable<GenerateImageResponse> {
    return this.http.post<GenerateImageResponse>('/api/generate-image', request);
  }
}
