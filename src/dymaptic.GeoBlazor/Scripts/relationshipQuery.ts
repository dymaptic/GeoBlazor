import { buildJsRelationshipQueryGenerated } from './relationshipQuery.gb';
import { buildDotNetRelationshipQueryGenerated } from './relationshipQuery.gb';
// override generated code in this file

export function buildJsRelationshipQuery(dotNetObject: any): any {
    return buildJsRelationshipQueryGenerated(dotNetObject);
}

export function buildDotNetRelationshipQuery(jsObject: any): any {
    return buildDotNetRelationshipQueryGenerated(jsObject);
}
