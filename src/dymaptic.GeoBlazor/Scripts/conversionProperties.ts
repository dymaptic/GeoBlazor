import { buildDotNetConversionPropertiesGenerated } from './conversionProperties.gb';
import { buildJsConversionPropertiesGenerated } from './conversionProperties.gb';

export function buildDotNetConversionProperties(jsObject: any): any {
    return buildDotNetConversionPropertiesGenerated(jsObject);
}

export function buildJsConversionProperties(dotNetObject: any): any {
    return buildJsConversionPropertiesGenerated(dotNetObject);
}
