import { buildJsImageInputGenerated } from './imageInput.gb';
import { buildDotNetImageInputGenerated } from './imageInput.gb';

export function buildDotNetImageInput(jsObject: any): any {
    return buildDotNetImageInputGenerated(jsObject);
}

export function buildJsImageInput(dotNetObject: any): any {
    return buildJsImageInputGenerated(dotNetObject);
}
