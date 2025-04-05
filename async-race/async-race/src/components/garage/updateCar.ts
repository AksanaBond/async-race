import { elementCreate } from '../../utils/createElement';
export class CreateUpdateCar {
    constructor() {

    }
    render() {
        this.appearWrapper();
    }
    public createWrapper(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['wrapper'],
        });
    }
    updateCarModel(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-Model-Car'],
            attributes: { id: 'idModelChange', value: 'modelChange', placeholder: 'model', name: 'model' },
        });
    }
    updateCarColor(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-color-Car'],
            attributes: { id: 'idModelChange', value: '#ff0000', type: 'color', name: 'color' },
        });
    }
    updateCarsubmit(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button-createCar'],
            textContent: 'Update',
        });
    }
    public appearWrapper(): void {
        const wrapper = this.createWrapper();
        document.body.appendChild(wrapper);
        wrapper.appendChild(this.updateCarModel());
        wrapper.appendChild(this.updateCarColor());
        wrapper.appendChild(this.updateCarsubmit());
    }
}
