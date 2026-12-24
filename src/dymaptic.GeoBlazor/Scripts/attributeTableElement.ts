import { buildDotNetAttributeTableElementGenerated } from './attributeTableElement.gb';
import { buildJsAttributeTableElementGenerated } from './attributeTableElement.gb';

export function buildJsAttributeTableElement(dotNetObject: any): any {
    return buildJsAttributeTableElementGenerated(dotNetObject);
}     

export function buildDotNetAttributeTableElement(jsObject: any): any {
    return buildDotNetAttributeTableElementGenerated(jsObject);
}
