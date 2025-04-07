export function animate({ timing, draw, duration, onComplete }: {
    timing: (timeFraction: number) => number,
    draw: (progress: number) => void,
    duration: number,
    onComplete?: () => void
}): { cancel: () => void } {
    let start = performance.now();
    let requestId: number;

    requestId = requestAnimationFrame(function animateFrame(time) {
        let timeFraction = (time - start) / duration;
        if (timeFraction < 0) timeFraction = 0;
        if (timeFraction > 1) timeFraction = 1;
        let progress = timing(timeFraction);

        draw(progress); 

        if (timeFraction < 1) {
            requestId = requestAnimationFrame(animateFrame);
        } else {
            // Анимация завершена
            if (onComplete) {
                onComplete();
            }
        }
    });

    // Возвращаем объект с функцией отмены
    return {
        cancel: () => {
            cancelAnimationFrame(requestId);
            console.log('Animation cancelled by request.');
        }
    };
}