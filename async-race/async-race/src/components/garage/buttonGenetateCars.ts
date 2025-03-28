import { elementCreate } from "../../utils/createElement";
export class ButtonGenerate {
    constructor() {
this.createButtonGenerate();
    }
    createButtonGenerate () {
        return elementCreate('button', {
            classNames: ['button', 'button-generate'],
            textContent: 'generate cars',
        })
    }
}