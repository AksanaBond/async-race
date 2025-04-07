import { urlEngine } from "../../utils/types";

export async function stopEngine(id: number):Promise<Response> {
    const response = await fetch(`${urlEngine}?id=${id}&status=stopped`, {
        method: 'PATCH',
    })
    return response;
}