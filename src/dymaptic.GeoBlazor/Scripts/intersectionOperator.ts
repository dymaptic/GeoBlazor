import * as intersectionOperator from '@arcgis/core/geometry/operators/intersectionOperator';
import IntersectionOperatorGenerated from './intersectionOperator.gb';
// override generated code in this file

export async function buildDotNetIntersectionOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIntersectionOperatorGenerated } = await import('./intersectionOperator.gb');
    return await buildDotNetIntersectionOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsIntersectionOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIntersectionOperatorGenerated } = await import('./intersectionOperator.gb');
    return await buildJsIntersectionOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class IntersectionOperatorWrapper extends IntersectionOperatorGenerated {

    constructor(_component?: any) {
        super(intersectionOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, intersector: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(buildJsGeometry(intersector));

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
