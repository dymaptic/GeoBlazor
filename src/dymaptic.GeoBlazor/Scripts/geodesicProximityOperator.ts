import * as geodesicProximityOperator from '@arcgis/core/geometry/operators/geodesicProximityOperator';
import GeodesicProximityOperatorGenerated from './geodesicProximityOperator.gb';
import { hasValue } from './geoBlazor';
import { buildDotNetProximityResult } from './proximityResult';
// override generated code in this file

export async function buildJsGeodesicProximityOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodesicProximityOperatorGenerated } = await import('./geodesicProximityOperator.gb');
    return await buildJsGeodesicProximityOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGeodesicProximityOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodesicProximityOperatorGenerated } = await import('./geodesicProximityOperator.gb');
    return await buildDotNetGeodesicProximityOperatorGenerated(jsObject, layerId, viewId);
}

export default class GeodesicProximityOperatorWrapper extends GeodesicProximityOperatorGenerated {

    constructor(_component?: any) {
        super(geodesicProximityOperator);
    }

    // ArcGIS returns an array of proximity results, but the generated method converts the whole array as one result
    override async getNearestVertices(geometry: any, point: any, searchRadius: any, maxVertexCountToReturn: any,
        options?: any | null): Promise<any> {
        const { buildJsGeometry } = await import('./geometry');
        const { buildJsPoint } = await import('./point');
        const paramList: any[] = [buildJsGeometry(geometry), buildJsPoint(point), searchRadius, maxVertexCountToReturn];

        if (hasValue(options)) {
            paramList.push(options);
        }

        const results = (this.component as any).getNearestVertices(...paramList) as any[];
        return await Promise.all(results.map(result => buildDotNetProximityResult(result)));
    }
    
}
