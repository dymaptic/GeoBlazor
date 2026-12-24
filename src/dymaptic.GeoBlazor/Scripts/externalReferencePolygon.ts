import { buildJsExternalReferencePolygonGenerated } from './externalReferencePolygon.gb';
import { buildDotNetExternalReferencePolygonGenerated } from './externalReferencePolygon.gb';

export function buildDotNetExternalReferencePolygon(jsObject: any): any {
    return buildDotNetExternalReferencePolygonGenerated(jsObject);
}

export function buildJsExternalReferencePolygon(dotNetObject: any): any {
    return buildJsExternalReferencePolygonGenerated(dotNetObject);
}
