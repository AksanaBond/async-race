import { elementCreate } from "../../utils/createElement";
export class ButtonGenerate {
    constructor() {

    }
    render() {
        this.createButtonGenerate();
    }
    public createButtonGenerate (): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-generate'],
            textContent: 'generate cars',
        })
        document.body.appendChild(button)
    }
}