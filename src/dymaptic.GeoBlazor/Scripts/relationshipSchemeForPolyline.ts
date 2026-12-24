import { buildJsRelationshipSchemeForPolylineGenerated } from './relationshipSchemeForPolyline.gb';
import { buildDotNetRelationshipSchemeForPolylineGenerated } from './relationshipSchemeForPolyline.gb';

export function buildDotNetRelationshipSchemeForPolyline(jsObject: any): any {
    return buildDotNetRelationshipSchemeForPolylineGenerated(jsObject);
}

export function buildJsRelationshipSchemeForPolyline(dotNetObject: any): any {
    return buildJsRelationshipSchemeForPolylineGenerated(dotNetObject);
}
