# Phase 5: Frontend UI — Components & Global Styles

> **IMPORTANT**: Execute every step in order. Copy file contents EXACTLY.
> All paths are relative to `/Users/shivamkumar/Desktop/new/frontend`.

---

## Step 5.1: Create Global Styles

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/styles.css`

Replace the ENTIRE file content with:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

/* ===== CSS VARIABLES ===== */
:root {
  --bg-primary: #0f0f23;
  --bg-secondary: #1a1a2e;
  --bg-card: #16213e;
  --bg-card-hover: #1e2a4a;
  --bg-input: #1e293b;
  --bg-modal-overlay: rgba(0, 0, 0, 0.6);
  --color-primary: #6c63ff;
  --color-primary-hover: #5a52d5;
  --color-primary-glow: rgba(108, 99, 255, 0.3);
  --color-accent: #e94560;
  --color-accent-hover: #d63851;
  --color-success: #4ade80;
  --color-success-bg: rgba(74, 222, 128, 0.15);
  --color-warning: #fbbf24;
  --color-warning-bg: rgba(251, 191, 36, 0.15);
  --color-danger: #ef4444;
  --color-danger-bg: rgba(239, 68, 68, 0.15);
  --color-info: #38bdf8;
  --color-info-bg: rgba(56, 189, 248, 0.15);
  --text-primary: #e2e8f0;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --text-inverse: #0f172a;
  --border-color: #2d3748;
  --border-light: #374151;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
  --shadow-xl: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 20px var(--color-primary-glow);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 9999px;
  --transition-fast: all 0.15s ease;
  --transition: all 0.3s ease;
  --transition-slow: all 0.5s ease;
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

/* ===== RESET ===== */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-family);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: var(--transition-fast);
}

a:hover {
  color: var(--color-primary-hover);
  text-decoration: underline;
}

button {
  font-family: var(--font-family);
  cursor: pointer;
  border: none;
  outline: none;
  transition: var(--transition);
}

input,
textarea,
select {
  font-family: var(--font-family);
  outline: none;
  border: none;
  transition: var(--transition);
}

/* ===== UTILITY CLASSES ===== */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ===== BUTTON STYLES ===== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: var(--transition);
  border: none;
  cursor: pointer;
}

.btn-primary {
  background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
  color: white;
  box-shadow: var(--shadow-md);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow), var(--shadow-lg);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-secondary {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-light);
}

.btn-danger {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.btn-danger:hover {
  background: var(--color-danger);
  color: white;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.8rem;
}

.btn-lg {
  padding: 14px 28px;
  font-size: 1rem;
  border-radius: var(--radius-md);
}

/* ===== FORM STYLES ===== */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.3px;
}

.form-group input,
.form-group textarea,
.form-group select {
  padding: 12px 16px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 0.95rem;
  transition: var(--transition);
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-glow);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-muted);
}

.form-group select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
}

.form-group select option {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

/* ===== BADGE STYLES ===== */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.badge-high {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

.badge-medium {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}

.badge-low {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.badge-todo {
  background: var(--color-info-bg);
  color: var(--color-info);
}

.badge-in-progress {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}

.badge-done {
  background: var(--color-success-bg);
  color: var(--color-success);
}

/* ===== ANIMATIONS ===== */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-fade-in {
  animation: fadeIn 0.4s ease forwards;
}

.animate-slide-up {
  animation: slideUp 0.5s ease forwards;
}

/* ===== SCROLLBAR ===== */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-primary);
}

::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}
```

---

## Step 5.2: Update index.html

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/index.html`

Replace the ENTIRE file content with:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>TaskFlow — Task Manager</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="TaskFlow - A modern task management application built with Angular and Node.js">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

---

## Step 5.3: Create Navbar Component — TypeScript

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/shared/components/navbar/navbar.component.ts`

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
```

---

## Step 5.4: Create Navbar Component — HTML

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/shared/components/navbar/navbar.component.html`

```html
<nav class="navbar">
  <div class="navbar-container">
    <a routerLink="/tasks" class="navbar-brand">
      <span class="brand-icon">✦</span>
      <span class="brand-text">TaskFlow</span>
    </a>

    @if (authService.isLoggedIn()) {
      <div class="navbar-right">
        <div class="user-info">
          <div class="user-avatar">
            {{ authService.currentUser()?.name?.charAt(0)?.toUpperCase() }}
          </div>
          <span class="user-name">{{ authService.currentUser()?.name }}</span>
        </div>
        <button class="btn-logout" (click)="logout()">
          <span class="logout-icon">⏻</span>
          <span class="logout-text">Logout</span>
        </button>
      </div>
    }
  </div>
</nav>
```

---

## Step 5.5: Create Navbar Component — CSS

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/shared/components/navbar/navbar.component.css`

```css
.navbar {
  background: rgba(26, 26, 46, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 0 24px;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text-primary);
  font-size: 1.3rem;
  font-weight: 700;
}

.navbar-brand:hover {
  text-decoration: none;
  color: var(--text-primary);
}

.brand-icon {
  font-size: 1.5rem;
  background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-text {
  background: linear-gradient(135deg, var(--text-primary), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
  color: white;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.btn-logout {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: var(--radius-sm);
  color: var(--color-danger);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.btn-logout:hover {
  background: var(--color-danger);
  color: white;
  border-color: var(--color-danger);
  transform: translateY(-1px);
}

.logout-icon {
  font-size: 1rem;
}

@media (max-width: 600px) {
  .user-name {
    display: none;
  }

  .logout-text {
    display: none;
  }

  .navbar {
    padding: 0 16px;
  }
}
```

---

## Step 5.6: Create Login Component — TypeScript

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/login/login.component.ts`

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/tasks']);
    }
  }

  onSubmit(): void {
    // Validate fields
    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Login failed. Please try again.';
        this.isLoading = false;
      },
    });
  }
}
```

---

## Step 5.7: Create Login Component — HTML

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/login/login.component.html`

```html
<div class="auth-container">
  <div class="auth-card animate-slide-up">
    <div class="auth-header">
      <div class="auth-icon">✦</div>
      <h1>Welcome Back</h1>
      <p>Sign in to continue to TaskFlow</p>
    </div>

    @if (errorMessage) {
      <div class="error-alert">
        <span class="error-icon">⚠</span>
        {{ errorMessage }}
      </div>
    }

    <form (ngSubmit)="onSubmit()" class="auth-form">
      <div class="form-group">
        <label for="email">Email Address</label>
        <input
          type="email"
          id="email"
          [(ngModel)]="email"
          name="email"
          placeholder="you@example.com"
          required
          autocomplete="email"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          type="password"
          id="password"
          [(ngModel)]="password"
          name="password"
          placeholder="Enter your password"
          required
          autocomplete="current-password"
        />
      </div>

      <button type="submit" class="btn btn-primary btn-lg btn-full" [disabled]="isLoading">
        @if (isLoading) {
          <span class="spinner"></span>
          Signing in...
        } @else {
          Sign In
        }
      </button>
    </form>

    <p class="auth-footer">
      Don't have an account?
      <a routerLink="/register">Create one here</a>
    </p>
  </div>
</div>
```

---

## Step 5.8: Create Login Component — CSS

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/login/login.component.css`

```css
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background:
    radial-gradient(ellipse at top left, rgba(108, 99, 255, 0.15), transparent 50%),
    radial-gradient(ellipse at bottom right, rgba(233, 69, 96, 0.1), transparent 50%),
    var(--bg-primary);
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: rgba(26, 26, 46, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-xl);
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}

.auth-icon {
  font-size: 2.5rem;
  margin-bottom: 12px;
  background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.auth-header h1 {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.auth-header p {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--color-danger-bg);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-sm);
  color: var(--color-danger);
  font-size: 0.85rem;
  margin-bottom: 20px;
  animation: fadeIn 0.3s ease;
}

.error-icon {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.auth-form {
  display: flex;
  flex-direction: column;
}

.btn-full {
  width: 100%;
  margin-top: 8px;
}

.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.auth-footer {
  text-align: center;
  margin-top: 24px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.auth-footer a {
  color: var(--color-primary);
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
```

---

## Step 5.9: Create Register Component — TypeScript

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/register/register.component.ts`

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/tasks']);
    }
  }

  onSubmit(): void {
    // Validate fields
    if (!this.name.trim() || !this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.name.trim(), this.email.trim(), this.password).subscribe({
      next: () => {
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
        this.isLoading = false;
      },
    });
  }
}
```

---

## Step 5.10: Create Register Component — HTML

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/register/register.component.html`

```html
<div class="auth-container">
  <div class="auth-card animate-slide-up">
    <div class="auth-header">
      <div class="auth-icon">✦</div>
      <h1>Create Account</h1>
      <p>Join TaskFlow and get organized</p>
    </div>

    @if (errorMessage) {
      <div class="error-alert">
        <span class="error-icon">⚠</span>
        {{ errorMessage }}
      </div>
    }

    <form (ngSubmit)="onSubmit()" class="auth-form">
      <div class="form-group">
        <label for="name">Full Name</label>
        <input
          type="text"
          id="name"
          [(ngModel)]="name"
          name="name"
          placeholder="John Doe"
          required
          autocomplete="name"
        />
      </div>

      <div class="form-group">
        <label for="email">Email Address</label>
        <input
          type="email"
          id="email"
          [(ngModel)]="email"
          name="email"
          placeholder="you@example.com"
          required
          autocomplete="email"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          type="password"
          id="password"
          [(ngModel)]="password"
          name="password"
          placeholder="At least 6 characters"
          required
          autocomplete="new-password"
        />
      </div>

      <div class="form-group">
        <label for="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          [(ngModel)]="confirmPassword"
          name="confirmPassword"
          placeholder="Re-enter your password"
          required
          autocomplete="new-password"
        />
      </div>

      <button type="submit" class="btn btn-primary btn-lg btn-full" [disabled]="isLoading">
        @if (isLoading) {
          <span class="spinner"></span>
          Creating account...
        } @else {
          Create Account
        }
      </button>
    </form>

    <p class="auth-footer">
      Already have an account?
      <a routerLink="/login">Sign in</a>
    </p>
  </div>
</div>
```

---

## Step 5.11: Create Register Component — CSS

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/auth/register/register.component.css`

```css
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background:
    radial-gradient(ellipse at top left, rgba(108, 99, 255, 0.15), transparent 50%),
    radial-gradient(ellipse at bottom right, rgba(233, 69, 96, 0.1), transparent 50%),
    var(--bg-primary);
}

.auth-card {
  width: 100%;
  max-width: 420px;
  background: rgba(26, 26, 46, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-xl);
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}

.auth-icon {
  font-size: 2.5rem;
  margin-bottom: 12px;
  background: linear-gradient(135deg, var(--color-primary), #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.auth-header h1 {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.auth-header p {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--color-danger-bg);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-sm);
  color: var(--color-danger);
  font-size: 0.85rem;
  margin-bottom: 20px;
  animation: fadeIn 0.3s ease;
}

.error-icon {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.auth-form {
  display: flex;
  flex-direction: column;
}

.btn-full {
  width: 100%;
  margin-top: 8px;
}

.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.auth-footer {
  text-align: center;
  margin-top: 24px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.auth-footer a {
  color: var(--color-primary);
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
```

---

## Step 5.12: Create Task List Component — TypeScript

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-list/task-list.component.ts`

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../../core/services/task.service';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent implements OnInit {
  tasks = signal<Task[]>([]);
  filteredTasks = signal<Task[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');
  searchQuery = '';
  statusFilter = 'all';
  priorityFilter = 'all';

  // Modal state
  showForm = signal(false);
  editingTask = signal<Task | null>(null);

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.applyFilters();
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to load tasks');
        this.isLoading.set(false);
      },
    });
  }

  applyFilters(): void {
    let result = [...this.tasks()];

    // Search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (this.statusFilter !== 'all') {
      result = result.filter((task) => task.status === this.statusFilter);
    }

    // Priority filter
    if (this.priorityFilter !== 'all') {
      result = result.filter((task) => task.priority === this.priorityFilter);
    }

    this.filteredTasks.set(result);
  }

  openCreateForm(): void {
    this.editingTask.set(null);
    this.showForm.set(true);
  }

  openEditForm(task: Task): void {
    this.editingTask.set(task);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingTask.set(null);
  }

  onTaskSaved(): void {
    this.closeForm();
    this.loadTasks();
  }

  deleteTask(task: Task): void {
    if (!confirm(`Are you sure you want to delete "${task.title}"?`)) {
      return;
    }

    this.taskService.deleteTask(task._id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to delete task');
      },
    });
  }

  toggleStatus(task: Task): void {
    const statusOrder: Array<'todo' | 'in-progress' | 'done'> = ['todo', 'in-progress', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];

    this.taskService.updateTask(task._id, { status: nextStatus }).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to update task');
      },
    });
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'todo': 'To Do',
      'in-progress': 'In Progress',
      'done': 'Done',
    };
    return labels[status] || status;
  }

  getPriorityLabel(priority: string): string {
    const labels: Record<string, string> = {
      'low': 'Low',
      'medium': 'Medium',
      'high': 'High',
    };
    return labels[priority] || priority;
  }

  getTaskStats(): { total: number; todo: number; inProgress: number; done: number } {
    const all = this.tasks();
    return {
      total: all.length,
      todo: all.filter((t) => t.status === 'todo').length,
      inProgress: all.filter((t) => t.status === 'in-progress').length,
      done: all.filter((t) => t.status === 'done').length,
    };
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  isOverdue(dateStr: string | null, status: string): boolean {
    if (!dateStr || status === 'done') return false;
    return new Date(dateStr) < new Date();
  }
}
```

---

## Step 5.13: Create Task List Component — HTML

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-list/task-list.component.html`

```html
<app-navbar></app-navbar>

<main class="dashboard">
  <div class="container">
    <!-- Header -->
    <div class="dashboard-header animate-fade-in">
      <div class="header-left">
        <h1>My Tasks</h1>
        <p class="header-subtitle">Manage and track your work</p>
      </div>
      <button class="btn btn-primary btn-lg" (click)="openCreateForm()">
        <span>+</span> New Task
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid animate-fade-in">
      <div class="stat-card">
        <div class="stat-value">{{ getTaskStats().total }}</div>
        <div class="stat-label">Total Tasks</div>
      </div>
      <div class="stat-card stat-todo">
        <div class="stat-value">{{ getTaskStats().todo }}</div>
        <div class="stat-label">To Do</div>
      </div>
      <div class="stat-card stat-progress">
        <div class="stat-value">{{ getTaskStats().inProgress }}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card stat-done">
        <div class="stat-value">{{ getTaskStats().done }}</div>
        <div class="stat-label">Done</div>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-bar animate-fade-in">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          [(ngModel)]="searchQuery"
          (ngModelChange)="applyFilters()"
        />
      </div>
      <div class="filter-group">
        <select [(ngModel)]="statusFilter" (ngModelChange)="applyFilters()">
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select [(ngModel)]="priorityFilter" (ngModelChange)="applyFilters()">
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>

    <!-- Error Message -->
    @if (errorMessage()) {
      <div class="error-alert">
        <span>⚠</span> {{ errorMessage() }}
      </div>
    }

    <!-- Loading State -->
    @if (isLoading()) {
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <p>Loading tasks...</p>
      </div>
    }

    <!-- Empty State -->
    @if (!isLoading() && filteredTasks().length === 0) {
      <div class="empty-state animate-fade-in">
        <div class="empty-icon">📋</div>
        <h2>No tasks found</h2>
        @if (searchQuery || statusFilter !== 'all' || priorityFilter !== 'all') {
          <p>Try adjusting your filters</p>
        } @else {
          <p>Create your first task to get started!</p>
          <button class="btn btn-primary" (click)="openCreateForm()">
            <span>+</span> Create Task
          </button>
        }
      </div>
    }

    <!-- Task Grid -->
    @if (!isLoading() && filteredTasks().length > 0) {
      <div class="task-grid">
        @for (task of filteredTasks(); track task._id; let i = $index) {
          <div class="task-card animate-fade-in" [style.animation-delay]="(i * 0.05) + 's'">
            <div class="task-card-header">
              <div class="task-badges">
                <span class="badge" [ngClass]="'badge-' + task.priority">
                  {{ getPriorityLabel(task.priority) }}
                </span>
                <span
                  class="badge badge-status"
                  [ngClass]="'badge-' + task.status"
                  (click)="toggleStatus(task)"
                  title="Click to change status"
                >
                  {{ getStatusLabel(task.status) }}
                </span>
              </div>
              <div class="task-actions">
                <button class="action-btn edit-btn" (click)="openEditForm(task)" title="Edit task">
                  ✏️
                </button>
                <button class="action-btn delete-btn" (click)="deleteTask(task)" title="Delete task">
                  🗑️
                </button>
              </div>
            </div>

            <h3 class="task-title" [class.task-done]="task.status === 'done'">
              {{ task.title }}
            </h3>

            @if (task.description) {
              <p class="task-description">{{ task.description }}</p>
            }

            <div class="task-footer">
              <span
                class="task-date"
                [class.overdue]="isOverdue(task.dueDate, task.status)"
              >
                📅 {{ formatDate(task.dueDate) }}
              </span>
            </div>
          </div>
        }
      </div>
    }
  </div>
</main>

<!-- Task Form Modal -->
@if (showForm()) {
  <app-task-form
    [task]="editingTask()"
    (close)="closeForm()"
    (saved)="onTaskSaved()"
  ></app-task-form>
}
```

---

## Step 5.14: Create Task List Component — CSS

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-list/task-list.component.css`

```css
.dashboard {
  padding: 32px 0;
  min-height: calc(100vh - 64px);
}

/* Header */
.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.header-left h1 {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
}

.header-subtitle {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  text-align: center;
  transition: var(--transition);
}

.stat-card:hover {
  border-color: var(--border-light);
  transform: translateY(-2px);
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 6px;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-todo .stat-value {
  color: var(--color-info);
}

.stat-progress .stat-value {
  color: var(--color-warning);
}

.stat-done .stat-value {
  color: var(--color-success);
}

/* Filters */
.filters-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  min-width: 200px;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.9rem;
  pointer-events: none;
}

.search-box input {
  width: 100%;
  padding: 12px 16px 12px 40px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 0.9rem;
}

.search-box input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-glow);
}

.search-box input::placeholder {
  color: var(--text-muted);
}

.filter-group {
  display: flex;
  gap: 8px;
}

.filter-group select {
  padding: 12px 36px 12px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: 0.85rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  cursor: pointer;
}

.filter-group select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-glow);
}

.filter-group select option {
  background: var(--bg-secondary);
}

/* Error Alert */
.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--color-danger-bg);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-sm);
  color: var(--color-danger);
  font-size: 0.85rem;
  margin-bottom: 20px;
}

/* Loading */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 16px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border-color);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-container p {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
  gap: 12px;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 8px;
}

.empty-state h2 {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-primary);
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 8px;
}

/* Task Grid */
.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.task-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-card:hover {
  border-color: var(--border-light);
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.task-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.task-badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.badge-status {
  cursor: pointer;
  transition: var(--transition-fast);
}

.badge-status:hover {
  opacity: 0.8;
  transform: scale(1.05);
}

.task-actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: var(--transition-fast);
}

.task-card:hover .task-actions {
  opacity: 1;
}

.action-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  background: transparent;
  border: none;
  font-size: 0.85rem;
  cursor: pointer;
  transition: var(--transition-fast);
}

.edit-btn:hover {
  background: var(--color-primary-glow);
}

.delete-btn:hover {
  background: var(--color-danger-bg);
}

.task-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
}

.task-title.task-done {
  text-decoration: line-through;
  color: var(--text-muted);
}

.task-description {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-footer {
  display: flex;
  align-items: center;
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px solid var(--border-color);
}

.task-date {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.task-date.overdue {
  color: var(--color-danger);
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard {
    padding: 20px 0;
  }

  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .filters-bar {
    flex-direction: column;
  }

  .search-box {
    width: 100%;
  }

  .filter-group {
    width: 100%;
  }

  .filter-group select {
    flex: 1;
  }

  .task-grid {
    grid-template-columns: 1fr;
  }

  .task-actions {
    opacity: 1;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .stat-card {
    padding: 14px;
  }

  .stat-value {
    font-size: 1.4rem;
  }
}
```

---

## Step 5.15: Create Task Form Component — TypeScript

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-form/task-form.component.ts`

```typescript
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task, CreateTaskPayload, UpdateTaskPayload } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  title = '';
  description = '';
  status: 'todo' | 'in-progress' | 'done' = 'todo';
  priority: 'low' | 'medium' | 'high' = 'medium';
  dueDate = '';
  errorMessage = '';
  isLoading = false;

  get isEditing(): boolean {
    return this.task !== null;
  }

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    if (this.task) {
      this.title = this.task.title;
      this.description = this.task.description;
      this.status = this.task.status;
      this.priority = this.task.priority;
      this.dueDate = this.task.dueDate
        ? new Date(this.task.dueDate).toISOString().split('T')[0]
        : '';
    }
  }

  onSubmit(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'Title is required';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    if (this.isEditing && this.task) {
      const payload: UpdateTaskPayload = {
        title: this.title.trim(),
        description: this.description.trim(),
        status: this.status,
        priority: this.priority,
        dueDate: this.dueDate || null,
      };

      this.taskService.updateTask(this.task._id, payload).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to update task';
          this.isLoading = false;
        },
      });
    } else {
      const payload: CreateTaskPayload = {
        title: this.title.trim(),
        description: this.description.trim(),
        status: this.status,
        priority: this.priority,
        dueDate: this.dueDate || undefined,
      };

      this.taskService.createTask(payload).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to create task';
          this.isLoading = false;
        },
      });
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.close.emit();
    }
  }
}
```

---

## Step 5.16: Create Task Form Component — HTML

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-form/task-form.component.html`

```html
<div class="modal-overlay" (click)="onOverlayClick($event)">
  <div class="modal-card animate-slide-up">
    <div class="modal-header">
      <h2>{{ isEditing ? 'Edit Task' : 'Create New Task' }}</h2>
      <button class="modal-close" (click)="close.emit()">✕</button>
    </div>

    @if (errorMessage) {
      <div class="error-alert">
        <span>⚠</span> {{ errorMessage }}
      </div>
    }

    <form (ngSubmit)="onSubmit()" class="modal-form">
      <div class="form-group">
        <label for="title">Title *</label>
        <input
          type="text"
          id="title"
          [(ngModel)]="title"
          name="title"
          placeholder="What needs to be done?"
          required
          maxlength="100"
        />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          [(ngModel)]="description"
          name="description"
          placeholder="Add some details..."
          rows="3"
          maxlength="500"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="status">Status</label>
          <select id="status" [(ngModel)]="status" name="status">
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div class="form-group">
          <label for="priority">Priority</label>
          <select id="priority" [(ngModel)]="priority" name="priority">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="dueDate">Due Date</label>
        <input
          type="date"
          id="dueDate"
          [(ngModel)]="dueDate"
          name="dueDate"
        />
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" (click)="close.emit()">
          Cancel
        </button>
        <button type="submit" class="btn btn-primary" [disabled]="isLoading">
          @if (isLoading) {
            <span class="spinner"></span>
            Saving...
          } @else {
            {{ isEditing ? 'Save Changes' : 'Create Task' }}
          }
        </button>
      </div>
    </form>
  </div>
</div>
```

---

## Step 5.17: Create Task Form Component — CSS

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/features/tasks/task-form/task-form.component.css`

```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-modal-overlay);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.modal-header h2 {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
}

.modal-close {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  font-size: 1.1rem;
  cursor: pointer;
  transition: var(--transition-fast);
  border: none;
}

.modal-close:hover {
  background: var(--bg-card);
  color: var(--text-primary);
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--color-danger-bg);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-sm);
  color: var(--color-danger);
  font-size: 0.85rem;
  margin-bottom: 20px;
}

.modal-form {
  display: flex;
  flex-direction: column;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 480px) {
  .modal-card {
    padding: 24px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
```

---

## Step 5.18: Update App Component — TypeScript

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/app/app.component.ts`

Replace the ENTIRE file content with:

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'TaskFlow';
}
```

---

## Step 5.19: Update App Component — HTML

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/app/app.component.html`

Replace the ENTIRE file content with:

```html
<router-outlet></router-outlet>
```

---

## Step 5.20: Update App Component — CSS

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/app/app.component.css`

Replace the ENTIRE file content with:

```css
:host {
  display: block;
  min-height: 100vh;
}
```

---

## Step 5.21: Verify Phase 5 — Build Check

**Action**: Run command

```bash
cd /Users/shivamkumar/Desktop/new/frontend && npx ng build 2>&1 | tail -20
```

> **Expected**: Build should succeed with output like "Build at: ..." and "Output size: ...".
> **If there are TypeScript errors**: Read the exact error message. Common fixes:
> - If it says a file cannot be found: Check the file path exists with `ls`
> - If it says a module cannot be found: The import path may be wrong. Check the exact path matches.
> - If it says `styleUrl` is not valid: Change `styleUrls: ['./filename.css']` to `styleUrl: './filename.css'` or vice-versa depending on the Angular version.

---

## Step 5.22: Git Commit

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && git add -A && git commit -m "feat: add all frontend UI components with dark theme styling"
```

---

## Phase 5 Complete ✅

**Files created:**
- `frontend/src/app/shared/components/navbar/navbar.component.ts`
- `frontend/src/app/shared/components/navbar/navbar.component.html`
- `frontend/src/app/shared/components/navbar/navbar.component.css`
- `frontend/src/app/features/auth/login/login.component.ts`
- `frontend/src/app/features/auth/login/login.component.html`
- `frontend/src/app/features/auth/login/login.component.css`
- `frontend/src/app/features/auth/register/register.component.ts`
- `frontend/src/app/features/auth/register/register.component.html`
- `frontend/src/app/features/auth/register/register.component.css`
- `frontend/src/app/features/tasks/task-list/task-list.component.ts`
- `frontend/src/app/features/tasks/task-list/task-list.component.html`
- `frontend/src/app/features/tasks/task-list/task-list.component.css`
- `frontend/src/app/features/tasks/task-form/task-form.component.ts`
- `frontend/src/app/features/tasks/task-form/task-form.component.html`
- `frontend/src/app/features/tasks/task-form/task-form.component.css`

**Files overwritten:**
- `frontend/src/styles.css`
- `frontend/src/index.html`
- `frontend/src/app/app.component.ts`
- `frontend/src/app/app.component.html`
- `frontend/src/app/app.component.css`

**Next**: Proceed to Phase 6 (`docs/phase-6-polish-readme.md`)
