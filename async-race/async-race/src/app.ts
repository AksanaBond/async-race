import { PageSwitcher } from "./components/garage/pageSwitcher";
import { CreateCar } from "./components/garage/createCar";
export class App {
    header: PageSwitcher;
    createCar: CreateCar;
    constructor() {
        this.header = new PageSwitcher();
        this.createCar = new CreateCar();
    }
}