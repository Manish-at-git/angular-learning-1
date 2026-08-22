import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AvatarComponent } from '../../ui/avatar/avatar';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, AvatarComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {
  brandName = input<string>('QuickStore');
  cartCount = input<number>(0);
  wishlistCount = input<number>(0);
  userName = input<string | null>('Alex Johnson');
  isLoggedIn = input<boolean>(true);

  toggleSidebar = output<void>();
  searchClick = output<void>();
}

