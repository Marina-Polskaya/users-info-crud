export class UserCard {
    constructor() {
        this.fields = {
            name: document.querySelector('#user-card-name'),
            surname: document.querySelector('#user-card-surname'),
            email: document.querySelector('#user-card-email'),
            regDate: document.querySelector('#user-card-reg-date'),
            updDate: document.querySelector('#user-card-update-date')
        }
    }

    fillFields = (name, surname, email, regDate, updDate) => {
        this.fields.name.value = name;
        this.fields.surname.value = surname;
        this.fields.email.value = email;
        this.fields.regDate.value = moment(regDate).format('DD.MM.YYYY HH:mm:ss');
        this.fields.updDate.value = moment(updDate).format('DD.MM.YYYY HH:mm:ss');
    };

    fillFieldsForEdit = (name, surname, email) => {
        this.fields.name.value = name;
        this.fields.surname.value = surname;
        this.fields.email.value = email;
    };
}