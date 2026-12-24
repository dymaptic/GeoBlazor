import { buildJsVideoInputGenerated } from './videoInput.gb';
import { buildDotNetVideoInputGenerated } from './videoInput.gb';

export function buildJsVideoInput(dotNetObject: any): any {
    return buildJsVideoInputGenerated(dotNetObject);
}     

export function buildDotNetVideoInput(jsObject: any): any {
    return buildDotNetVideoInputGenerated(jsObject);
}
