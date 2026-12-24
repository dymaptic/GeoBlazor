import { buildJsLayerReferenceGenerated } from './layerReference.gb';
import { buildDotNetLayerReferenceGenerated } from './layerReference.gb';

export function buildDotNetLayerReference(jsObject: any): any {
    return buildDotNetLayerReferenceGenerated(jsObject);
}

export function buildJsLayerReference(dotNetObject: any): any {
    return buildJsLayerReferenceGenerated(dotNetObject);
}
