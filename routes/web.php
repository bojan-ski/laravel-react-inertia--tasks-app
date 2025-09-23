<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return inertia('Home');
});

require __DIR__.'/register.php';
require __DIR__.'/login.php';