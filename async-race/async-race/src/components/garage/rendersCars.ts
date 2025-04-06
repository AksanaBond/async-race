import { createCarComponent } from './garage';
import { Car } from '../../utils/types';
import { CreateTitle } from './createTitle';

export function renderCars(cars: Car[], container: HTMLElement, title: CreateTitle): void {
    container.innerHTML = '';
    cars.forEach((car) => {
        createCarComponent(car.name, car.color, car.id, title);
    });
}
