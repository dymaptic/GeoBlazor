import * as geodeticDensifyOperator from '@arcgis/core/geometry/operators/geodeticDensifyOperator';
import GeodeticDensifyOperatorGenerated from './geodeticDensifyOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetGeodeticDensifyOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeodeticDensifyOperatorGenerated } = await import('./geodeticDensifyOperator.gb');
    return await buildDotNetGeodeticDensifyOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeodeticDensifyOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeodeticDensifyOperatorGenerated } = await import('./geodeticDensifyOperator.gb');
    return await buildJsGeodeticDensifyOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class GeodeticDensifyOperatorWrapper extends GeodeticDensifyOperatorGenerated {

    constructor(_component?: any) {
        super(geodeticDensifyOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, maxSegmentLength: any, options?: any | null): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const paramList: any[] = [geometries.map((geometry: any) => buildJsGeometry(geometry))];
        paramList.push(maxSegmentLength);

        if (hasValue(options)) {
            paramList.push(options);
        }

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetGeometry(result) : null);
    }
    
}
