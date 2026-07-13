# Phase 3: Scaffold Angular Frontend

> **IMPORTANT**: Execute every step in order. Run commands EXACTLY as shown.
> All paths are relative to `/Users/shivamkumar/Desktop/new`.

---

## Step 3.1: Scaffold Angular App

**Action**: Run command

```bash
cd /Users/shivamkumar/Desktop/new && npx -y @angular/cli@21 new frontend --style=css --ssr=false --skip-tests --skip-git --routing --file-name-style-guide=2016 --interactive=false --package-manager=npm
```

> **What this does**: Creates a new Angular 21 app in the `frontend/` directory with:
> - CSS for styling (not SCSS)
> - No server-side rendering
> - No test files
> - No git init (we already have git at root level)
> - Routing enabled
> - Traditional file naming (`app.component.ts` not `app.ts`)
> - Non-interactive mode (no prompts)
>
> **Expected**: The command creates a `frontend/` directory with the Angular project. It may take 1-3 minutes.
> **If this fails with a Node version error**: Run `npx -y @angular/cli@21.2.19 new frontend --style=css --ssr=false --skip-tests --skip-git --routing --file-name-style-guide=2016 --interactive=false --package-manager=npm` instead.

---

## Step 3.2: Create Frontend Directory Structure

**Action**: Run command

```bash
cd /Users/shivamkumar/Desktop/new/frontend && mkdir -p src/app/core/services src/app/core/interceptors src/app/core/guards src/app/features/auth/login src/app/features/auth/register src/app/features/tasks/task-list src/app/features/tasks/task-form src/app/shared/components/navbar
```

---

## Step 3.3: Verify Angular Scaffold

**Action**: Run command

```bash
ls -la /Users/shivamkumar/Desktop/new/frontend/src/app/
```

> **Expected output**: You should see at minimum:
> - `app.component.ts` (or `app.component.ts`)
> - `app.component.html`
> - `app.component.css`
> - `app.config.ts`
> - `app.routes.ts`
>
> If you see `app.ts` instead of `app.component.ts`, the `--file-name-style-guide=2016` flag was not applied. In that case, rename:
> ```bash
> cd /Users/shivamkumar/Desktop/new/frontend/src/app && mv app.ts app.component.ts && mv app.html app.component.html && mv app.css app.component.css
> ```
> And update the component's decorator in `app.component.ts` to reference the correct file names.

---

## Step 3.4: Git Commit

**Action**: Run command
```bash
cd /Users/shivamkumar/Desktop/new && git add -A && git commit -m "feat: scaffold Angular 21 frontend app"
```

---

## Phase 3 Complete ✅

**Created:**
- `frontend/` directory with full Angular 21 project scaffold
- Component directory structure for core, features, and shared

**Next**: Proceed to Phase 4 (`docs/phase-4-frontend-core.md`)
