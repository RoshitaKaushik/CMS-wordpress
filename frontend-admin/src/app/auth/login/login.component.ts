import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div class="login-wrapper">
      <div class="login-box">
        <h2>Akal CMS Login</h2>
        <form>
          <div class="form-group">
            <label>Email</label>
            <input type="email" placeholder="admin@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="button">Sign In</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper { height: 100vh; display: flex; align-items: center; justify-content: center; background-color: #f4f6f8; font-family: 'Inter', sans-serif; }
    .login-box { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); width: 100%; max-width: 400px; }
    h2 { text-align: center; margin-bottom: 30px; color: #0f172a; font-weight: 700; }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 8px; font-size: 14px; color: #475569; font-weight: 500; }
    input { width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; font-size: 16px; transition: border-color 0.2s; }
    input:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2); }
    button { width: 100%; padding: 12px; background-color: #0f172a; color: white; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; transition: background-color 0.2s; }
    button:hover { background-color: #1e293b; }
  `]
})
export class LoginComponent {}
