import * as geodesicBufferOperator from '@arcgis/core/geometry/operators/geodesicBufferOperator';
import GeodesicBufferOperatorGenerated from './geodesicBufferOperator.gb';
import { buildDotNetPolygon } from './polygon';
// override generated code in this file

export async function buildJsGeodesicBufferOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodesicBufferOperatorGenerated } = await import('./geodesicBufferOperator.gb');
    return await buildJsGeodesicBufferOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGeodesicBufferOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodesicBufferOperatorGenerated } = await import('./geodesicBufferOperator.gb');
    return await buildDotNetGeodesicBufferOperatorGenerated(jsObject, layerId, viewId);
}

export default class GeodesicBufferOperatorWrapper extends GeodesicBufferOperatorGenerated {

    constructor(_component?: any) {
        super(geodesicBufferOperator);
    }

    // ArcGIS returns one polygon per input geometry, but the generated method converts the whole
    // array as a single polygon
    override async executeMany(geometries: any, distances: any, options?: any | null): Promise<any> {
        const { buildJsGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries, distances];
        if (options !== null && options !== undefined) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(polygon => buildDotNetPolygon(polygon));
    }
    
}
