import { elementCreate } from '../../utils/createElement';
import { car } from '../../assets/309542.ts';
import flag from '../../assets/flag.svg';
import { deleteCarFromServer } from '../Api/deleteCar.ts';
import { CreateTitle } from './createTitle.ts';
import { animate } from './animation.ts';

export function createCarComponent(name: string, color: string, id: number, createTitle: CreateTitle): void {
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
        stopButton.disabled = true;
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
        const trace = createTrace();
        const flag = createFlag();
        trace.appendChild(car);
        trace.appendChild(flag);
        carComponent.appendChild(trace);
        let currentAnimationControl: { cancel: () => void } | null = null;
        removeButton.addEventListener('click', async () => {
            try {
                await deleteCarFromServer(id);
                console.log(`UI: Car ${id} deleted successfully via API function.`);
                carComponent.remove();
                await createTitle.updateFromServer();
            } catch (error) {
                console.error(`UI: Failed to delete car ${id}:`, error);
            }
        });
        startButton.addEventListener('click', () => {
            const containerWidth = trace.clientWidth;
            console.log(containerWidth);
            console.log('Inspecting car element:', car);
            console.log('car instanceof Element:', car instanceof Element);
            const elementWidth = 90; //car.offsetWidth;
            console.log(elementWidth);
            const initialOffsetLeft = 0; //car.offsetLeft;
            const distance = containerWidth - elementWidth - initialOffsetLeft;
            console.log(distance);
            let durationMs: number = 7000;

            startButton.disabled = true;
            stopButton.disabled = false;
            currentAnimationControl = animate({
                duration: durationMs,
                timing: (timeFraction) => timeFraction,
                draw: (progress) => {
                    const currentX = distance * progress;
                    car.style.transform = `translateX(${currentX}px)`;
                },
                onComplete: () => {
                    console.log(`Animation completed for car ${id}`);
                    stopButton.disabled = false; // Нельзя остановить завершенную
                    currentAnimationControl = null; // Сбрасываем контроллер
                    // Возможно, нужно обновить состояние кнопки Start, если разрешен рестарт
                },
            });
        });
    }

    function createCar(): HTMLElement {
        const svgCode = `${car}`;
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = svgDocument.documentElement;
        const g = svgElement.firstElementChild;
        if (g) {
            g.setAttribute('fill', color);
        }
        return svgElement;
    }
    function createFlag() {
        const flagImg = elementCreate('img', {
            classNames: ['flag_image'],
            attributes: {
                src: flag,
                alt: 'finish flag',
            },
        }) as HTMLImageElement;
        return flagImg;
    }
    function createTrace(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['wrapper_car'],
        });
    }
    appearWrapper();
}
