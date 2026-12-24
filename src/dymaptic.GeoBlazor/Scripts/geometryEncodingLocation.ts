import { buildDotNetGeometryEncodingLocationGenerated } from './geometryEncodingLocation.gb';
import { buildJsGeometryEncodingLocationGenerated } from './geometryEncodingLocation.gb';

export function buildDotNetGeometryEncodingLocation(jsObject: any): any {
    return buildDotNetGeometryEncodingLocationGenerated(jsObject);
}

export function buildJsGeometryEncodingLocation(dotNetObject: any): any {
    return buildJsGeometryEncodingLocationGenerated(dotNetObject);
}
