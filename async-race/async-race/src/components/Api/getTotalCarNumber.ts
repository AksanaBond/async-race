import { urlGetCars } from "../../utils/types";
export async function getTotalCarCount(): Promise<number> {
    const response = await fetch(`${urlGetCars}?_limit=1`);
    const totalCountHeader = response.headers.get('X-Total-Count');
    if (totalCountHeader) {
        return parseInt(totalCountHeader, 10);
    }
    return 0;
}