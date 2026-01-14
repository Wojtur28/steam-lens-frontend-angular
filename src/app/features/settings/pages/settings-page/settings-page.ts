import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthSettingsService } from '../../../../core/services/auth-settings.service';
import { UserSettings } from '../../../../models/settings.model';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css'
})
export class SettingsPage {
  private readonly fb = inject(FormBuilder);
  private readonly authSettings = inject(AuthSettingsService);
  private readonly router = inject(Router);

  readonly saved = signal(false);
  readonly showApiKey = signal(false);
  readonly showAccessToken = signal(false);

  readonly form = this.fb.group({
    steamId: ['', [Validators.required, Validators.pattern(/^\d{17}$/)]],
    accessToken: ['', Validators.required],
    apiKey: ['', [Validators.required, Validators.pattern(/^[A-F0-9]{32}$/i)]]
  });

  constructor() {
    const current = this.authSettings.settings();
    this.form.patchValue(current);
  }

  onSubmit(): void {
    if (this.form.valid) {
      const settings = this.form.value as UserSettings;
      this.authSettings.saveSettings(settings);
      this.saved.set(true);
      setTimeout(() => {
        this.saved.set(false);
        this.router.navigate(['/overview']);
      }, 1500);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onClear(): void {
    this.authSettings.clearSettings();
    this.form.reset();
  }

  toggleApiKeyVisibility(): void {
    this.showApiKey.update(v => !v);
  }

  toggleAccessTokenVisibility(): void {
    this.showAccessToken.update(v => !v);
  }

  getFieldError(field: string): string | null {
    const control = this.form.get(field);
    if (!control || !control.errors || !control.touched) return null;

    if (control.errors['required']) return 'This field is required';
    if (control.errors['pattern']) {
      if (field === 'steamId') return 'Steam ID must be 17 digits';
      if (field === 'apiKey') return 'API Key must be 32 hexadecimal characters';
    }
    return 'Invalid value';
  }
}
