import { elementCreate } from "../../utils/createElement";
export class ButtonReset {
    constructor() {
this.createButtonReset();
    }
    createButtonReset () {
        return elementCreate('button', {
            classNames: ['button', 'button-reset'],
            textContent: 'race',
        })
    }
}