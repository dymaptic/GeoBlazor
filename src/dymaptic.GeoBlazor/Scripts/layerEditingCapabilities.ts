import { buildDotNetLayerEditingCapabilitiesGenerated } from './layerEditingCapabilities.gb';
import { buildJsLayerEditingCapabilitiesGenerated } from './layerEditingCapabilities.gb';

export function buildDotNetLayerEditingCapabilities(jsObject: any): any {
    return buildDotNetLayerEditingCapabilitiesGenerated(jsObject);
}

export function buildJsLayerEditingCapabilities(dotNetObject: any): any {
    return buildJsLayerEditingCapabilitiesGenerated(dotNetObject);
}
