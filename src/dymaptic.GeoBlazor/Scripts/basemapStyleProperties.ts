import { buildDotNetBasemapStylePropertiesGenerated } from './basemapStyleProperties.gb';
import { buildJsBasemapStylePropertiesGenerated } from './basemapStyleProperties.gb';

export function buildDotNetBasemapStyleProperties(jsObject: any): any {
    return buildDotNetBasemapStylePropertiesGenerated(jsObject);
}

export function buildJsBasemapStyleProperties(dotNetObject: any): any {
    return buildJsBasemapStylePropertiesGenerated(dotNetObject);
}
