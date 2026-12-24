import * as simplifyOperator from '@arcgis/core/geometry/operators/simplifyOperator';
import SimplifyOperatorGenerated from './simplifyOperator.gb';
// override generated code in this file

export async function buildJsSimplifyOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSimplifyOperatorGenerated } = await import('./simplifyOperator.gb');
    return await buildJsSimplifyOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSimplifyOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSimplifyOperatorGenerated } = await import('./simplifyOperator.gb');
    return await buildDotNetSimplifyOperatorGenerated(jsObject, layerId, viewId);
}

export default class SimplifyOperatorWrapper extends SimplifyOperatorGenerated {

    constructor(_component?: any) {
        super(simplifyOperator);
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
