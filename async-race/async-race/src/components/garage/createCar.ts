import { elementCreate } from '../../utils/createElement';
import { createCarOnServer } from '../Api/createCarOnServer';
import { CreateTitle } from './createTitle';
export class CreateCar {
    private modelInput: HTMLInputElement;
    private colorInput: HTMLInputElement;
    private submitButton: HTMLButtonElement;
    private wrapper: HTMLDivElement;
    constructor(private titleNumber: CreateTitle) {
        this.wrapper = this.createWrapper();
        this.modelInput = this.createCarModel();
        this.colorInput = this.createCarColor();
        this.submitButton = this.createCarsubmit();
    }
    render() {
        this.appearWrapper();
        this.addSubmitListener();
    }
    public createWrapper(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['wrapper'],
        });
    }
    private createCarModel(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-Model-Car'],
            attributes: { id: 'create-model', type: 'text', placeholder: 'Car model name', name: 'model' },
        });
    }
    private createCarColor(): HTMLInputElement {
        return elementCreate('input', {
            classNames: ['input', 'input-color-Car'],
            attributes: { id: 'create-color', value: '#ff0000', type: 'color', name: 'color' },
        });
    }
    private createCarsubmit(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button-createCar'],
            textContent: 'Create',
        });
    }
    private appearWrapper(): void {
        document.body.appendChild(this.wrapper);
        this.wrapper.appendChild(this.modelInput);
        this.wrapper.appendChild(this.colorInput);
        this.wrapper.appendChild(this.submitButton);
    }
    // Метод для добавления обработчика на кнопку
    private addSubmitListener(): void {
        // Используем стрелочную функцию или .bind(this), чтобы сохранить контекст this
        this.submitButton.addEventListener('click', async () => {
            const carName = this.modelInput.value.trim();
            const carColor = this.colorInput.value;
            const carData = {
                name: carName,
                color: carColor,
            };

            // Вызываем метод для отправки данных на сервер
            await createCarOnServer(carData, this.titleNumber);
            this.titleNumber.updateFromServer();
            this.modelInput.value = '';
            this.colorInput.value = '#ff0000';
        });
    }
}
