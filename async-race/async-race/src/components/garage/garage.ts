import { elementCreate } from '../../utils/createElement';
import {car} from '../../assets/309542.ts';
import flag from '../../assets/flag.svg';
export function createCarComponent(name: string, color: string): HTMLDivElement {
    function createComponentCar(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['car_component'],
        });
    }
    function createWrapper(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['button_wrapper_car'],
        });
    }

    function createButtonSelect(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button_select', 'button_car'],
            textContent: 'select',
        });
    }

    function createButtonRemove(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button_remove', 'button_car'],
            textContent: 'remove',
        });
    }

    function createNameCar(): HTMLParagraphElement {
        return elementCreate('p', {
            classNames: ['car_name'],
            textContent: name,
        });
    }

    function createButtonStart(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button_start', 'button_car'],
            textContent: 'Go',
        });
    }

    function createButtonStop(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button_stop', 'button_car'],
            textContent: 'stop',
        });
    }

    function appearWrapper(): HTMLDivElement {
        const wrapper = createWrapper();
        const carComponent = createComponentCar();
        const main = document.querySelector('.main');
        if(main) {
            main.appendChild(carComponent);
        }
        carComponent.appendChild(wrapper);
        wrapper.appendChild(createButtonSelect());
        wrapper.appendChild(createButtonRemove());
        wrapper.appendChild(createNameCar());
        wrapper.appendChild(createButtonStart());
        wrapper.appendChild(createButtonStop());
        const car = createCar();
        carComponent.appendChild(car);
        return carComponent;
    }

    function createCar(): HTMLDivElement {
        /*const carImg = elementCreate('img', {
            classNames: ['car_image'],
            attributes: {
                src: car,
                alt: 'Car SVG',
            },
        }) as HTMLImageElement; */
        const svgCode = `${car}`;
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = svgDocument.documentElement;
        const g = svgElement.firstElementChild;
        if(g) {
            g.setAttribute('fill', color);
        }

        const flagImg = elementCreate('img', {
            classNames: ['flag_image'],
            attributes: {
                src: flag,
                alt: 'finish flag',
            },
        }) as HTMLImageElement;
        const wrapper = elementCreate('div', {
            classNames: ['wrapper_car'],
        });
        if (wrapper) {
            wrapper.appendChild(svgElement);
            wrapper.appendChild(flagImg);
        }
        return wrapper;
    }
    return appearWrapper();
}
