import { buildJsExternalReferencePolylineGenerated } from './externalReferencePolyline.gb';
import { buildDotNetExternalReferencePolylineGenerated } from './externalReferencePolyline.gb';

export function buildDotNetExternalReferencePolyline(jsObject: any): any {
    return buildDotNetExternalReferencePolylineGenerated(jsObject);
}

export function buildJsExternalReferencePolyline(dotNetObject: any): any {
    return buildJsExternalReferencePolylineGenerated(dotNetObject);
}
