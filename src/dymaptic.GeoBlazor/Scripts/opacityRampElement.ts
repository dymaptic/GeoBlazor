import { buildJsOpacityRampElementGenerated } from './opacityRampElement.gb';
import { buildDotNetOpacityRampElementGenerated } from './opacityRampElement.gb';

export function buildJsOpacityRampElement(dotNetObject: any): any {
    return buildJsOpacityRampElementGenerated(dotNetObject);
}     

export function buildDotNetOpacityRampElement(jsObject: any): any {
    return buildDotNetOpacityRampElementGenerated(jsObject);
}
