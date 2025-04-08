import { elementCreate } from '../../utils/createElement';

export function CreateWinner (name: string, duration: number) {
    const winner = elementCreate('div', {
        classNames: ['winner'],
        textContent: `${name} went first ${duration}s`,
    });
    document.body.appendChild(winner);

    return winner;
}