import { elementCreate } from '../../utils/createElement';
import { generateRandomColor, generateRandomName } from '../../utils/randomGenerator';
import { createCarOnServer } from '../Api/createCarOnServer';
import { CreateTitle } from './createTitle';
import { CreateUpdateCar } from './updateCar';
export class ButtonGenerate {
    constructor(private titleNumber: CreateTitle, private updateCard: CreateUpdateCar) {}
    render() {
        this.createButtonGenerate();
    }
    public createButtonGenerate(): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-generate'],
            textContent: 'generate cars',
        });
        document.body.appendChild(button);
        button.addEventListener('click', async () => {
            const numberOfCarsToGenerate = 100;
            for (let i = 0; i < numberOfCarsToGenerate; i++) {
                const name = generateRandomName();
                const color = generateRandomColor();
                const carData = { name, color };
                await createCarOnServer(carData, this.titleNumber, this.updateCard);
            }
            await this.titleNumber.updateFromServer();
        });
    }
}
