import { buildJsConversionGenerated } from './conversion.gb';
import { buildDotNetConversionGenerated } from './conversion.gb';
export function buildJsConversion(dotNetObject: any): any {
    return buildJsConversionGenerated(dotNetObject);
}     

export function buildDotNetConversion(jsObject: any): any {
    return buildDotNetConversionGenerated(jsObject);
}
