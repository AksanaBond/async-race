import { elementCreate } from '../../utils/createElement';
import { garage } from './garage';
export class ButtonReset {
    constructor() {}
    render() {
        this.createButtonReset();
    }
    public createButtonReset(): void {
        const button = elementCreate('button', {
            classNames: ['button', 'button-reset'],
            textContent: 'reset',
        });
        document.body.appendChild(button);
        button.addEventListener('click', async () => {
            const winner = document.querySelector('.winner');
            if(winner) {
                winner.remove();
            }
            await garage.resetRace();

        });
    }
}
