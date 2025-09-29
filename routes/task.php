<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TaskController;
use App\Http\Middleware\IsOwnerMiddleware;

Route::prefix('tasks')->group(function () {
    Route::middleware('auth')->group(function () {
        Route::get('/', [TaskController::class, 'index'])->name('task.index');
        Route::get('/create', [TaskController::class, 'create'])->name('task.create');
        Route::post('/store', [TaskController::class, 'store'])->name('task.store');

        Route::middleware(IsOwnerMiddleware::class)->group(function () {
            Route::get('/{task}/edit', [TaskController::class, 'edit'])->name('task.edit');
            Route::put('/{task}/update', [TaskController::class, 'update'])->name('task.update');

            Route::put('/{task}/status', [TaskController::class, 'status'])->name('task.status');
            
            Route::delete('/{task}/destroy', [TaskController::class, 'destroy'])->name('task.destroy');
        });
        
        Route::get('/{task}', [TaskController::class, 'show'])->name('task.show');
    });
});
