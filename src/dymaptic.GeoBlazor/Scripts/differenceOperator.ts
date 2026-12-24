import * as differenceOperator from '@arcgis/core/geometry/operators/differenceOperator';
import DifferenceOperatorGenerated from './differenceOperator.gb';
// override generated code in this file

export async function buildDotNetDifferenceOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDifferenceOperatorGenerated } = await import('./differenceOperator.gb');
    return await buildDotNetDifferenceOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsDifferenceOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDifferenceOperatorGenerated } = await import('./differenceOperator.gb');
    return await buildJsDifferenceOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class DifferenceOperatorWrapper extends DifferenceOperatorGenerated {

    constructor(_component?: any) {
        super(differenceOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, subtractor: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(buildJsGeometry(subtractor));

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
