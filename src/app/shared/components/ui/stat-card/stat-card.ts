import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  imports: [],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCardComponent {
  title = input<string>('Total Revenue');
  value = input<string>('$45,231.89');
  change = input<string>('+20.1%');
  isPositive = input<boolean>(true);
  description = input<string>('from last month');
}

