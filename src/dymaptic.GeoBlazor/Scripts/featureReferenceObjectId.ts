import { buildJsFeatureReferenceObjectIdGenerated } from './featureReferenceObjectId.gb';
import { buildDotNetFeatureReferenceObjectIdGenerated } from './featureReferenceObjectId.gb';

export function buildDotNetFeatureReferenceObjectId(jsObject: any): any {
    return buildDotNetFeatureReferenceObjectIdGenerated(jsObject);
}

export function buildJsFeatureReferenceObjectId(dotNetObject: any): any {
    return buildJsFeatureReferenceObjectIdGenerated(dotNetObject);
}
