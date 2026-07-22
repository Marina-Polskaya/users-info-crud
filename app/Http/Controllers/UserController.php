<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserStoreRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class UserController extends Controller
{
    public function getAll(): JsonResponse
    {
        $users = User::all(columns: ['id', 'name', 'surname', 'email']);

        return response()->json(data: [
            'status' => 'success',
            'message' => 'Data has been successfully received',
            'users' => $users
        ], status: 200);
    }

    public function store(UserStoreRequest $request): JsonResponse
    {
        $user = User::create(attributes: $request->validated());

        return response()->json(data: [
            'status' => 'created',
            'message' => 'User has been successfully created',
            'user' => $user
        ], status: 201);
    }

    public function getById(string $id): JsonResponse
    {
        $user = User::findOrFail(id: $id);

        return response()->json(data: [
            'status' => 'success',
            'message' => 'User data has been successfully received',
            'user' => $user
        ], status: 200);
    }

    public function delete(string $id): JsonResponse
    {
        $user = User::findOrFail(id: $id);
        $user->delete();

        return response()->json(data: [
            'status' => 'success',
            'message' => 'User has been deleted successfully'
        ], status: 200);
    }

    public function update(string $id, UserStoreRequest $request): JsonResponse
    {
        $user = User::findOrFail(id: $id);
        $user->update(attributes: $request->validated());
        
        return response()->json(data: [
            'status' => 'success',
            'message' => 'User has been successfully updated',
            'user' => $user
        ], status: 200);
    }
}
