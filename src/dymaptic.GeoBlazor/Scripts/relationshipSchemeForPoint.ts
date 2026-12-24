import { buildJsRelationshipSchemeForPointGenerated } from './relationshipSchemeForPoint.gb';
import { buildDotNetRelationshipSchemeForPointGenerated } from './relationshipSchemeForPoint.gb';

export function buildDotNetRelationshipSchemeForPoint(jsObject: any): any {
    return buildDotNetRelationshipSchemeForPointGenerated(jsObject);
}

export function buildJsRelationshipSchemeForPoint(dotNetObject: any): any {
    return buildJsRelationshipSchemeForPointGenerated(dotNetObject);
}
