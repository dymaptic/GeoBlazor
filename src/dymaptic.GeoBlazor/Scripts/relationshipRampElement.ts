import { buildJsRelationshipRampElementGenerated } from './relationshipRampElement.gb';
import { buildDotNetRelationshipRampElementGenerated } from './relationshipRampElement.gb';
export function buildJsRelationshipRampElement(dotNetObject: any): any {
    return buildJsRelationshipRampElementGenerated(dotNetObject);
}

export function buildDotNetRelationshipRampElement(jsObject: any): any {
    return buildDotNetRelationshipRampElementGenerated(jsObject);
}
