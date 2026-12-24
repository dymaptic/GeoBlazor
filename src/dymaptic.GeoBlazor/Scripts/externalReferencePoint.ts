import { buildJsExternalReferencePointGenerated } from './externalReferencePoint.gb';
import { buildDotNetExternalReferencePointGenerated } from './externalReferencePoint.gb';

export function buildDotNetExternalReferencePoint(jsObject: any): any {
    return buildDotNetExternalReferencePointGenerated(jsObject);
}

export function buildJsExternalReferencePoint(dotNetObject: any): any {
    return buildJsExternalReferencePointGenerated(dotNetObject);
}
