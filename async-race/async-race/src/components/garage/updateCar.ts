import { elementCreate } from '../../utils/createElement';
import { CarData } from '../../utils/types';
import { changeCar } from '../Api/changeCar';
export class CreateUpdateCar {
    inputModel: HTMLInputElement;
    inputColor: HTMLInputElement;
    button: HTMLButtonElement;
    constructor() {
        this.inputModel = this.updateCarModel();
        this.inputColor = this.updateCarColor();
        this.button = this.updateCarsubmit();
    }
    render() {
        this.appearWrapper();
        this.submit();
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
        wrapper.appendChild(this.inputModel);
        wrapper.appendChild(this.inputColor);
        wrapper.appendChild(this.button);
        this.inputModel.disabled = true;
        this.inputColor.disabled = true;
        this.button.disabled = true;
    }
    submit() {
        this.button.addEventListener('click', async () => {
            const model = this.inputModel.value;
            const color = this.inputColor.value;
            const attributeValue = this.inputModel.getAttribute('data-id')!;
            const id = parseInt(attributeValue, 10);
            const dataCar: CarData = {
                name: model,
                color: color,
            };
            await changeCar(dataCar, id);
            const carComponentElement = document.querySelector(`.car_component[data-component-id="${id}"]`);
            if (carComponentElement) {
                const nameElement = carComponentElement.querySelector('.car_name');
                if (nameElement) {
                    nameElement.textContent = model;
                }
                const svgElement = carComponentElement.querySelector('.car-svg-element');
                if (svgElement) {
                    const gElement = svgElement.querySelector('g');
                    if (gElement) {
                        gElement.setAttribute('fill', color);
                    }
                    this.inputModel.value = '';
                    this.inputModel.removeAttribute('data-id');
                    this.inputColor.value = '#ff0000';
                    this.inputModel.disabled = true;
                    this.inputColor.disabled = true;
                    this.button.disabled = true;
                }
            }
        });
    }
}
