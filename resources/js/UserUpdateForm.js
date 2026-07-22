import { CreateUserFormValidationError } from './CreateUserFormValidationError.js';
import { UserForm } from './UserForm.js';

export class UserUpdateForm extends UserForm{
    constructor(formId, userId) {
        super(formId);
        this.id = userId;
    }

    handleSubmit = async (e) => {
        e.preventDefault();
        this.clearedErrorsArr = [];

        const formData = new FormData(this.form);
        const userData = {
            name: formData.get('name'),
            surname: formData.get('surname'),
            email: formData.get('email')
        }

        try {
            const user = await this.api.updateUserById(this.id, userData);
            
            if (user && user.length !== 0) {
                window.location.replace(route('users.show', { id: user.id }));
            }
        } catch (error) {
            const validationError = new CreateUserFormValidationError(error);
            validationError.renderAllErrorsMessages();
            this.isClearedErrors = false;
            this.clearErrorMessageByInputClick();
        }
    };
}
