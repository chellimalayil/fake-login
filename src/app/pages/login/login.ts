import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { authService } from '../../services/authService';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  error = '';

  constructor(private auth: authService, private router: Router) {}

  onLogin() {
    this.error = '';
    const ok = this.auth.login(this.username.trim(), this.password);

    if (ok) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Invalid username or password (try admin / admin123)';
    }
  }

}
