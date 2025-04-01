import { PageSwitcher } from "./components/garage/pageSwitcher";
import { CreateCar } from "./components/garage/createCar";
import { CreateUpdateCar } from "./components/garage/updateCar";
import { ButtonRace } from "./components/garage/buttonRace";
import { ButtonReset } from "./components/garage/buttonReset";
import { ButtonGenerate } from "./components/garage/buttonGenetateCars";
import { CreateTitle } from "./components/garage/createTitle";
export class App {
    header: PageSwitcher;
    createCar: CreateCar;
    updateCar: CreateUpdateCar;
    buttonRAce: ButtonRace;
    buttonReset:ButtonReset;
    buttonGenerate: ButtonGenerate;
    title: CreateTitle;
    constructor() {
        this.header = new PageSwitcher();
        this.createCar = new CreateCar();
        this.updateCar = new CreateUpdateCar();
        this.buttonRAce = new ButtonRace();
        this.buttonReset = new ButtonReset();
        this.buttonGenerate = new ButtonGenerate();
        this.title = new CreateTitle();
    }
}