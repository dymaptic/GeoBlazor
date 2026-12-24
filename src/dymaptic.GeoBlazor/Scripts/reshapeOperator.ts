import * as reshapeOperator from '@arcgis/core/geometry/operators/reshapeOperator';
import ReshapeOperatorGenerated from './reshapeOperator.gb';
// override generated code in this file

export async function buildJsReshapeOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsReshapeOperatorGenerated } = await import('./reshapeOperator.gb');
    return await buildJsReshapeOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetReshapeOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetReshapeOperatorGenerated } = await import('./reshapeOperator.gb');
    return await buildDotNetReshapeOperatorGenerated(jsObject, layerId, viewId);
}

export default class ReshapeOperatorWrapper extends ReshapeOperatorGenerated {

    constructor(_component?: any) {
        super(reshapeOperator);
    }

    // the generated method converts the input through the empty INormalizeUtilsGeometry converter,
    // so the geometry reaches ArcGIS without a type
    override async execute(geometry: any, reshaper: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const { buildJsPolyline } = await import('./polyline');
        const result = (this.component as any).execute(buildJsGeometry(geometry), buildJsPolyline(reshaper));
        return buildDotNetGeometry(result);
    }
    
}
