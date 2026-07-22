import { UserApi } from "./UserApi.js";
import { UserCreateForm } from './UserCreateForm.js';
import { UserUpdateForm } from './UserUpdateForm.js';
import { UsersTableRenderer } from "./UsersTableRenderer.js";
import { Message } from './Message.js';
import { UserCard } from './UserCard.js';

export class Route {
    constructor() {
        this.currentName = document.querySelector('meta[name="route-name"]')?.content;
        this.userId = document.querySelector('meta[name="user-id"]')?.content;
    }

    dispatch = async () => {
        switch (this.currentName) {
            case 'users.index':
                var userApi = new UserApi();
                var users = await userApi.getAllUsers();

                if (users && users.length !== 0) {
                    var table = new UsersTableRenderer('.users__info');
                    table.renderTable(users);
                } else {
                    var emptyMessage = new Message('.users__info', 'users__message', 'Нет зарегистрированных пользователей');
                    emptyMessage.renderMessage();
                }
                break;
            case 'users.create':
                const userCreateForm = new UserCreateForm('add-user-form');
                userCreateForm.init();
                break;
            case 'users.show':
                var userApi = new UserApi();
                var user = await userApi.getUserById(this.userId);

                if (user && user.length !== 0) {
                    const userCard = new UserCard();
                    userCard.fillFields(user.name, user.surname, user.email, user.created_at, user.updated_at);
                }

                break;
            case 'users.delete.index':
                var userApi = new UserApi();
                var response = await userApi.deleteUserById(this.userId);

                if (response == 'success') {
                    window.location.replace('/users');
                }

                break;
            case 'users.edit.index':
                var userApi = new UserApi();
                var user = await userApi.getUserById(this.userId);

                if (user && user.length !== 0) {
                    const userCard = new UserCard();
                    userCard.fillFieldsForEdit(user.name, user.surname, user.email);
                    const userUpdateForm = new UserUpdateForm('user-card', this.userId);
                    userUpdateForm.init();
                }

                break;
        }
    };
}
