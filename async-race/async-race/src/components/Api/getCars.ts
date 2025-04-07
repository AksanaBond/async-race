import {Car} from '../../utils/types'
import { urlGetCars } from '../../utils/types';

export async function getCarsData(page: number): Promise<Car[]> {
  try {
    const response = await fetch(urlGetCars + `?_page=${page}&_limit=7`);
    if (!response.ok) {
      throw new Error (`HTTP error! status: ${response.status}`);
    }
    const data: Car[] = await response.json();
    console.log(data);
    return data;
  }catch (error) {
    console.error('Failed to fetch cars:', error)
    return [];
  }
}