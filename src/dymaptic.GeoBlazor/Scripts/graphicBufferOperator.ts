import * as graphicBufferOperator from '@arcgis/core/geometry/operators/graphicBufferOperator';
import GraphicBufferOperatorGenerated from './graphicBufferOperator.gb';
import { buildDotNetPolygon } from './polygon';
// override generated code in this file

export async function buildDotNetGraphicBufferOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphicBufferOperatorGenerated } = await import('./graphicBufferOperator.gb');
    return await buildDotNetGraphicBufferOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphicBufferOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphicBufferOperatorGenerated } = await import('./graphicBufferOperator.gb');
    return await buildJsGraphicBufferOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class GraphicBufferOperatorWrapper extends GraphicBufferOperatorGenerated {

    constructor(_component?: any) {
        super(graphicBufferOperator);
    }

    // ArcGIS returns one polygon per input geometry, but the generated method converts the whole
    // array as a single polygon
    override async executeMany(
        geometries: any,
        distances: any,
        joins: any,
        caps: any,
        options?: any | null): Promise<any> {
        const { buildJsGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries, distances, joins, caps];
        if (options !== null && options !== undefined) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(polygon => buildDotNetPolygon(polygon));
    }
    
}
