import { elementCreate } from "../../utils/createElement";
export class CreateTitle {
    constructor() {
        this.createmain();
        this.createTitle();
    }
    createmain() {
        return elementCreate('main', {
            classNames: ['main'],
        })
    }
    private createHeader(): HTMLHeadingElement {
        return elementCreate('h1', {
            classNames: ['title'],
            textContent: 'Garage ',
        })
    }
    public createNumberOfCar(): HTMLSpanElement {
        return elementCreate('span', {
            classNames: ['title_number-of-cars'],
            textContent: '(200)',
        })
    }
    private createPageTitle (): HTMLParagraphElement {
        return elementCreate ('p', {
            classNames: ['page'],
            textContent: 'Page '
        })
    }
   public createPageTitleNumber (): HTMLSpanElement {
        return elementCreate ('span', {
            classNames: ['page_number'],
            textContent: '(#1)'
        }
     )}
     createTitle(): void {
        const header = this.createHeader();
        const pageTitle = this.createPageTitle()
        document.body.appendChild(header);
        header.appendChild(this.createNumberOfCar());
        document.body.appendChild(pageTitle);
        pageTitle.appendChild(this.createPageTitleNumber());
     }

}