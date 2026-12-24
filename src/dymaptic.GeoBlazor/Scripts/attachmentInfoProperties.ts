import { buildDotNetAttachmentInfoPropertiesGenerated } from './attachmentInfoProperties.gb';
import { buildJsAttachmentInfoPropertiesGenerated } from './attachmentInfoProperties.gb';

export function buildDotNetAttachmentInfoProperties(jsObject: any): any {
    return buildDotNetAttachmentInfoPropertiesGenerated(jsObject);
}

export function buildJsAttachmentInfoProperties(dotNetObject: any): any {
    return buildJsAttachmentInfoPropertiesGenerated(dotNetObject);
}
