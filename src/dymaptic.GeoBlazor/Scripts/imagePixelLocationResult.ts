import { buildJsImagePixelLocationResultGenerated } from './imagePixelLocationResult.gb';
import { buildDotNetImagePixelLocationResultGenerated } from './imagePixelLocationResult.gb';

export function buildDotNetImagePixelLocationResult(jsObject: any): any {
    return buildDotNetImagePixelLocationResultGenerated(jsObject);
}

export function buildJsImagePixelLocationResult(dotNetObject: any): any {
    return buildJsImagePixelLocationResultGenerated(dotNetObject);
}
