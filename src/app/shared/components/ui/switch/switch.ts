import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-switch',
  imports: [],
  templateUrl: './switch.html',
  styleUrl: './switch.css',
})
export class SwitchComponent {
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

