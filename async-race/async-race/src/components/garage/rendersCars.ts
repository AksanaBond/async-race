import { createCarComponent, garage } from './garage';
import { Car } from '../../utils/types';
import { CreateTitle } from './createTitle';
import { CreateUpdateCar } from './updateCar';

export function renderCars(cars: Car[], container: HTMLElement, title: CreateTitle, updateCar: CreateUpdateCar): void {
    container.innerHTML = '';
    garage.clearCars();
    cars.forEach((car) => {
        createCarComponent(car.name, car.color, car.id, title, updateCar);
    });
}
