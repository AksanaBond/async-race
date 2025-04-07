import { engineData, urlEngine } from "../../utils/types";

export async function startEngine(id: number):Promise<number> {
    const response = await fetch(`${urlEngine}?id=${id}&status=started`, {
        method: 'PATCH',
    })
    if (response.ok) {
        const engineData: engineData = await response.json();
        const duration = engineData.distance / engineData.velocity;
        return duration;
    } else {
        const errorText = await response.text();
        console.error(response.status, response.statusText, errorText);
        throw new Error(`Server error: ${response.status} ${response.statusText}. ${errorText}`);
    }
}