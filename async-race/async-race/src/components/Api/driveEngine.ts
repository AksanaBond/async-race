import { urlEngine } from "../../utils/types";

export async function driveEngine(id: number):Promise<Response> {
    const response = await fetch(`${urlEngine}?id=${id}&status=drive`, {
        method: 'PATCH',
    })
        return response;

}