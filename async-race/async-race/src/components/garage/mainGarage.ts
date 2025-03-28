import { elementCreate } from "../../utils/createElement";
export class CreateMain {
    constructor() {
        this.createmain();
        this.createHeader();
    }
    createmain() {
        return elementCreate('main', {
            classNames: ['main'],
        })
    }
    createHeader() {
        return elementCreate('h1', {
            classNames: ['title'],
            textContent: 'Garage',
        })
    }
    createNumberOfCar() {
        return elementCreate('span', {
            classNames: ['title_number-of-cars'],
            textContent: '200',
        })
    }
    createPageTitle () {
        return elementCreate ('p', {
            classNames: ['page'],
            textContent: 'Page'
        })
    }
    createPageTitleNumber () {
        return elementCreate ('span', {
            classNames: ['page_number'],
            textContent: '(1)'
        }
     )}
}