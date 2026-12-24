import * as polygonOverlayOperator from '@arcgis/core/geometry/operators/polygonOverlayOperator';
import PolygonOverlayOperatorGenerated from './polygonOverlayOperator.gb';
// override generated code in this file

export async function buildDotNetPolygonOverlayOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonOverlayOperatorGenerated } = await import('./polygonOverlayOperator.gb');
    return await buildDotNetPolygonOverlayOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonOverlayOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonOverlayOperatorGenerated } = await import('./polygonOverlayOperator.gb');
    return await buildJsPolygonOverlayOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class PolygonOverlayOperatorWrapper extends PolygonOverlayOperatorGenerated {

    constructor(_component?: any) {
        super(polygonOverlayOperator);
    }
    
}
