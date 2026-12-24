import * as alphaShapeOperator from '@arcgis/core/geometry/operators/alphaShapeOperator';
import AlphaShapeOperatorGenerated from './alphaShapeOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetAlphaShapeOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAlphaShapeOperatorGenerated } = await import('./alphaShapeOperator.gb');
    return await buildDotNetAlphaShapeOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsAlphaShapeOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAlphaShapeOperatorGenerated } = await import('./alphaShapeOperator.gb');
    return await buildJsAlphaShapeOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class AlphaShapeOperatorWrapper extends AlphaShapeOperatorGenerated {

    constructor(_component?: any) {
        super(alphaShapeOperator);
    }

    // ArcGIS returns an array of polygons, but the generated method converts the whole array as a single polygon
    override async executeMany(geometries: any, alpha: any, options?: any | null): Promise<any> {
        const { buildJsGeometry } = await import('./geometry');
        const { buildDotNetPolygon } = await import('./polygon');
        const paramList: any[] = [geometries.map((geometry: any) => buildJsGeometry(geometry)), alpha];

        if (hasValue(options)) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetPolygon(result) : null);
    }
    
}
