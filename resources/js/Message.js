export class Message {
    constructor(containerClass, className, text) {
        this.container = document.querySelector(containerClass);
        this.className = className;
        this.text = text;
    }

    renderMessage = () => {
        const messageElem = document.createElement('div');
        messageElem.classList.add(this.className);
        messageElem.textContent = this.text;

        this.container.appendChild(messageElem);
    };

    clearContainer = () => {
        this.container.innerHTML = '';
    };
}
