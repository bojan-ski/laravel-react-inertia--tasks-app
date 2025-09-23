SET UP REACT

1. npm i react react-dom

2. npm install --save-dev @vitejs/plugin-react

3. composer require inertiajs/inertia-laravel

4. remove welcome.blade.php, create app.blade.php

5. in app.blade.php paste:

```bash
<!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1">
        @viteReactRefresh
        @vite('resources/js/app.jsx')
        @inertiaHead
    </head>
    <body>
        @inertia
    </body>
</html>
```

6. php artisan inertia:middleware

7. in bootstrap/app.php file paste:

```bash
use App\Http\Middleware\HandleInertiaRequests;

->withMiddleware(function (Middleware $middleware) {
    $middleware->web(append: [
        HandleInertiaRequests::class,
    ]);
})
```

8. npm install @inertiajs/react

9. in resources/js/app.js paste:

```bash
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./pages/**/*.jsx', { eager: true })
    return pages[`./pages/${name}.jsx`]
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
```

10. rename resources/js/app.js to resources/js/app.jsx

11. configure vite.config.js:

```bash
import react from '@vitejs/plugin-react';

plugins: [
    laravel({
        input: ['resources/css/app.css', 'resources/js/app.jsx'],
        refresh: true,
    }),
    react(),
    tailwindcss(),
],
resolve:{
    alias:{
        '@': '/resources/js'
    }
}
```

12. in app.jsx add:

```bash
import '../css/app.css';
```

13. create pages folder in resources/js

14. create Home.jsx and run rfce to create template

15. configure routes/web.php:
    a. remove:

```bash
Route::get('/', function () {
    return view('welcome');
});
```

b. add

```bash
Route::get('/', function () {
    return inertia('Home');
});
```

16. npm run dev
