import { elementCreate } from '../../utils/createElement';
import { garage } from './garage';
import { CreateWinner } from './winner';

export class ButtonRace {
    constructor() {}
    render() {
        this.createButtonRace();
    }

    private showWinner(id: number, name: string): void {
        console.log(`Winner: ${id}, ${name}`);
        CreateWinner(name, id);
    }

    public createButtonRace(): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-race'],
            textContent: 'race',
        });
        document.body.appendChild(button);
        button.addEventListener('click', async () => {
            await garage.startRace((id, name) => {
                this.showWinner(id, name);
            });
        });
    }
}
