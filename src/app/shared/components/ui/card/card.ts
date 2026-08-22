import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class CardComponent {
  title = input<string | null>(null);
  subtitle = input<string | null>(null);
  hoverEffect = input<boolean>(false);
}

