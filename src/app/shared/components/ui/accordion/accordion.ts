import { Component, input, signal } from '@angular/core';

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

@Component({
  selector: 'app-accordion',
  imports: [],
  templateUrl: './accordion.html',
  styleUrl: './accordion.css',
})
export class AccordionComponent {
  items = input<AccordionItem[]>([]);
  allowMultiple = input<boolean>(false);

  // Set of opened item IDs
  openItems = signal<Set<string>>(new Set());

  toggleItem(id: string) {
    this.openItems.update((current) => {
      const next = new Set(this.allowMultiple() ? current : []);
      if (current.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  isOpen(id: string): boolean {
    return this.openItems().has(id);
  }
}

