import { UserApi } from './UserApi.js';

export class User {
    static api = new UserApi();

    constructor(name, surname, email) {
        this.name = name;
        this.surname = surname;
        this.email = email;
    }

    static loadUsers = async () => {
        return await this.api.getAllUsers();
    };
}