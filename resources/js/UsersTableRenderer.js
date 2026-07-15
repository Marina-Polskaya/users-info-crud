export class UsersTableRenderer {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        this.tableId = 'users-table';
    }

    render = (users) => {
        if (!this.container) {
            console.error('Container not found');
            return;
        }

        users.length === 0 ? this.renderEmptyMessage() : this.renderTable(users);
    };

    renderTable = (users) => {
        this.clearContainer();
        
        try {
            const table = this.createTable();
            const thead = this.createTableHeader();
            const tbody = this.createTableBody(users);
            
            table.appendChild(thead);
            table.appendChild(tbody);
            this.container.appendChild(table);
        } catch (error) {
            console.error('Failed to render table:', error);
            this.renderErrorMessage();
        }
    };

    createTable = () => {
        const table = document.createElement('table');
        table.classList.add('users-table');
        table.id = this.tableId;
        return table;
    };

    createTableHeader = () => {
        const thead = document.createElement('thead');
        thead.classList.add('users-table__head');
        thead.innerHTML = `
            <tr class="users-table__row">
                <th class="users-table__th-cell">№</th>
                <th class="users-table__th-cell">Имя</th>
                <th class="users-table__th-cell">Фамилия</th>
                <th class="users-table__th-cell">Email</th>
                <th class="users-table__th-cell"></th>
            </tr>
        `;
        return thead;
    };

    createTableBody = (users) => {
        const tbody = document.createElement('tbody');
        tbody.classList.add('users-table__body');
        
        users.forEach((user, index) => {
            const row = this.createUserRow(user, index + 1);
            tbody.appendChild(row);
        });
        
        return tbody;
    };

    createUserRow = (user, index) => {
        const row = document.createElement('tr');
        row.classList.add('users-table__row');
        row.dataset.userId = user.id;
        
        row.innerHTML = `
            <td class="users-table__cell">${index}</td>
            <td class="users-table__cell">${this.escapeHtml(user.name)}</td>
            <td class="users-table__cell">${this.escapeHtml(user.surname)}</td>
            <td class="users-table__cell">${this.escapeHtml(user.email)}</td>
            <td class="users-table__cell users-table__cell--action">
                <a class="btn btn--table" href="/users/${user.id}">Подробнее</a>
            </td>
        `;
        
        return row;
    };

    renderEmptyMessage = () => {
        this.clearContainer();
        
        const messageElem = document.createElement('div');
        messageElem.classList.add('users__message');
        messageElem.textContent = 'Нет зарегистрированных пользователей';
        
        this.container.appendChild(messageElem);
    };

    renderErrorMessage = () => {
        this.clearContainer();
        
        const errorElem = document.createElement('div');
        errorElem.classList.add('users__error');
        errorElem.textContent = 'Произошла ошибка при загрузке данных. Пожалуйста, обновите страницу.';
        
        this.container.appendChild(errorElem);
    };

    clearContainer = () => {
        this.container.innerHTML = '';
    };

    escapeHtml = (str) => {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };
}