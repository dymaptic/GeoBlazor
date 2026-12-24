import { buildJsConversionInfoGenerated } from './conversionInfo.gb';
import { buildDotNetConversionInfoGenerated } from './conversionInfo.gb';

export function buildJsConversionInfo(dotNetObject: any): any {
    return buildJsConversionInfoGenerated(dotNetObject);
}     

export function buildDotNetConversionInfo(jsObject: any): any {
    return buildDotNetConversionInfoGenerated(jsObject);
}
