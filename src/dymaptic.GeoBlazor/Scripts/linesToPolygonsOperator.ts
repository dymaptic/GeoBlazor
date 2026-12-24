import * as linesToPolygonsOperator from '@arcgis/core/geometry/operators/linesToPolygonsOperator';
import LinesToPolygonsOperatorGenerated from './linesToPolygonsOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildJsLinesToPolygonsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinesToPolygonsOperatorGenerated } = await import('./linesToPolygonsOperator.gb');
    return await buildJsLinesToPolygonsOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLinesToPolygonsOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinesToPolygonsOperatorGenerated } = await import('./linesToPolygonsOperator.gb');
    return await buildDotNetLinesToPolygonsOperatorGenerated(jsObject, layerId, viewId);
}

export default class LinesToPolygonsOperatorWrapper extends LinesToPolygonsOperatorGenerated {

    constructor(_component?: any) {
        super(linesToPolygonsOperator);
    }

    // ArcGIS returns an array of polygons, but the generated method converts the whole array as a single polygon
    override async executeMany(geometries: any): Promise<any> {
        const { buildJsGeometry } = await import('./geometry');
        const { buildDotNetPolygon } = await import('./polygon');
        const results = (this.component as any).executeMany(
            geometries.map((geometry: any) => buildJsGeometry(geometry))) as any[];
        return results.map(result => hasValue(result) ? buildDotNetPolygon(result) : null);
    }
    
}
