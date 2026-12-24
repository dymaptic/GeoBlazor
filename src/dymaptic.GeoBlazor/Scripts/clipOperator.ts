import * as clipOperator from '@arcgis/core/geometry/operators/clipOperator';
import ClipOperatorGenerated from './clipOperator.gb';
// override generated code in this file

export async function buildDotNetClipOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClipOperatorGenerated } = await import('./clipOperator.gb');
    return await buildDotNetClipOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsClipOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClipOperatorGenerated } = await import('./clipOperator.gb');
    return await buildJsClipOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class ClipOperatorWrapper extends ClipOperatorGenerated {

    constructor(_component?: any) {
        super(clipOperator);
    }

    // ArcGIS returns one geometry per input geometry, but the generated method converts the whole
    // array as a single geometry
    override async executeMany(geometries: any, extent: any): Promise<any> {
        const { buildJsGeometry, buildDotNetGeometry } = await import('./geometry');
        const jsGeometries = geometries.map((geometry: any) => buildJsGeometry(geometry));
        const paramList: any[] = [jsGeometries];
        const { buildJsExtent } = await import('./extent');
        paramList.push(buildJsExtent(extent));

        const results = (this.component as any).executeMany(...paramList) as any[];
        return results.map(result => buildDotNetGeometry(result));
    }
    
}
