import { elementCreate } from "../../utils/createElement";
export class CreateUpdateCar {
    constructor() {
this.updateCarModel();
this.updateCarColor();
this.updateCarsubmit();
    }
    updateCarModel () {
        return elementCreate('input', {
            classNames: ['input','input-Model-Car'],
            attributes: {id: 'idModelChange', value: 'modelChange', placeholder: 'model', name: 'model'}
        })
    }
    updateCarColor () {
        return elementCreate('input', {
            classNames: ['input','input-color-Car'],
            attributes: {id: 'idModelChange', value: '#ff0000', type: 'color', name: 'color'}
        })
    }
    updateCarsubmit () {
        return elementCreate('button', {
            classNames: ['button','button-createCar'],
            textContent: 'Update'
        })
    }
}