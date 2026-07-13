# Phase 4: Frontend Core — Services, Interceptor, Guard, Routes

> **IMPORTANT**: Execute every step in order. Copy file contents EXACTLY. Run commands EXACTLY as shown.
> All paths are relative to `/Users/shivamkumar/Desktop/new/frontend`.

---

## Step 4.1: Create Auth Service

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/core/services/auth.service.ts`

```typescript
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = 'https://taskflow-mean-stack.onrender.com//api/auth';

  private currentUserSignal = signal<AuthUser | null>(null);
  private tokenSignal = signal<string | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => !!this.tokenSignal());

  constructor(private http: HttpClient, private router: Router) {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    try {
      const token = localStorage.getItem('taskflow_token');
      const userStr = localStorage.getItem('taskflow_user');
      if (token && userStr) {
        this.tokenSignal.set(token);
        this.currentUserSignal.set(JSON.parse(userStr));
      }
    } catch {
      this.clearStorage();
    }
  }

  private clearStorage(): void {
    localStorage.removeItem('taskflow_token');
    localStorage.removeItem('taskflow_user');
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/login`, { email, password })
      .pipe(tap((response) => this.handleAuth(response)));
  }

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/register`, { name, email, password })
      .pipe(tap((response) => this.handleAuth(response)));
  }

  logout(): void {
    this.clearStorage();
    this.router.navigate(['/login']);
  }

  private handleAuth(response: AuthResponse): void {
    localStorage.setItem('taskflow_token', response.token);
    localStorage.setItem('taskflow_user', JSON.stringify(response.user));
    this.tokenSignal.set(response.token);
    this.currentUserSignal.set(response.user);
  }
}
```

---

## Step 4.2: Create Task Service

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/core/services/task.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: 'todo' | 'in-progress' | 'done';
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string | null;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: 'todo' | 'in-progress' | 'done';
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string | null;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly API_URL = 'https://taskflow-mean-stack.onrender.com//api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.API_URL);
  }

  getTask(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.API_URL}/${id}`);
  }

  createTask(task: CreateTaskPayload): Observable<Task> {
    return this.http.post<Task>(this.API_URL, task);
  }

  updateTask(id: string, task: UpdateTaskPayload): Observable<Task> {
    return this.http.put<Task>(`${this.API_URL}/${id}`, task);
  }

  deleteTask(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.API_URL}/${id}`);
  }
}
```

---

## Step 4.3: Create Auth Interceptor

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/core/interceptors/auth.interceptor.ts`

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(clonedReq);
  }

  return next(req);
};
```

---

## Step 4.4: Create Auth Guard

**Action**: Create file at `/Users/shivamkumar/Desktop/new/frontend/src/app/core/guards/auth.guard.ts`

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
```

---

## Step 4.5: Update App Routes

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/app/app.routes.ts`

Replace the ENTIRE file content with:

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/tasks',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./features/tasks/task-list/task-list.component').then((m) => m.TaskListComponent),
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '/tasks',
  },
];
```

---

## Step 4.6: Update App Config

**Action**: Overwrite file at `/Users/shivamkumar/Desktop/new/frontend/src/app/app.config.ts`

Replace the ENTIRE file content with:

```typescript
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
```

---

## Step 4.7: Git Commit

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && git add -A && git commit -m "feat: add frontend core services, interceptor, guard, and routing"
```

---

## Phase 4 Complete ✅

**Files created:**
- `frontend/src/app/core/services/auth.service.ts`
- `frontend/src/app/core/services/task.service.ts`
- `frontend/src/app/core/interceptors/auth.interceptor.ts`
- `frontend/src/app/core/guards/auth.guard.ts`

**Files overwritten:**
- `frontend/src/app/app.routes.ts`
- `frontend/src/app/app.config.ts`

**Next**: Proceed to Phase 5 (`docs/phase-5-frontend-ui.md`)
