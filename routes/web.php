<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

require __DIR__.'/register.php';
require __DIR__.'/login.php';
require __DIR__.'/task.php';
require __DIR__.'/profile.php';