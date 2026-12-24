import { buildJsDocumentInputGenerated } from './documentInput.gb';
import { buildDotNetDocumentInputGenerated } from './documentInput.gb';

export function buildDotNetDocumentInput(jsObject: any): any {
    return buildDotNetDocumentInputGenerated(jsObject);
}

export function buildJsDocumentInput(dotNetObject: any): any {
    return buildJsDocumentInputGenerated(dotNetObject);
}
