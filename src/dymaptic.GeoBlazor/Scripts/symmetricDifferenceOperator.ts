import * as symmetricDifferenceOperator from '@arcgis/core/geometry/operators/symmetricDifferenceOperator';
import SymmetricDifferenceOperatorGenerated from './symmetricDifferenceOperator.gb';
// override generated code in this file

export async function buildJsSymmetricDifferenceOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSymmetricDifferenceOperatorGenerated } = await import('./symmetricDifferenceOperator.gb');
    return await buildJsSymmetricDifferenceOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSymmetricDifferenceOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSymmetricDifferenceOperatorGenerated } = await import('./symmetricDifferenceOperator.gb');
    return await buildDotNetSymmetricDifferenceOperatorGenerated(jsObject, layerId, viewId);
}

export default class SymmetricDifferenceOperatorWrapper extends SymmetricDifferenceOperatorGenerated {

    constructor(_component?: any) {
        super(symmetricDifferenceOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(inputGeometries: any, rightGeometry: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = inputGeometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(buildJsGeometry(rightGeometry));

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
