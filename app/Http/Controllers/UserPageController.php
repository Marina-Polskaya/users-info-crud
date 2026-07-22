<?php

namespace App\Http\Controllers;

use Illuminate\View\View;
use App\Models\User;

class UserPageController extends Controller
{
    public function index(): View
    {
        return view(view: 'users');
    }

    public function showCreateUserForm(): View
    {
        return view(view: 'create-user-form');
    }

    public function showUserById(string $id): View
    {
        try {
            User::findOrFail(id: $id);
        } catch (\Exception $ex) {
            abort(code: 404);
        }

        return view(view: 'user', data: ['id' => $id]);
    }

    public function showDeleteUserPage(string $id): View
    {
        User::findOrFail(id: $id);

        return view(view: 'delete-user', data: ['id' => $id]);
    }

    public function showEditUserPage(string $id): View
    {
        User::findOrFail(id: $id);

        return view(view: 'edit-user', data: ['id' => $id]);
    }
}
