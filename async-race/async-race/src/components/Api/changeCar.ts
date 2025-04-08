import { Car, CarData, urlGetCars } from "../../utils/types";

export async function changeCar (data: CarData, id: number): Promise<Car>{
    console.log('Sending data via API function:', data);

    try {
        const response = await fetch(`${urlGetCars}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const changeCar: Car = await response.json();
            console.log('API: Car changed successfully:', changeCar);
            return changeCar;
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