import { elementCreate } from "../../utils/createElement";
import { numberOfCars } from "../../utils/types";
import { getTotalCarCount } from "../Api/getTotalCarNumber";
export class CreateTitle {
    private numberOfCarsSpan: HTMLSpanElement | null = null;
    constructor() {

    }
    render() {
        this.numberOfCarsSpan = this.createNumberOfCarElement();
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
    private createNumberOfCarElement(): HTMLSpanElement {
        return elementCreate('span', {
            classNames: ['title_number-of-cars'],
            textContent: '(...)',
        })
    }
    public updateCarCount (count: number): void {
        if (this.numberOfCarsSpan) {
            this.numberOfCarsSpan.textContent = `(${count})`;
        }
    }
    public async updateFromServer() {
 const totalCount = await getTotalCarCount();
 this.updateCarCount(totalCount);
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
        header.appendChild(this.numberOfCarsSpan!);
        document.body.appendChild(pageTitle);
        pageTitle.appendChild(this.createPageTitleNumber());
        document.body.appendChild(this.createmain());
     }

}