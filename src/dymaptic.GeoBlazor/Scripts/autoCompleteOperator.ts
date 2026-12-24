import * as autoCompleteOperator from '@arcgis/core/geometry/operators/autoCompleteOperator';
import AutoCompleteOperatorGenerated from './autoCompleteOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetAutoCompleteOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAutoCompleteOperatorGenerated } = await import('./autoCompleteOperator.gb');
    return await buildDotNetAutoCompleteOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsAutoCompleteOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAutoCompleteOperatorGenerated } = await import('./autoCompleteOperator.gb');
    return await buildJsAutoCompleteOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class AutoCompleteOperatorWrapper extends AutoCompleteOperatorGenerated {

    constructor(_component?: any) {
        super(autoCompleteOperator);
    }

    // ArcGIS returns an array of polygons, but the generated method converts the whole array as a single polygon
    override async execute(polygons: any, polylines: any): Promise<any> {
        const { buildJsPolygon, buildDotNetPolygon } = await import('./polygon');
        const { buildJsPolyline } = await import('./polyline');
        const results = (this.component as any).execute(polygons.map((polygon: any) => buildJsPolygon(polygon)),
            polylines.map((polyline: any) => buildJsPolyline(polyline))) as any[];
        return results.map(result => hasValue(result) ? buildDotNetPolygon(result) : null);
    }
    
}
