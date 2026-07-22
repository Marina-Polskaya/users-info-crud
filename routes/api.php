<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get(uri: '/users', action: [App\Http\Controllers\UserController::class, 'getAll'])->name(name: 'api.users.index');

Route::post(uri: '/users/create', action: [App\Http\Controllers\UserController::class, 'store'])->name(name: 'api.users.store');

Route::get(uri: '/users/{id}', action: [App\Http\Controllers\UserController::class, 'getById'])->name(name: 'api.users.show');

Route::delete(uri: '/users/delete/{id}', action: [App\Http\Controllers\UserController::class, 'delete'])->name(name: 'api.users.delete');

Route::patch(uri: '/users/{id}', action: [App\Http\Controllers\UserController::class, 'update'])->name(name: 'api.users.update');
