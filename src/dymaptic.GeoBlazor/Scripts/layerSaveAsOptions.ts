import { buildDotNetLayerSaveAsOptionsGenerated } from './layerSaveAsOptions.gb';
import { buildJsLayerSaveAsOptionsGenerated } from './layerSaveAsOptions.gb';

export function buildDotNetLayerSaveAsOptions(jsObject: any): any {
    return buildDotNetLayerSaveAsOptionsGenerated(jsObject);
}

export function buildJsLayerSaveAsOptions(dotNetObject: any): any {
    return buildJsLayerSaveAsOptionsGenerated(dotNetObject);
}
