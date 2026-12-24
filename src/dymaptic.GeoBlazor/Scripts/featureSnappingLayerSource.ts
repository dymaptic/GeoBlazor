// override generated code in this file
import {
    buildDotNetFeatureSnappingLayerSourceGenerated,
    buildJsFeatureSnappingLayerSourceGenerated
} from './featureSnappingLayerSource.gb';

export function buildJsFeatureSnappingLayerSource(dotNetObject: any): any {
    return buildJsFeatureSnappingLayerSourceGenerated(dotNetObject);
}

export function buildDotNetFeatureSnappingLayerSource(jsObject: any): any {
    return buildDotNetFeatureSnappingLayerSourceGenerated(jsObject);
}
