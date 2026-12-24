import { buildDotNetTextSymbol3DLayerPropertiesGenerated } from './textSymbol3DLayerProperties.gb';
import { buildJsTextSymbol3DLayerPropertiesGenerated } from './textSymbol3DLayerProperties.gb';

export function buildDotNetTextSymbol3DLayerProperties(jsObject: any): any {
    return buildDotNetTextSymbol3DLayerPropertiesGenerated(jsObject);
}

export function buildJsTextSymbol3DLayerProperties(dotNetObject: any): any {
    return buildJsTextSymbol3DLayerPropertiesGenerated(dotNetObject);
}
