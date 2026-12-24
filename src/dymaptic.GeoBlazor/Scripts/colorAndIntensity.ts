import { buildJsColorAndIntensityGenerated } from './colorAndIntensity.gb';
import { buildDotNetColorAndIntensityGenerated } from './colorAndIntensity.gb';

export function buildDotNetColorAndIntensity(jsObject: any): any {
    return buildDotNetColorAndIntensityGenerated(jsObject);
}

export function buildJsColorAndIntensity(dotNetObject: any): any {
    return buildJsColorAndIntensityGenerated(dotNetObject);
}
