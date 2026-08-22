import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  imports: [],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyStateComponent {
  title = input<string>('No items found');
  description = input<string>('Try adjusting your search filters or adding new items.');
  actionLabel = input<string | null>(null);

  action = output<void>();

  handleAction() {
    this.action.emit();
  }
}

