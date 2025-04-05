import { urlGetCars } from "../../utils/types";
export async function deleteCarFromServer(id: number): Promise<void> {
    const url = `${urlGetCars}/${id}`;
    console.log(`API: Sending DELETE request for car ID: ${id}`);

    try {
        const response = await fetch(url, {
            method: 'DELETE',
        });

        if (response.ok) {
            console.log(`API: Car ${id} deleted successfully (Status: ${response.status})`);
        } else {
            const errorText = await response.text();
            console.error(`API: Failed to delete car ${id}. Status: ${response.status}`, errorText);
            throw new Error(`Error server: ${response.status} ${response.statusText}. ${errorText}`);
        }
    } catch (error) {
        console.error(`API: Network or processing error during delete for car ${id}:`, error);
        if (error instanceof Error) {
            throw new Error(`Ошибка сети или обработки: ${error.message}`);
        } else {
            throw new Error('Неизвестная ошибка сети или обработки при удалении.');
        }
    }
}