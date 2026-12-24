import { buildDotNetAttachmentsCapabilitiesOperationsGenerated } from './attachmentsCapabilitiesOperations.gb';
import { buildJsAttachmentsCapabilitiesOperationsGenerated } from './attachmentsCapabilitiesOperations.gb';


export function buildJsAttachmentsCapabilitiesOperations(dotNetObject: any): any {
    return buildJsAttachmentsCapabilitiesOperationsGenerated(dotNetObject);
}     

export function buildDotNetAttachmentsCapabilitiesOperations(jsObject: any): any {
    return buildDotNetAttachmentsCapabilitiesOperationsGenerated(jsObject);
}
