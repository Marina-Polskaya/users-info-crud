export class CreateUserFormValidationError {
    constructor(error) {
        this.errors = (typeof error.errors !== 'undefined' || error.errors !== null) ? error.errors : null;
    }

    renderAllErrorsMessages = () => {
        if (this.errors !== null) {
            Object.entries(this.errors).forEach(([field]) => {
                field = field.toLowerCase();
                let fieldRusName = '';
                let containerId = `${field}-error`;

                switch (field) {
                    case 'name':
                        fieldRusName = 'имя';
                        break;
                    case 'surname':
                        fieldRusName = 'фамилия';
                        break;
                    case 'email':
                        fieldRusName = 'email';
                        break;
                }

                if (typeof this.errors[field] !== 'undefined' || this.errors[field] !== null) {
                    if (this.errors[field] != []) {
                        let fieldErrorMessage = this.getAllFieldMessages(field, fieldRusName);


                        if (typeof fieldErrorMessage !== 'undefined' && fieldErrorMessage != []) {
                            this.renderAllFieldErrors(containerId, fieldErrorMessage);
                        }
                    }
                }
            });
        }
    };

    getAllFieldMessages = (field, fieldRusName) => {
        let fieldErrorMessage = [];

        field = field.toLowerCase();

        if (this.errors[field]) {
            this.errors[field].forEach(message => {
                if (message == `The ${field} field must not be greater than 50 characters.`) {
                    fieldErrorMessage.push(`${fieldRusName[0].toUpperCase()}${fieldRusName.slice(1)} длиннее 50 символов.`);
                }

                if (message == `The ${field} field must not be greater than 254 characters.`) {
                    fieldErrorMessage.push(`${fieldRusName[0].toUpperCase()}${fieldRusName.slice(1)} длиннее 254 символов.`);
                }

                if (message == `The ${field} field is required.`) {
                    fieldErrorMessage.push(`Поле ${fieldRusName} не должно быть пустым.`);
                }

                if (message == `The ${field} field format is invalid.`) {
                    fieldErrorMessage.push(`Формат ${fieldRusName} неверный.`);
                }
            });
        }

        return fieldErrorMessage;
    };

    renderAllFieldErrors = (containerId, messages) => {
        const errorBlock = document.getElementById(containerId);

        if (errorBlock) {
            errorBlock.textContent = messages.join(' ');
        }
    };
}
