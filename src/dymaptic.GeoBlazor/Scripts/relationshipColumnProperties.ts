import { buildDotNetRelationshipColumnPropertiesGenerated } from './relationshipColumnProperties.gb';
import { buildJsRelationshipColumnPropertiesGenerated } from './relationshipColumnProperties.gb';

export function buildDotNetRelationshipColumnProperties(jsObject: any): any {
    return buildDotNetRelationshipColumnPropertiesGenerated(jsObject);
}

export function buildJsRelationshipColumnProperties(dotNetObject: any): any {
    return buildJsRelationshipColumnPropertiesGenerated(dotNetObject);
}
