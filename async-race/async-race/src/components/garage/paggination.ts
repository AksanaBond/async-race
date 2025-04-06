
import { elementCreate } from "../../utils/createElement";
import { CarList } from "./carList";

export class Paggination {

    constructor(private carList: CarList) {
    }
    render() {
        this.createpagginationLeft();
        this.createpagginationRight();

    }
    public createpagginationLeft (): void {
        const button = elementCreate('button', {
            classNames: ['button'],
            textContent: '<<',
        })
        document.body.appendChild(button);
        button.addEventListener('click', () => {
            this.carList.previousPage();
            })
    }
    public createpagginationRight (): void {
        const button = elementCreate('button', {
            classNames: ['button'],
            textContent: '>>',
        })
        document.body.appendChild(button);
        button.addEventListener('click', () => {
        this.carList.nextPage();
        })
    }
}