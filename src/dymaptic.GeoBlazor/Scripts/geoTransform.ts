import { buildDotNetGeoTransformGenerated } from './geoTransform.gb';
import { buildJsGeoTransformGenerated } from './geoTransform.gb';

export function buildDotNetGeoTransform(jsObject: any): any {
    return buildDotNetGeoTransformGenerated(jsObject);
}

export function buildJsGeoTransform(dotNetObject: any): any {
    return buildJsGeoTransformGenerated(dotNetObject);
}
