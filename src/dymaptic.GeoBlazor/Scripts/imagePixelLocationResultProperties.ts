import { buildDotNetImagePixelLocationResultPropertiesGenerated } from './imagePixelLocationResultProperties.gb';
import { buildJsImagePixelLocationResultPropertiesGenerated } from './imagePixelLocationResultProperties.gb';

export function buildDotNetImagePixelLocationResultProperties(jsObject: any): any {
    return buildDotNetImagePixelLocationResultPropertiesGenerated(jsObject);
}

export function buildJsImagePixelLocationResultProperties(dotNetObject: any): any {
    return buildJsImagePixelLocationResultPropertiesGenerated(dotNetObject);
}
