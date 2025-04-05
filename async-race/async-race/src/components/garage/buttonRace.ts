import { elementCreate } from "../../utils/createElement";
export class ButtonRace {
    constructor() {

    }
    render() {
        this.createButtonRace();
    }
    public createButtonRace (): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-race'],
            textContent: 'race',
        })
        document.body.appendChild(button);
    }
}