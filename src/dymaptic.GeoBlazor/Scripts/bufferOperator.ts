import * as bufferOperator from '@arcgis/core/geometry/operators/bufferOperator';
import BufferOperatorGenerated from './bufferOperator.gb';
import { buildDotNetPolygon } from './polygon';
// override generated code in this file

export async function buildDotNetBufferOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBufferOperatorGenerated } = await import('./bufferOperator.gb');
    return await buildDotNetBufferOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsBufferOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBufferOperatorGenerated } = await import('./bufferOperator.gb');
    return await buildJsBufferOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class BufferOperatorWrapper extends BufferOperatorGenerated {

    constructor(_component?: any) {
        super(bufferOperator);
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
