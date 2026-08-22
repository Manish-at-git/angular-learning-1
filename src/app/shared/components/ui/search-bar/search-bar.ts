import { Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBarComponent {
  placeholder = input<string>('Search products, brands, categories...');
  disabled = input<boolean>(false);

  // Two-way Model Signal for search query
  query = model<string>('');

  // Event output when search is submitted
  search = output<string>();
  clear = output<void>();

  handleSubmit() {
    this.search.emit(this.query());
  }

  handleClear() {
    this.query.set('');
    this.clear.emit();
  }
}

