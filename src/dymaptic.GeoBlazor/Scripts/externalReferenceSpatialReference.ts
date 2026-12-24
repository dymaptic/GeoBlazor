import { buildJsExternalReferenceSpatialReferenceGenerated } from './externalReferenceSpatialReference.gb';
import { buildDotNetExternalReferenceSpatialReferenceGenerated } from './externalReferenceSpatialReference.gb';

export function buildDotNetExternalReferenceSpatialReference(jsObject: any): any {
    return buildDotNetExternalReferenceSpatialReferenceGenerated(jsObject);
}

export function buildJsExternalReferenceSpatialReference(dotNetObject: any): any {
    return buildJsExternalReferenceSpatialReferenceGenerated(dotNetObject);
}
