declare module "page-flip" {
  export class PageFlip {
    constructor(element: HTMLElement, settings: Record<string, number | string | boolean>);
    loadFromImages(images: string[]): void;
    loadFromHTML(pages: HTMLElement[]): void;
    on(event: string, callback: (event: { data: number }) => void): void;
    flipNext(): void;
    flipPrev(): void;
    turnToPage(page: number): void;
    destroy(): void;
  }
}