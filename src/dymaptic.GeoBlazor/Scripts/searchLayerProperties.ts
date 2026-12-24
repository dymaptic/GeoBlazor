import { buildDotNetSearchLayerPropertiesGenerated } from './searchLayerProperties.gb';
import { buildJsSearchLayerPropertiesGenerated } from './searchLayerProperties.gb';

export function buildDotNetSearchLayerProperties(jsObject: any): any {
    return buildDotNetSearchLayerPropertiesGenerated(jsObject);
}

export function buildJsSearchLayerProperties(dotNetObject: any): any {
    return buildJsSearchLayerPropertiesGenerated(dotNetObject);
}
