import { buildJsIRelationshipRampElementGenerated } from './iRelationshipRampElement.gb';
import { buildDotNetIRelationshipRampElementGenerated } from './iRelationshipRampElement.gb';

export function buildDotNetIRelationshipRampElement(jsObject: any): any {
    return buildDotNetIRelationshipRampElementGenerated(jsObject);
}

export function buildJsIRelationshipRampElement(dotNetObject: any): any {
    return buildJsIRelationshipRampElementGenerated(dotNetObject);
}
