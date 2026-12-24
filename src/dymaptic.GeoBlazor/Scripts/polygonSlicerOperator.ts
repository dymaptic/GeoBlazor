import * as polygonSlicerOperator from '@arcgis/core/geometry/operators/polygonSlicerOperator';
import PolygonSlicerOperatorGenerated from './polygonSlicerOperator.gb';
import { getOrBuildJsComponent, hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetPolygonSlicerOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonSlicerOperatorGenerated } = await import('./polygonSlicerOperator.gb');
    return await buildDotNetPolygonSlicerOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonSlicerOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonSlicerOperatorGenerated } = await import('./polygonSlicerOperator.gb');
    return await buildJsPolygonSlicerOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class PolygonSlicerOperatorWrapper extends PolygonSlicerOperatorGenerated {

    constructor(_component?: any) {
        super(polygonSlicerOperator);
    }

    // ArcGIS returns an array of polygons, but the generated method converts the whole array as a single polygon
    override async recursiveSliceEqualArea(polygon: any, partCount: any, options?: any | null): Promise<any> {
        const { buildJsPolygon, buildDotNetPolygon } = await import('./polygon');
        const paramList: any[] = [buildJsPolygon(polygon), partCount];

        if (hasValue(options)) {
            paramList.push(await this.buildJsRecursiveOptions(options));
        }

        const results = (this.component as any).recursiveSliceEqualArea(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetPolygon(result) : null);
    }

    // ArcGIS returns an array of polygons, but the generated method converts the whole array as a single polygon
    override async sliceIntoStrips(polygon: any, ySlices: any, options?: any | null): Promise<any> {
        const { buildJsPolygon, buildDotNetPolygon } = await import('./polygon');
        const paramList: any[] = [buildJsPolygon(polygon), ySlices];

        if (hasValue(options)) {
            paramList.push(await this.buildJsStripsOptions(options));
        }

        const results = (this.component as any).sliceIntoStrips(...paramList) as any[];
        return results.map(result => hasValue(result) ? buildDotNetPolygon(result) : null);
    }

    private async buildJsRecursiveOptions(options: any): Promise<any> {
        const { buildJsPolygonSlicerOperatorRecursiveSliceEqualAreaOptions } =
            await import('./polygonSlicerOperatorRecursiveSliceEqualAreaOptions');
        return await getOrBuildJsComponent(
            options,
            () => buildJsPolygonSlicerOperatorRecursiveSliceEqualAreaOptions(options, this.layerId, this.viewId));
    }

    private async buildJsStripsOptions(options: any): Promise<any> {
        const { buildJsPolygonSlicerOperatorSliceIntoStripsOptions } =
            await import('./polygonSlicerOperatorSliceIntoStripsOptions');
        return await getOrBuildJsComponent(
            options,
            () => buildJsPolygonSlicerOperatorSliceIntoStripsOptions(options, this.layerId, this.viewId));
    }
    
}
