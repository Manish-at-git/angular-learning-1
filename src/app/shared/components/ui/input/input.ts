import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class InputComponent {
  // Read-only Signal Inputs (like React props)
  label = input<string>('');
  placeholder = input<string>('');
  type = input<string>('text');
  disabled = input<boolean>(false);
  error = input<string | null>(null);

  // Two-way Model Signal (React value + onChange combined)
  value = model<string>('');
}

