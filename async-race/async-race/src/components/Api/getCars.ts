import {Car} from '../../utils/types'
import { urlGetCars } from '../../utils/types';

export async function getCarsData(page: number): Promise<Car[]> {
  try {
    const res = await fetch(urlGetCars + `?_page=${page}&_limit=7`);
    if (!res.ok) {
      throw new Error (`HTTP error! status: ${res.status}`);
    }
    const data: Car[] = await res.json();
    console.log(data);
    return data;
  }catch (error) {
    console.error('Failed to fetch cars:', error)
    return [];
  }
}