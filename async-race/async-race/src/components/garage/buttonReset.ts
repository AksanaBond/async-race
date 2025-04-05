import { elementCreate } from "../../utils/createElement";
export class ButtonReset {
    constructor() {

    }
    render() {
        this.createButtonReset();
    }
    public createButtonReset (): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-reset'],
            textContent: 'reset',
        })
        document.body.appendChild(button);
    }
}