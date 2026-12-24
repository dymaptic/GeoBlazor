import * as densifyOperator from '@arcgis/core/geometry/operators/densifyOperator';
import DensifyOperatorGenerated from './densifyOperator.gb';
// override generated code in this file

export async function buildDotNetDensifyOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDensifyOperatorGenerated } = await import('./densifyOperator.gb');
    return await buildDotNetDensifyOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsDensifyOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDensifyOperatorGenerated } = await import('./densifyOperator.gb');
    return await buildJsDensifyOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class DensifyOperatorWrapper extends DensifyOperatorGenerated {

    constructor(_component?: any) {
        super(densifyOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, maxSegmentLength: any, options?: any | null): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        paramList.push(maxSegmentLength);
        if (options !== null && options !== undefined) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
