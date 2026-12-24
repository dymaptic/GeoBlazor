import { buildDotNetLineSymbol3DLayerPropertiesGenerated } from './lineSymbol3DLayerProperties.gb';
import { buildJsLineSymbol3DLayerPropertiesGenerated } from './lineSymbol3DLayerProperties.gb';

export function buildDotNetLineSymbol3DLayerProperties(jsObject: any): any {
    return buildDotNetLineSymbol3DLayerPropertiesGenerated(jsObject);
}

export function buildJsLineSymbol3DLayerProperties(dotNetObject: any): any {
    return buildJsLineSymbol3DLayerPropertiesGenerated(dotNetObject);
}
