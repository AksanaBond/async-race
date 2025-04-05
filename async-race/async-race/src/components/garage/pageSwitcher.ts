import { elementCreate } from '../../utils/createElement';

export class PageSwitcher {
    constructor() {

    }
    render() {
        this.appearButton();
    }
   private createbuttonToGarage() {
        return elementCreate('button', {
            classNames: ['button', 'button_page-switcher'],
            textContent: ' to garage',
        });
    }
    private createbuttonToWinner() {
        return elementCreate('button', {
            classNames: ['button', 'button_page-switcher'],
            textContent: ' to winners',
        });
    }
    private appearButton() {
        document.body.appendChild(this.createbuttonToGarage());
        document.body.appendChild(this.createbuttonToWinner());
    }
}
