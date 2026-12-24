import { buildDotNetAttributeTableRelationshipElementGenerated } from './attributeTableRelationshipElement.gb';
import { buildJsAttributeTableRelationshipElementGenerated } from './attributeTableRelationshipElement.gb';

export function buildJsAttributeTableRelationshipElement(dotNetObject: any): any {
    return buildJsAttributeTableRelationshipElementGenerated(dotNetObject);
}     

export function buildDotNetAttributeTableRelationshipElement(jsObject: any): any {
    return buildDotNetAttributeTableRelationshipElementGenerated(jsObject);
}
