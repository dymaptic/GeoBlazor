import { buildJsRelationshipContentGenerated } from './relationshipContent.gb';
import { buildDotNetRelationshipContentGenerated } from './relationshipContent.gb';
export function buildDotNetRelationshipContent(jsObject: any): any {
    return buildDotNetRelationshipContentGenerated(jsObject);
}

export function buildJsRelationshipContent(dotNetObject: any): any {
    return buildJsRelationshipContentGenerated(dotNetObject);
}
