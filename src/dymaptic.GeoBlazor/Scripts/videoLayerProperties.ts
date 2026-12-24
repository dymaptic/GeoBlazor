import { buildDotNetVideoLayerPropertiesGenerated } from './videoLayerProperties.gb';
import { buildJsVideoLayerPropertiesGenerated } from './videoLayerProperties.gb';

export function buildDotNetVideoLayerProperties(jsObject: any): any {
    return buildDotNetVideoLayerPropertiesGenerated(jsObject);
}

export function buildJsVideoLayerProperties(dotNetObject: any): any {
    return buildJsVideoLayerPropertiesGenerated(dotNetObject);
}
