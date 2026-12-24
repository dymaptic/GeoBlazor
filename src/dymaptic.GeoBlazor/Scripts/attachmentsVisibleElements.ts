import { buildDotNetAttachmentsVisibleElementsGenerated } from './attachmentsVisibleElements.gb';
import { buildJsAttachmentsVisibleElementsGenerated } from './attachmentsVisibleElements.gb';

export function buildJsAttachmentsVisibleElements(dotNetObject: any): any {
    return buildJsAttachmentsVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetAttachmentsVisibleElements(jsObject: any): any {
    return buildDotNetAttachmentsVisibleElementsGenerated(jsObject);
}
