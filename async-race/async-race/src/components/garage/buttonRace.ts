import { elementCreate } from "../../utils/createElement";
export class ButtonRace {
    constructor() {
this.createButtonRace();
    }
    createButtonRace () {
        return elementCreate('button', {
            classNames: ['button', 'button-race'],
            textContent: 'race',
        })
    }
}