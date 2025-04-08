import { createCarComponent } from './garage';
import { Car } from '../../utils/types';
import { CreateTitle } from './createTitle';
import { CreateUpdateCar } from './updateCar';

export function renderCars(cars: Car[], container: HTMLElement, title: CreateTitle, updateCar: CreateUpdateCar): void {
    container.innerHTML = '';
    cars.forEach((car) => {
        createCarComponent(car.name, car.color, car.id, title, updateCar);
    });
}
