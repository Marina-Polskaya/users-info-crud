import { UserApi } from './UserApi.js';
import { CreateUserFormValidationError } from './CreateUserFormValidationError.js';

export class UserCreateForm {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.api = new UserApi();
        this.inputFields = document.querySelectorAll('.custom-input__field');
        this.errorMessagesBlocks = document.querySelectorAll('.user-card__error');
        this.isClearedErrors = true;
        this.clearedErrorsArr = [];
    }

    init = () => {
        if (!this.form) {
            console.warn('Form not found:', this.form);

            return;
        }

        this.form.addEventListener('submit', e => {
            this.handleSubmit(e);
        });
    };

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
            const user = await this.api.getUser(userData);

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

    renderErrorMessage = (message) => {
        const statusBlock = document.querySelector('.user-card__status');
        const messageInnerBlock = document.createElement('div');
        messageInnerBlock.classList.add('user-card__message');
        messageInnerBlock.textContent = message;
        statusBlock.appendChild(messageInnerBlock);
    };

    clearErrorMessageByInputClick = () => {
        const form = this.form;

        form.addEventListener('click', event => {
            const currentElem = event.target;

            this.inputFields.forEach(input => {
                if (currentElem == input) {
                    if (!this.isClearedErrors && !this.clearedErrorsArr.includes(currentElem)) {

                        let fieldContainer = currentElem.closest('.user-card__field');

                        if (!fieldContainer) return;

                        let errorBlock = fieldContainer.querySelector('.user-card__error');

                        if (!errorBlock) return;

                        errorBlock.textContent = '';
                        this.clearedErrorsArr.push(currentElem);
                    }
                }
            });
        });
    };
}
