import { buildDotNetLayerDataCapabilitiesGenerated } from './layerDataCapabilities.gb';
import { buildJsLayerDataCapabilitiesGenerated } from './layerDataCapabilities.gb';

export function buildDotNetLayerDataCapabilities(jsObject: any): any {
    return buildDotNetLayerDataCapabilitiesGenerated(jsObject);
}

export function buildJsLayerDataCapabilities(dotNetObject: any): any {
    return buildJsLayerDataCapabilitiesGenerated(dotNetObject);
}
