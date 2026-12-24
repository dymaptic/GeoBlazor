import { buildDotNetRelationshipQueryPropertiesGenerated } from './relationshipQueryProperties.gb';
import { buildJsRelationshipQueryPropertiesGenerated } from './relationshipQueryProperties.gb';

export function buildDotNetRelationshipQueryProperties(jsObject: any): any {
    return buildDotNetRelationshipQueryPropertiesGenerated(jsObject);
}

export function buildJsRelationshipQueryProperties(dotNetObject: any): any {
    return buildJsRelationshipQueryPropertiesGenerated(dotNetObject);
}
