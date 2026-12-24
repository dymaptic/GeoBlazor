import { buildDotNetAttributeTableGroupElementGenerated } from './attributeTableGroupElement.gb';
import { buildJsAttributeTableGroupElementGenerated } from './attributeTableGroupElement.gb';

export function buildJsAttributeTableGroupElement(dotNetObject: any): any {
    return buildJsAttributeTableGroupElementGenerated(dotNetObject);
}     

export function buildDotNetAttributeTableGroupElement(jsObject: any): any {
    return buildDotNetAttributeTableGroupElementGenerated(jsObject);
}
