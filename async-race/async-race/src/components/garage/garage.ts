import { elementCreate } from '../../utils/createElement';
import { car } from '../../assets/309542.ts';
import flag from '../../assets/flag.svg';
import { deleteCarFromServer } from '../Api/deleteCar.ts';
import { CreateTitle } from './createTitle.ts';
import { animate } from './animation.ts';
import { startEngine } from '../Api/startEngine.ts';
import { stopEngine } from '../Api/stopEngine.ts';
import { driveEngine } from '../Api/driveEngine.ts';
import { CreateUpdateCar } from './updateCar.ts';

export function createCarComponent(
    name: string,
    color: string,
    id: number,
    createTitle: CreateTitle,
    updateCar: CreateUpdateCar
): void {
    function createComponentCar(): HTMLDivElement {
        return elementCreate('div', {
            classNames: ['car_component'],
            attributes: { 'data-component-id': `${id}` }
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
        const model = createNameCar();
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
        wrapper.appendChild(model);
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
        startButton.addEventListener('click', async () => {
            startButton.disabled = true;
            stopButton.disabled = false;
            let durationMs: number = await startEngine(id);
            console.log(`Car ${id} engine started. Duration: ${durationMs.toFixed(0)}ms`);

            const containerWidth = trace.clientWidth;
            const elementWidth = 90;
            const initialOffsetLeft = 0;
            const distance = containerWidth - elementWidth - initialOffsetLeft;
            console.log(distance);

            currentAnimationControl = animate({
                duration: durationMs,
                timing: (timeFraction) => timeFraction,
                draw: (progress) => {
                    const currentX = distance * progress;
                    car.style.transform = `translateX(${currentX}px)`;
                },
                onComplete: () => {
                    console.log(`Animation completed for car ${id}`);
                    currentAnimationControl = null;
                },
            });
            const driveResponse = await driveEngine(id);
            if (driveResponse.status === 500) {
                currentAnimationControl.cancel();
                currentAnimationControl = null;
            }
        });

        stopButton.addEventListener('click', async () => {
            if (currentAnimationControl) {
                currentAnimationControl.cancel();
                currentAnimationControl = null;
            }
            car.style.transition = 'none';
            car.style.transform = 'translateX(0px)';
            startButton.disabled = false;
            stopButton.disabled = true;
            try {
                await stopEngine(id);
                console.log(`Engine stopped on server for car ${id} by user.`);
            } catch (error) {
                console.error(`Failed to stop engine on server for car ${id}:`, error);
            }
        });
        selectButton.addEventListener('click', () => {
            console.log('click select')
            updateCar.inputModel.disabled = false;
            updateCar.inputColor.disabled = false;
            updateCar.button.disabled = false;
            updateCar.inputModel.focus;
            updateCar.inputModel.value = `${name}`;
            updateCar.inputModel.setAttribute('data-id', `${id}`);

        });
    }

    function createCar(): HTMLElement {
        const svgCode = `${car}`;
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(svgCode, 'image/svg+xml');
        const svgElement = svgDocument.documentElement;
        svgElement.classList.add('car-svg-element');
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
