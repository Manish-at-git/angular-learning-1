import { Component, input, model } from '@angular/core';

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  badge?: string;
}

@Component({
  selector: 'app-radio',
  imports: [],
  templateUrl: './radio.html',
  styleUrl: './radio.css',
})
export class RadioComponent {
  label = input<string>('');
  options = input<RadioOption[]>([]);
  disabled = input<boolean>(false);

  // Two-way Model Signal
  value = model<string>('');

  selectOption(optValue: string) {
    if (!this.disabled()) {
      this.value.set(optValue);
    }
  }
}

