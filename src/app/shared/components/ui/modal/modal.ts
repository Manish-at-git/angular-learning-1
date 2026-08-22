import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class ModalComponent {
  title = input<string>('');
  description = input<string | null>(null);
  size = input<'sm' | 'md' | 'lg' | 'xl'>('md');

  // Two-way Model Signal for open/closed state
  isOpen = model<boolean>(false);

  close = output<void>();

  handleClose() {
    this.isOpen.set(false);
    this.close.emit();
  }
}

