import { Component, input, model, output } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NavItem {
  label: string;
  route: string;
  icon?: string;
  badge?: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class SidebarComponent {
  isOpen = model<boolean>(false);
  navItems = input<NavItem[]>([
    { label: 'Catalog / Home', route: '/' },
    { label: 'UI Showcase', route: '/ui', badge: 'New' },
    { label: 'Lifecycle Demo', route: '/lifecycle', badge: 'Learn' },
    { label: 'Wishlist', route: '/wishlist' },
    { label: 'Cart', route: '/cart' },
    { label: 'Checkout', route: '/checkout' },
    { label: 'Authentication', route: '/auth' },
  ]);

  close = output<void>();

  handleClose() {
    this.isOpen.set(false);
    this.close.emit();
  }
}

