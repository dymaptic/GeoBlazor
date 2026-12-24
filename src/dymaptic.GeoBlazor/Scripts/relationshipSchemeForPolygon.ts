import { buildJsRelationshipSchemeForPolygonGenerated } from './relationshipSchemeForPolygon.gb';
import { buildDotNetRelationshipSchemeForPolygonGenerated } from './relationshipSchemeForPolygon.gb';

export function buildDotNetRelationshipSchemeForPolygon(jsObject: any): any {
    return buildDotNetRelationshipSchemeForPolygonGenerated(jsObject);
}

export function buildJsRelationshipSchemeForPolygon(dotNetObject: any): any {
    return buildJsRelationshipSchemeForPolygonGenerated(dotNetObject);
}
