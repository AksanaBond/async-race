const CAR_BRANDS: string[] = [
    'Tesla', 'Ford', 'BMW', 'Mercedes', 'Audi', 'Toyota', 'Honda', 'Nissan', 'Chevrolet', 'Volkswagen',
    'Ferrari', 'Lamborghini', 'Porsche', 'Jaguar', 'Lexus'
];
const CAR_MODELS: string[] = [
    'Model S', 'Mustang', 'X5', 'C-Class', 'A4', 'Camry', 'Civic', 'Altima', 'Silverado', 'Golf',
    'Roadster', 'F-150', 'i8', 'GLC', 'Q7', 'RAV4', 'Accord', 'Maxima', 'Tahoe', 'Passat',
    '488 GTB', 'Aventador', '911', 'F-Type', 'RX 350'
];
function getRandomElement<T>(arr: T[]): T {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

export function generateRandomName(): string {
    const brand = getRandomElement(CAR_BRANDS);
    const model = getRandomElement(CAR_MODELS);
    return `${brand} ${model}`;
}

export function generateRandomColor(): string {
    const randomColor = Math.floor(Math.random() * 16777216).toString(16);
    return `#${randomColor.padStart(6, '0')}`;
}
