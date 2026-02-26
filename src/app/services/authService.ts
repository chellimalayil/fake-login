import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class authService {

    private readonly KEY = 'isLoggedIn';

  // hardcoded demo user (fake auth)
  private readonly demoUser = {
    username: 'admin',
    password: 'admin123'
  };
  
  login(username: string, password: string): boolean {
    const ok = username === this.demoUser.username && password === this.demoUser.password;
    if (ok) {
      localStorage.setItem(this.KEY, 'true');
    }
    return ok;
  }

  logout(): void {
    localStorage.removeItem(this.KEY);
  }

   isLoggedIn(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }

}
