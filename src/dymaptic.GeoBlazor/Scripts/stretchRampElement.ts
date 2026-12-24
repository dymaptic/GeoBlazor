import { buildJsStretchRampElementGenerated } from './stretchRampElement.gb';
import { buildDotNetStretchRampElementGenerated } from './stretchRampElement.gb';

export function buildJsStretchRampElement(dotNetObject: any): any {
    return buildJsStretchRampElementGenerated(dotNetObject);
}     

export function buildDotNetStretchRampElement(jsObject: any): any {
    return buildDotNetStretchRampElementGenerated(jsObject);
}
