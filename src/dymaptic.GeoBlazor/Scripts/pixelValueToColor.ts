import { buildDotNetPixelValueToColorGenerated } from './pixelValueToColor.gb';
import { buildJsPixelValueToColorGenerated } from './pixelValueToColor.gb';

export function buildDotNetPixelValueToColor(jsObject: any): any {
    return buildDotNetPixelValueToColorGenerated(jsObject);
}

export function buildJsPixelValueToColor(dotNetObject: any): any {
    return buildJsPixelValueToColorGenerated(dotNetObject);
}
