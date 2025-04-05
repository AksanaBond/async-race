import { createCarComponent } from './garage';
import { Car } from '../../utils/types';

 export function renderCars(cars: Car[], container: HTMLElement): void {
    container.innerHTML = '';
    cars.forEach((car) => {
        const carElement = createCarComponent(car.name, car.color, car.id);
        if (carElement) {
             container.appendChild(carElement);
        }
    });
 }