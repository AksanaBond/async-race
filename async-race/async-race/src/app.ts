import { PageSwitcher } from './components/garage/pageSwitcher';
import { CreateCar } from './components/garage/createCar';
import { CreateUpdateCar } from './components/garage/updateCar';
import { ButtonRace } from './components/garage/buttonRace';
import { ButtonReset } from './components/garage/buttonReset';
import { ButtonGenerate } from './components/garage/buttonGenetateCars';
import { CreateTitle } from './components/garage/createTitle';
import { getCarsData } from './components/Api/getCars';
import { Car } from './utils/types';
import { renderCars } from './components/garage/rendersCars';
import { CarList } from './components/garage/carList';
import { Paggination } from './components/garage/paggination';
export class App {
    header: PageSwitcher;
    createCar: CreateCar;
    updateCar: CreateUpdateCar;
    buttonRAce: ButtonRace;
    buttonReset: ButtonReset;
    buttonGenerate: ButtonGenerate;
    title: CreateTitle;
    carList: CarList;
    paggination: Paggination;

    constructor() {
        this.header = new PageSwitcher();
        this.title = new CreateTitle();
        this.createCar = new CreateCar(this.title);
        this.updateCar = new CreateUpdateCar();
        this.buttonRAce = new ButtonRace();
        this.buttonReset = new ButtonReset();
        this.buttonGenerate = new ButtonGenerate(this.title);
        this.carList = new CarList(this.title);
        this.paggination = new Paggination(this.carList);
    }
    async initialize(): Promise<void> {
        console.log('App initialization started...');
        try {
            this.header.render();
            this.createCar.render();
            this.updateCar.render();
            this.buttonRAce.render();
            this.buttonReset.render();
            this.buttonGenerate.render();
            this.title.render();
            this.paggination.createpagginationLeft();
            this.paggination.createpagginationRight();
            await this.carList.render();

            console.log('App initialization finished.');
        } catch (error) {
            console.error('Error during app initialization:', error);
            this.title.updateCarCount(0);
        }
    }
}
