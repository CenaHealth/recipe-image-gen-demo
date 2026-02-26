import { Component, OnInit, signal } from '@angular/core';
import { Router, Event, NavigationEnd, RouterOutlet } from '@angular/router';
import { ImageGenerationService } from './image-generation.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  prompt = signal('');
  loading = signal(false);
  imageDataUrl = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  constructor(
    private router: Router,
    private imageService: ImageGenerationService,
  ) {}

  ngOnInit() {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        setTimeout(() => {
          if (window.HSStaticMethods) {
            window.HSStaticMethods.autoInit();
          }
        }, 100);
      }
    });
  }

  onTextareaKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  onInput(event: globalThis.Event) {
    const target = event.target as HTMLTextAreaElement;
    this.prompt.set(target.value);
  }

  submit() {
    const text = this.prompt().trim();
    if (!text || this.loading()) return;

    this.loading.set(true);
    this.errorMessage.set(null);

    this.imageService.generate({ prompt: text }).subscribe({
      next: (res) => {
        this.imageDataUrl.set(`data:${res.mimeType};base64,${res.data}`);
        this.loading.set(false);
      },
      error: (err) => {
        const message =
          err.error?.error || err.message || 'An unexpected error occurred.';
        this.errorMessage.set(message);
        this.loading.set(false);
      },
    });
  }
}
