import { buildDotNetAttributeTableFieldElementGenerated } from './attributeTableFieldElement.gb';
import { buildJsAttributeTableFieldElementGenerated } from './attributeTableFieldElement.gb';

export function buildJsAttributeTableFieldElement(dotNetObject: any): any {
    return buildJsAttributeTableFieldElementGenerated(dotNetObject);
}     

export function buildDotNetAttributeTableFieldElement(jsObject: any): any {
    return buildDotNetAttributeTableFieldElementGenerated(jsObject);
}
