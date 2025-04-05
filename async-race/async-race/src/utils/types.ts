export type HtmlElement = {
    classNames?: string[];
    textContent?: string;
    attributes?: Record<string, string>;
    placeholder?: string;
};
export enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE',
}
export const urlGetCars = 'http://127.0.0.1:3000/garage';
export interface Car extends CarData {
    id: number;
}
export interface CarData {
    name: string;
    color: string;
}
export let numberOfCars : number = 0;
