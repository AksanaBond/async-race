import { elementCreate } from '../../utils/createElement';
import { car } from '../../assets/309542.ts';
import flag from '../../assets/flag.svg';
import { deleteCarFromServer } from '../Api/deleteCar.ts';
interface CreateCarComponentOptions {
    onCarDeleted?: (id: number) => Promise<void>;
}
export function createCarComponent(name: string, color: string, id: number, options?: CreateCarComponentOptions): HTMLDivElement {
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
            attributes: { 'data-car-id': `${id}` },
        });
    }

    function createButtonRemove(): HTMLButtonElement {
        return elementCreate('button', {
            classNames: ['button', 'button_remove', 'button_car'],
            textContent: 'remove',
            attributes: { 'data-car-id': `${id}` },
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

    function appearWrapper(): void {
        const wrapper = createWrapper();
        const carComponent = createComponentCar();
        const removeButton = createButtonRemove();
        const selectButton = createButtonSelect();
        const name = createNameCar();
        const startButton = createButtonStart();
        const stopButton = createButtonStop();
        const main = document.querySelector('.main');
        if (main) {
            main.appendChild(carComponent);
        }
        carComponent.appendChild(wrapper);
        wrapper.appendChild(selectButton);
        wrapper.appendChild(removeButton);
        wrapper.appendChild(name);
        wrapper.appendChild(startButton);
        wrapper.appendChild(stopButton);
        const car = createCar();
        carComponent.appendChild(car);
        removeButton.addEventListener('click', async () => {
            try {
                await deleteCarFromServer(id);
                console.log(`UI: Car ${id} deleted successfully via API function.`);
                carComponent.remove();
                // !!! Уведомляем App об удалении !!!
                if (options?.onCarDeleted) {
                    await options.onCarDeleted(id);
                }
            } catch (error) {
                // Ловим ошибки, выброшенные из deleteCarFromServer
                console.error(`UI: Failed to delete car ${id}:`, error);
            }
        });
    }

    function createCar(): HTMLDivElement {
        const svgCode = `${car}`;
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = svgDocument.documentElement;
        const g = svgElement.firstElementChild;
        if (g) {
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
    appearWrapper();

}
