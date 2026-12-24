import { buildDotNetAttributeTableAttachmentElementGenerated } from './attributeTableAttachmentElement.gb';
import { buildJsAttributeTableAttachmentElementGenerated } from './attributeTableAttachmentElement.gb';

export function buildJsAttributeTableAttachmentElement(dotNetObject: any): any {
    return buildJsAttributeTableAttachmentElementGenerated(dotNetObject);
}     

export function buildDotNetAttributeTableAttachmentElement(jsObject: any): any {
    return buildDotNetAttributeTableAttachmentElementGenerated(jsObject);
}
