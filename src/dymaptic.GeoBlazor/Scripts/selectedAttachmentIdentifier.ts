import { buildDotNetSelectedAttachmentIdentifierGenerated } from './selectedAttachmentIdentifier.gb';
import { buildJsSelectedAttachmentIdentifierGenerated } from './selectedAttachmentIdentifier.gb';

export function buildDotNetSelectedAttachmentIdentifier(jsObject: any): any {
    return buildDotNetSelectedAttachmentIdentifierGenerated(jsObject);
}

export function buildJsSelectedAttachmentIdentifier(dotNetObject: any): any {
    return buildJsSelectedAttachmentIdentifierGenerated(dotNetObject);
}
