# Todo App — Web (Next.js)

Versión web de la Todo App. Proyecto separado para **puntos extra**. Consume el mismo backend que la app móvil.

## Descripción

App web de gestión de tareas con el mismo diseño visual y funcionalidad que la móvil: autenticación Firebase + JWT, CRUD de listas y tareas, búsqueda, perfil y logout.

## Tecnologías

- **Next.js 16** (App Router)
- **Tailwind CSS**
- **TanStack Query**
- **Zustand**
- **Axios** (instancia + interceptors + JWT)
- **Firebase Auth** (SDK web)
- **TypeScript**
- Deploy en **Vercel**

## Instalación

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env.local` (ver `.env.example`):

```
NEXT_PUBLIC_API_URL=https://todo-app-backend-production-d9c8.up.railway.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyA1mHNL26OJiBuR1OSoVZjXjOY_FhOOZ9Q
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=todo-app-final-b1517.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=todo-app-final-b1517
```

## Cómo ejecutar

```bash
npm run dev
```

Abre `http://localhost:3001`.

## Arquitectura

```
app/
  (auth)/login/page.tsx       # autenticación
  (dashboard)/                # rutas protegidas (guard en layout)
    page.tsx                  # home / listas
    lists/[id]/page.tsx       # detalle lista + tareas
    search/page.tsx
    profile/page.tsx
  providers.tsx               # QueryClient provider
src/
  services/                   # llamadas axios
  store/                      # zustand (sesión)
  lib/                        # axios instance, firebase
  types/                      # interfaces TypeScript
```

## Links deployados

- **Web (esta app):** https://todo-app-web-eight.vercel.app
- **Backend:** https://todo-app-backend-production-d9c8.up.railway.app

## Usuario de prueba

```
Email:      kp@gmail.com
Contraseña: 12345678
```

También puedes registrar uno nuevo desde la pantalla de login (mínimo 6 caracteres).
