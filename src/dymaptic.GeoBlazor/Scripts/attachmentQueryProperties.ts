import { buildDotNetAttachmentQueryPropertiesGenerated } from './attachmentQueryProperties.gb';
import { buildJsAttachmentQueryPropertiesGenerated } from './attachmentQueryProperties.gb';

export function buildDotNetAttachmentQueryProperties(jsObject: any): any {
    return buildDotNetAttachmentQueryPropertiesGenerated(jsObject);
}

export function buildJsAttachmentQueryProperties(dotNetObject: any): any {
    return buildJsAttachmentQueryPropertiesGenerated(dotNetObject);
}
