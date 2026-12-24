import * as integrateOperator from '@arcgis/core/geometry/operators/integrateOperator';
import IntegrateOperatorGenerated from './integrateOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetIntegrateOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIntegrateOperatorGenerated } = await import('./integrateOperator.gb');
    return await buildDotNetIntegrateOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsIntegrateOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIntegrateOperatorGenerated } = await import('./integrateOperator.gb');
    return await buildJsIntegrateOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class IntegrateOperatorWrapper extends IntegrateOperatorGenerated {

    constructor(_component?: any) {
        super(integrateOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const paramList: any[] = [geometries.map((geometry: any) => buildJsGeometry(geometry))];

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetGeometry(result) : null);
    }
    
}
