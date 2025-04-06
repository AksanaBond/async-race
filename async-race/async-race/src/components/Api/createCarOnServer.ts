import { CarData } from '../../utils/types';
import { Car } from '../../utils/types';
import { urlGetCars } from '../../utils/types';
import { CreateTitle } from '../garage/createTitle';
import { createCarComponent } from '../garage/garage';

export async function createCarOnServer(data: CarData, createTitle: CreateTitle): Promise<Car> {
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
            createCarComponent(data.name, data.color, createdCar.id, createTitle);

            return createdCar; // Возвращаем созданную машину
        } else {
            // Сервер вернул ошибку (статус не 2xx)
            const errorText = await response.text(); // Попытка получить текст ошибки от сервера
            console.error('API: Failed to create car:', response.status, response.statusText, errorText);
            // Генерируем ошибку, чтобы ее можно было поймать в вызывающем коде
            throw new Error(`Server error: ${response.status} ${response.statusText}. ${errorText}`);
        }
    } catch (error) {
        // Ошибка сети или другая ошибка при выполнении fetch ИЛИ ошибка парсинга JSON
        console.error('API: Error sending data or processing response:', error);
        // Перебрасываем ошибку или создаем новую, чтобы вызывающий код знал о проблеме
        if (error instanceof Error) {
            throw new Error(`Network or processing error: ${error.message}`);
        } else {
            throw new Error('An unknown network or processing error occurred.');
        }
    }
}
