import { buildDotNetAttributeTableFieldOrderGenerated } from './attributeTableFieldOrder.gb';
import { buildJsAttributeTableFieldOrderGenerated } from './attributeTableFieldOrder.gb';

export function buildDotNetAttributeTableFieldOrder(jsObject: any): any {
    return buildDotNetAttributeTableFieldOrderGenerated(jsObject);
}

export function buildJsAttributeTableFieldOrder(dotNetObject: any): any {
    return buildJsAttributeTableFieldOrderGenerated(dotNetObject);
}
