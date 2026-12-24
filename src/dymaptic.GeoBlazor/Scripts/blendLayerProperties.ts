import { buildDotNetBlendLayerPropertiesGenerated } from './blendLayerProperties.gb';
import { buildJsBlendLayerPropertiesGenerated } from './blendLayerProperties.gb';

export function buildDotNetBlendLayerProperties(jsObject: any): any {
    return buildDotNetBlendLayerPropertiesGenerated(jsObject);
}

export function buildJsBlendLayerProperties(dotNetObject: any): any {
    return buildJsBlendLayerPropertiesGenerated(dotNetObject);
}
