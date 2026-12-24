import { buildDotNetFeatureReferenceLayerGenerated } from './featureReferenceLayer.gb';
import { buildJsFeatureReferenceLayerGenerated } from './featureReferenceLayer.gb';

export function buildDotNetFeatureReferenceLayer(jsObject: any): any {
    return buildDotNetFeatureReferenceLayerGenerated(jsObject);
}

export function buildJsFeatureReferenceLayer(dotNetObject: any): any {
    return buildJsFeatureReferenceLayerGenerated(dotNetObject);
}
