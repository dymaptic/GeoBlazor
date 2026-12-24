import { buildJsExternalReferenceEnvelopeGenerated } from './externalReferenceEnvelope.gb';
import { buildDotNetExternalReferenceEnvelopeGenerated } from './externalReferenceEnvelope.gb';

export function buildDotNetExternalReferenceEnvelope(jsObject: any): any {
    return buildDotNetExternalReferenceEnvelopeGenerated(jsObject);
}

export function buildJsExternalReferenceEnvelope(dotNetObject: any): any {
    return buildJsExternalReferenceEnvelopeGenerated(dotNetObject);
}
