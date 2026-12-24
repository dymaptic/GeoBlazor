import { buildDotNetPixelBlockPropertiesGenerated } from './pixelBlockProperties.gb';
import { buildJsPixelBlockPropertiesGenerated } from './pixelBlockProperties.gb';

export function buildDotNetPixelBlockProperties(jsObject: any): any {
    return buildDotNetPixelBlockPropertiesGenerated(jsObject);
}

export function buildJsPixelBlockProperties(dotNetObject: any): any {
    return buildJsPixelBlockPropertiesGenerated(dotNetObject);
}
