import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-select',
  imports: [FormsModule],
  templateUrl: './select.html',
  styleUrl: './select.css',
})
export class SelectComponent {
  label = input<string>('');
  options = input<SelectOption[]>([]);
  placeholder = input<string>('Select an option...');
  disabled = input<boolean>(false);
  error = input<string | null>(null);

  // Two-way Model Signal
  value = model<string>('');
}

