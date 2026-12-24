import { buildDotNetITypeSchemeForGeometryGenerated } from './iTypeSchemeForGeometry.gb';
import { buildJsITypeSchemeForGeometryGenerated } from './iTypeSchemeForGeometry.gb';
export function buildDotNetITypeSchemeForGeometry(jsObject: any): any {
    return buildDotNetITypeSchemeForGeometryGenerated(jsObject);
}

export function buildJsITypeSchemeForGeometry(dotNetObject: any): any {
    return buildJsITypeSchemeForGeometryGenerated(dotNetObject);
}
