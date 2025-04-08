import { CarData } from '../../utils/types';
import { Car } from '../../utils/types';
import { urlGetCars } from '../../utils/types';
import { CreateTitle } from '../garage/createTitle';
import { createCarComponent } from '../garage/garage';
import { CreateUpdateCar } from '../garage/updateCar';

export async function createCarOnServer(data: CarData, createTitle: CreateTitle, updateCar: CreateUpdateCar): Promise<Car> {
    console.log('Sending data via API function:', data);

    try {
        const response = await fetch(urlGetCars, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const createdCar: Car = await response.json();
            console.log('API: Car created successfully:', createdCar);
            createCarComponent(data.name, data.color, createdCar.id, createTitle, updateCar);

            return createdCar;
        } else {
            const errorText = await response.text();
            console.error('API: Failed to create car:', response.status, response.statusText, errorText);
            throw new Error(`Server error: ${response.status} ${response.statusText}. ${errorText}`);
        }
    } catch (error) {
        console.error('API: Error sending data or processing response:', error);
        if (error instanceof Error) {
            throw new Error(`Network or processing error: ${error.message}`);
        } else {
            throw new Error('An unknown network or processing error occurred.');
        }
    }
}
