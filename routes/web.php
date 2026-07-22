<?php

use Illuminate\Support\Facades\Route;
use Illuminate\View\View;

Route::get(uri: '/', action: function (): View {
    return view(view: 'welcome');
});

Route::get(uri: '/users', action: [App\Http\Controllers\UserPageController::class, 'index'])->name(name: 'users.index');

Route::get(uri: '/users/create', action: [App\Http\Controllers\UserPageController::class, 'showCreateUserForm'])->name(name: 'users.create');

Route::get(uri: '/users/{id}', action: [App\Http\Controllers\UserPageController::class, 'showUserById'])->name(name: 'users.show');

Route::get(uri: '/resume/{id}', action: [App\Http\Controllers\PdfGeneratorController::class, 'index'])->name(name: 'users.resume.index');

Route::get(uri: '/users/delete/{id}', action: [App\Http\Controllers\UserPageController::class, 'showDeleteUserPage'])->name(name: 'users.delete.index');

Route::get(uri: '/users/edit/{id}', action: [App\Http\Controllers\UserPageController::class, 'showEditUserPage'])->name(name: 'users.edit.index');
