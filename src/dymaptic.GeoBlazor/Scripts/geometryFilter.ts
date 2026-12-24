import { buildJsGeometryFilterGenerated } from './geometryFilter.gb';
import { buildDotNetGeometryFilterGenerated } from './geometryFilter.gb';

export function buildJsGeometryFilter(dotNetObject: any): any {
    return buildJsGeometryFilterGenerated(dotNetObject);
}     

export function buildDotNetGeometryFilter(jsObject: any): any {
    return buildDotNetGeometryFilterGenerated(jsObject);
}
