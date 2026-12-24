import * as generalizeOperator from '@arcgis/core/geometry/operators/generalizeOperator';
import GeneralizeOperatorGenerated from './generalizeOperator.gb';
// override generated code in this file

export async function buildJsGeneralizeOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeneralizeOperatorGenerated } = await import('./generalizeOperator.gb');
    return await buildJsGeneralizeOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGeneralizeOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeneralizeOperatorGenerated } = await import('./generalizeOperator.gb');
    return await buildDotNetGeneralizeOperatorGenerated(jsObject, layerId, viewId);
}

export default class GeneralizeOperatorWrapper extends GeneralizeOperatorGenerated {

    constructor(_component?: any) {
        super(generalizeOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, maxDeviation: any, options?: any | null): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(maxDeviation);
        if (options !== null && options !== undefined) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
