import { buildDotNetSizeStopPropertiesGenerated } from './sizeStopProperties.gb';
import { buildJsSizeStopPropertiesGenerated } from './sizeStopProperties.gb';

export function buildDotNetSizeStopProperties(jsObject: any): any {
    return buildDotNetSizeStopPropertiesGenerated(jsObject);
}

export function buildJsSizeStopProperties(dotNetObject: any): any {
    return buildJsSizeStopPropertiesGenerated(dotNetObject);
}
