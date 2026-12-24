import * as proximityOperator from '@arcgis/core/geometry/operators/proximityOperator';
import ProximityOperatorGenerated from './proximityOperator.gb';
import { hasValue } from './geoBlazor';
import { buildDotNetProximityResult } from './proximityResult';
// override generated code in this file

export async function buildJsProximityOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsProximityOperatorGenerated } = await import('./proximityOperator.gb');
    return await buildJsProximityOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetProximityOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetProximityOperatorGenerated } = await import('./proximityOperator.gb');
    return await buildDotNetProximityOperatorGenerated(jsObject, layerId, viewId);
}

export default class ProximityOperatorWrapper extends ProximityOperatorGenerated {

    constructor(_component?: any) {
        super(proximityOperator);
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
