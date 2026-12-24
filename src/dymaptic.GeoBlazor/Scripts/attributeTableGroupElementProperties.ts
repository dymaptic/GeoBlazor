import { buildDotNetAttributeTableGroupElementPropertiesGenerated } from './attributeTableGroupElementProperties.gb';
import { buildJsAttributeTableGroupElementPropertiesGenerated } from './attributeTableGroupElementProperties.gb';

export function buildDotNetAttributeTableGroupElementProperties(jsObject: any): any {
    return buildDotNetAttributeTableGroupElementPropertiesGenerated(jsObject);
}

export function buildJsAttributeTableGroupElementProperties(dotNetObject: any): any {
    return buildJsAttributeTableGroupElementPropertiesGenerated(dotNetObject);
}
