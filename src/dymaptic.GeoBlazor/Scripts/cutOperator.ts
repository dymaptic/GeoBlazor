import * as cutOperator from '@arcgis/core/geometry/operators/cutOperator';
import CutOperatorGenerated from './cutOperator.gb';
// override generated code in this file

export async function buildDotNetCutOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCutOperatorGenerated } = await import('./cutOperator.gb');
    return await buildDotNetCutOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsCutOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCutOperatorGenerated } = await import('./cutOperator.gb');
    return await buildJsCutOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class CutOperatorWrapper extends CutOperatorGenerated {

    constructor(_component?: any) {
        super(cutOperator);
    }

    // ArcGIS returns an array of geometries, but the generated method converts the whole array as a single geometry
    override async execute(geometry: any, polyline: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const { buildJsPolyline } = await import('./polyline');
        const results = (this.component as any).execute(buildJsGeometry(geometry), buildJsPolyline(polyline)) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
