import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  activeTab = signal<number>(0);
  loginForm = signal({
    email: '',
    password: '',
  });
  registerForm = signal({
    name: '',
    email: '',
    password: '',
  });

  constructor() {
    effect(() => {
      console.log('Active Tab:', this.loginForm());
    });
  }

}
