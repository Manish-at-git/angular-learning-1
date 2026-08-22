import { Component, input, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  imports: [FormsModule],
  templateUrl: './password-input.html',
  styleUrl: './password-input.css',
})
export class PasswordInputComponent {
  label = input<string>('Password');
  placeholder = input<string>('••••••••');
  disabled = input<boolean>(false);
  error = input<string | null>(null);
  showForgotLink = input<boolean>(false);

  // Two-way Model Signal
  value = model<string>('');

  // Internal reactive state for toggling eye icon
  showPassword = signal<boolean>(false);

  toggleShowPassword() {
    this.showPassword.update((val) => !val);
  }
}

