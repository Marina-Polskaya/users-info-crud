import { CreateUserFormValidationError } from "./CreateUserFormValidationError";

export class UserApi {
    getAllUsers = async () => {
        const response = await fetch(route('api.users.index'));
        const result = await response.json();

        return result.users || [];
    };

    getUser = async (userData) => {
        const response = await fetch(route('api.users.store'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF_TOKEN': document.querySelector('meta[name="csrf-token"]').content
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new CreateUserFormValidationError(error);
        }

        const result = await response.json();

        return result.user || [];
    }

    getUserById = async (id) => {
        const response = await fetch(route('api.users.show', { id: id }));
        const result = await response.json();

        return result.user || [];
    };

    deleteUserById = async (id) => {
        const response = await fetch(route('api.users.delete', {
            id: id
        }),
            {
                method: 'DELETE'
            });
        const result = await response.json();

        return result.status;
    }

    updateUserById = async (id, userData) => {
        const response = await fetch(route('api.users.update', {
            id: id,
            userData: userData
        }),
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF_TOKEN': document.querySelector('meta[name="csrf-token"]').content
                },
                body: JSON.stringify(userData)
            });
            
        if (!response.ok) {
            const error = await response.json();
            throw new CreateUserFormValidationError(error);
        }

        const result = await response.json();

        return result.user || [];
    }
}
