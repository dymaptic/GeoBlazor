import { buildJsFeatureReferenceGlobalIdGenerated } from './featureReferenceGlobalId.gb';
import { buildDotNetFeatureReferenceGlobalIdGenerated } from './featureReferenceGlobalId.gb';

export function buildDotNetFeatureReferenceGlobalId(jsObject: any): any {
    return buildDotNetFeatureReferenceGlobalIdGenerated(jsObject);
}

export function buildJsFeatureReferenceGlobalId(dotNetObject: any): any {
    return buildJsFeatureReferenceGlobalIdGenerated(dotNetObject);
}
