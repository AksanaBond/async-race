import { elementCreate } from "../../utils/createElement";
import car from '../../assets/309542.svg';
import flag from '../../assets/flag.svg';
export class Car {
    constructor() {
            this.appearWrapper();
            this.createCar()
        }
        public createWrapper(): HTMLDivElement {
            return elementCreate('div', {
                classNames: ['button_wrapper_car'],
            });
        }
        public createButtonSelect(): HTMLButtonElement {
            return elementCreate('button', {
                classNames: ['button', 'button_select', 'button_car'],
                textContent: 'select'
            });
        }
        public createButtonRemove(): HTMLButtonElement {
            return elementCreate('button', {
                classNames: ['button', 'button_remove', 'button_car'],
                textContent: 'remove'

            });
        }
        public createNameCar(): HTMLParagraphElement {
            return elementCreate('p', {
                classNames: ['car_name'],
                textContent: 'Tesla',
            });
        }
        public createButtonStart(): HTMLButtonElement {
            return elementCreate('button', {
                classNames: ['button', 'button_start', 'button_car'],
                textContent: 'Go'

            });
        }
        public createButtonStop(): HTMLButtonElement {
            return elementCreate('button', {
                classNames: ['button', 'button_stop', 'button_car'],
                textContent: 'stop'
            });
        }
        public appearWrapper(): void {
            const wrapper = this.createWrapper();
            document.body.appendChild(wrapper);
            wrapper.appendChild(this.createButtonSelect());
            wrapper.appendChild(this.createButtonRemove());
            wrapper.appendChild(this.createNameCar());
            wrapper.appendChild(this.createButtonStart());
            wrapper.appendChild(this.createButtonStop());
        }
        createCar(): void {
            const carImg = elementCreate('img', {
                classNames: ['car_image'],
                attributes: {
                src: car,
                alt: 'Car SVG'
                }
            }) as HTMLImageElement;
            const flagImg = elementCreate('img', {
                classNames: ['flag_image'],
                attributes: {
                src: flag,
                alt: 'finish flag'
                }
            }) as HTMLImageElement;
            const wrapper = elementCreate('div', {
                classNames: ['wrapper_car'],
            });
            if (wrapper) {
                wrapper.appendChild(carImg);
                wrapper.appendChild(flagImg);
            }
            document.body.appendChild(wrapper);
        }
        }