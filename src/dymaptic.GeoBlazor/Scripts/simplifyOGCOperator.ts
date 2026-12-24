import * as simplifyOGCOperator from '@arcgis/core/geometry/operators/simplifyOGCOperator';
import SimplifyOGCOperatorGenerated from './simplifyOGCOperator.gb';
export async function buildDotNetSimplifyOGCOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSimplifyOGCOperatorGenerated } = await import('./simplifyOGCOperator.gb');
    return await buildDotNetSimplifyOGCOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsSimplifyOGCOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSimplifyOGCOperatorGenerated } = await import('./simplifyOGCOperator.gb');
    return await buildJsSimplifyOGCOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class SimplifyOGCOperatorWrapper extends SimplifyOGCOperatorGenerated {

    constructor(_component?: any) {
        super(simplifyOGCOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
