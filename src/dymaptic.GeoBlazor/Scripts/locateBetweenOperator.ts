import * as locateBetweenOperator from '@arcgis/core/geometry/operators/locateBetweenOperator';
import LocateBetweenOperatorGenerated from './locateBetweenOperator.gb';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildJsLocateBetweenOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocateBetweenOperatorGenerated } = await import('./locateBetweenOperator.gb');
    return await buildJsLocateBetweenOperatorGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLocateBetweenOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocateBetweenOperatorGenerated } = await import('./locateBetweenOperator.gb');
    return await buildDotNetLocateBetweenOperatorGenerated(jsObject, layerId, viewId);
}

export default class LocateBetweenOperatorWrapper extends LocateBetweenOperatorGenerated {

    constructor(_component?: any) {
        super(locateBetweenOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, startM: any, endM: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const paramList: any[] = [geometries.map((geometry: any) => buildJsGeometry(geometry))];
        paramList.push(startM, endM);
        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetGeometry(result) : null);
    }
    
}
