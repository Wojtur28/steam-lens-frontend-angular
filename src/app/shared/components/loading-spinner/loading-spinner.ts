import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-container" [class.fullscreen]="fullscreen()">
      <div class="spinner"></div>
      @if (message()) {
        <p class="spinner-message">{{ message() }}</p>
      }
    </div>
  `,
  styles: `
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-md);
      padding: var(--spacing-xl);
    }

    .spinner-container.fullscreen {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(15, 20, 25, 0.8);
      z-index: 1000;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid var(--color-bg-tertiary);
      border-top-color: var(--color-accent-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .spinner-message {
      color: var(--color-text-secondary);
      font-size: var(--font-size-sm);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `
})
export class LoadingSpinnerComponent {
  readonly message = input<string>('');
  readonly fullscreen = input<boolean>(false);
}
