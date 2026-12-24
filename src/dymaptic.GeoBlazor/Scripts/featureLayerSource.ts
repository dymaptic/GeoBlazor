import { buildJsFeatureLayerSourceGenerated } from './featureLayerSource.gb';
import { buildDotNetFeatureLayerSourceGenerated } from './featureLayerSource.gb';

export function buildDotNetFeatureLayerSource(jsObject: any): any {
    return buildDotNetFeatureLayerSourceGenerated(jsObject);
}

export function buildJsFeatureLayerSource(dotNetObject: any): any {
    return buildJsFeatureLayerSourceGenerated(dotNetObject);
}
