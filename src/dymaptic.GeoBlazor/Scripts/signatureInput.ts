import { buildJsSignatureInputGenerated } from './signatureInput.gb';
import { buildDotNetSignatureInputGenerated } from './signatureInput.gb';

export function buildDotNetSignatureInput(jsObject: any): any {
    return buildDotNetSignatureInputGenerated(jsObject);
}

export function buildJsSignatureInput(dotNetObject: any): any {
    return buildJsSignatureInputGenerated(dotNetObject);
}
