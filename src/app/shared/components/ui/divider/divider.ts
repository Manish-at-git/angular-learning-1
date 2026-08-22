import { Component, input } from '@angular/core';

@Component({
  selector: 'app-divider',
  imports: [],
  templateUrl: './divider.html',
  styleUrl: './divider.css',
})
export class DividerComponent {
  label = input<string | null>(null);
  orientation = input<'horizontal' | 'vertical'>('horizontal');
}

