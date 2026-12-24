import { buildDotNetFeatureReferenceObjectIdPropertiesGenerated } from './featureReferenceObjectIdProperties.gb';
import { buildJsFeatureReferenceObjectIdPropertiesGenerated } from './featureReferenceObjectIdProperties.gb';

export function buildDotNetFeatureReferenceObjectIdProperties(jsObject: any): any {
    return buildDotNetFeatureReferenceObjectIdPropertiesGenerated(jsObject);
}

export function buildJsFeatureReferenceObjectIdProperties(dotNetObject: any): any {
    return buildJsFeatureReferenceObjectIdPropertiesGenerated(dotNetObject);
}
