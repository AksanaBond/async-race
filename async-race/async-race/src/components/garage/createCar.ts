import { elementCreate } from '../../utils/createElement';
export class CreateCar {
    constructor() {
        this.appearWrapper();
    }
    public createWrapper(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['wrapper'],
        });
    }
    public createCarModel(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-Model-Car'],
            attributes: { id: 'idModel', value: 'model', placeholder: 'model', name: 'model' },
        });
    }
    public createCarColor(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-color-Car'],
            attributes: { id: 'idModel', value: '#ff0000', type: 'color', name: 'color' },
        });
    }
    public createCarsubmit(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button-createCar'],
            textContent: 'Create',
        });
    }
    public appearWrapper(): void {
        const wrapper = this.createWrapper();
        document.body.appendChild(wrapper);
        wrapper.appendChild(this.createCarModel());
        wrapper.appendChild(this.createCarColor());
        wrapper.appendChild(this.createCarsubmit());
    }
}
