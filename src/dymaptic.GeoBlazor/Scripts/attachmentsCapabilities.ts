import { buildDotNetAttachmentsCapabilitiesGenerated } from './attachmentsCapabilities.gb';
import { buildJsAttachmentsCapabilitiesGenerated } from './attachmentsCapabilities.gb';


export function buildJsAttachmentsCapabilities(dotNetObject: any): any {
    return buildJsAttachmentsCapabilitiesGenerated(dotNetObject);
}     

export function buildDotNetAttachmentsCapabilities(jsObject: any): any {
    return buildDotNetAttachmentsCapabilitiesGenerated(jsObject);
}
