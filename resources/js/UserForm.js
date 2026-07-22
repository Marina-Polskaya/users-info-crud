import { UserApi } from './UserApi.js';

export class UserForm {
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
        throw new Error('The handleSubmit method must be overridden in subclass');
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
