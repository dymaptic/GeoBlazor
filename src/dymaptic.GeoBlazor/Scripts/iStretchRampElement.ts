import { buildJsIStretchRampElementGenerated } from './iStretchRampElement.gb';
import { buildDotNetIStretchRampElementGenerated } from './iStretchRampElement.gb';

export function buildDotNetIStretchRampElement(jsObject: any): any {
    return buildDotNetIStretchRampElementGenerated(jsObject);
}

export function buildJsIStretchRampElement(dotNetObject: any): any {
    return buildJsIStretchRampElementGenerated(dotNetObject);
}
