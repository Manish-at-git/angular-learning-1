import { Component, input, output } from '@angular/core';

export type AlertType = 'info' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class AlertComponent {
  type = input<AlertType>('info');
  title = input<string | null>(null);
  dismissible = input<boolean>(false);

  dismissed = output<void>();

  handleDismiss() {
    this.dismissed.emit();
  }
}

