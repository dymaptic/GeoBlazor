import { buildDotNetLayerPropertiesGenerated } from './layerProperties.gb';
import { buildJsLayerPropertiesGenerated } from './layerProperties.gb';

export function buildDotNetLayerProperties(jsObject: any): any {
    return buildDotNetLayerPropertiesGenerated(jsObject);
}

export function buildJsLayerProperties(dotNetObject: any): any {
    return buildJsLayerPropertiesGenerated(dotNetObject);
}
