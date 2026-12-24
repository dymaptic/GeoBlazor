import * as offsetOperator from '@arcgis/core/geometry/operators/offsetOperator';
import OffsetOperatorGenerated from './offsetOperator.gb';
// override generated code in this file

export async function buildJsOffsetOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOffsetOperatorGenerated } = await import('./offsetOperator.gb');
    return await buildJsOffsetOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetOffsetOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOffsetOperatorGenerated } = await import('./offsetOperator.gb');
    return await buildDotNetOffsetOperatorGenerated(jsObject, layerId, viewId);
}

export default class OffsetOperatorWrapper extends OffsetOperatorGenerated {

    constructor(_component?: any) {
        super(offsetOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, distance: any, options?: any | null): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(distance);
        if (options !== null && options !== undefined) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
