import { Car } from '../../utils/types';
import { getCarsData } from '../Api/getCars';
import { CreateTitle } from './createTitle';
import { renderCars } from './rendersCars';
import { CreateUpdateCar } from './updateCar';

export class CarList {
    currentPage: number = 1;

    constructor(private title: CreateTitle, private updateCar: CreateUpdateCar) {}
    async render(): Promise<void> {
        const carsData: Car[] = await getCarsData(this.currentPage);

        await this.title.updateFromServer();

        const garageContainer = document.querySelector('.main');
        if (garageContainer) {
            renderCars(carsData, garageContainer as HTMLElement, this.title, this.updateCar);
        } else {
            console.error('Garage container not found for rendering cars.');
        }
    }
    async previousPage() {
        this.currentPage -= 1;
        this.title.updatepageNumber(this.currentPage)
        await this.render()
    }
    async nextPage() {
        this.currentPage += 1;
        this.title.updatepageNumber(this.currentPage)
        await this.render();
    }
    async updatePage() {
        await this.render();
    }
}
