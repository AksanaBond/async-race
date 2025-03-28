import { HtmlElement } from "./types";
export function elementCreate<T extends keyof HTMLElementTagNameMap>(
    tagName: T,
    options?: HtmlElement
): HTMLElementTagNameMap[T] {
    const element = document.createElement(tagName);
    if (options?.classNames) {
        options.classNames.forEach((className) => element.classList.add(className));
    }
    if (options?.textContent) {
        element.textContent = options.textContent;
    }
    if (options?.attributes) {
        for (const key in options.attributes) {
            element.setAttribute(key, options.attributes[key]);
        }
    }
    return element;
}