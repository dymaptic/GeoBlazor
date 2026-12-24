import { buildDotNetAttachmentsViewModelPropertiesGenerated } from './attachmentsViewModelProperties.gb';
import { buildJsAttachmentsViewModelPropertiesGenerated } from './attachmentsViewModelProperties.gb';

export function buildDotNetAttachmentsViewModelProperties(jsObject: any): any {
    return buildDotNetAttachmentsViewModelPropertiesGenerated(jsObject);
}

export function buildJsAttachmentsViewModelProperties(dotNetObject: any): any {
    return buildJsAttachmentsViewModelPropertiesGenerated(dotNetObject);
}
