import { buildDotNetColorSizeStopPropertiesGenerated } from './colorSizeStopProperties.gb';
import { buildJsColorSizeStopPropertiesGenerated } from './colorSizeStopProperties.gb';

export function buildDotNetColorSizeStopProperties(jsObject: any): any {
    return buildDotNetColorSizeStopPropertiesGenerated(jsObject);
}

export function buildJsColorSizeStopProperties(dotNetObject: any): any {
    return buildJsColorSizeStopPropertiesGenerated(dotNetObject);
}
