import { buildJsConversionFormatGenerated } from './conversionFormat.gb';
import { buildDotNetConversionFormatGenerated } from './conversionFormat.gb';
export function buildDotNetConversionFormat(jsObject: any): any {
    return buildDotNetConversionFormatGenerated(jsObject);
}

export function buildJsConversionFormat(dotNetObject: any): any {
    return buildJsConversionFormatGenerated(dotNetObject);
}
