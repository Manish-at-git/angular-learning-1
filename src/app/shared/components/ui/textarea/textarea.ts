import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  imports: [FormsModule],
  templateUrl: './textarea.html',
  styleUrl: './textarea.css',
})
export class TextareaComponent {
  label = input<string>('');
  placeholder = input<string>('');
  rows = input<number>(3);
  disabled = input<boolean>(false);
  error = input<string | null>(null);
  hint = input<string | null>(null);

  // Two-way Model Signal
  value = model<string>('');
}

