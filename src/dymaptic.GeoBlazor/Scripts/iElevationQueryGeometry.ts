import { buildDotNetIElevationQueryGeometryGenerated } from './iElevationQueryGeometry.gb';
import { buildJsIElevationQueryGeometryGenerated } from './iElevationQueryGeometry.gb';

export function buildDotNetIElevationQueryGeometry(jsObject: any): any {
    return buildDotNetIElevationQueryGeometryGenerated(jsObject);
}

export function buildJsIElevationQueryGeometry(dotNetObject: any): any {
    return buildJsIElevationQueryGeometryGenerated(dotNetObject);
}
