import { buildDotNetGeometryEncodingWkbGenerated } from './geometryEncodingWkb.gb';
import { buildJsGeometryEncodingWkbGenerated } from './geometryEncodingWkb.gb';

export function buildDotNetGeometryEncodingWkb(jsObject: any): any {
    return buildDotNetGeometryEncodingWkbGenerated(jsObject);
}

export function buildJsGeometryEncodingWkb(dotNetObject: any): any {
    return buildJsGeometryEncodingWkbGenerated(dotNetObject);
}
