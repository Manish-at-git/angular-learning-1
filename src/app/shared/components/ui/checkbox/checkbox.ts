import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  imports: [],
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.css',
})
export class CheckboxComponent {
  label = input<string>('');
  description = input<string>('');
  disabled = input<boolean>(false);

  // Two-way Model Signal
  checked = model<boolean>(false);

  toggle() {
    if (!this.disabled()) {
      this.checked.update((val) => !val);
    }
  }
}

