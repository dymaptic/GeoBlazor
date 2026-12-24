import * as multiPartToSinglePartOperator from '@arcgis/core/geometry/operators/multiPartToSinglePartOperator';
import BaseComponent from './baseComponent';
import { hasValue } from './geoBlazor';
import { buildJsGeometry, buildDotNetGeometry } from './geometry';
export default class MultiPartToSinglePartOperatorWrapper extends BaseComponent {
    constructor(_dotNetRef: any) {
        super(multiPartToSinglePartOperator);
    }

    public async executeMany(geometries: any[], options: any): Promise<any[]> {
        if (!hasValue(geometries) || geometries.length === 0) {
            return [];
        }
        
        const jsGeometries = geometries.map(buildJsGeometry);
        let jsResult;
        if (hasValue(options.simplifyPolygons)) {
            jsResult = multiPartToSinglePartOperator.executeMany(jsGeometries, options);
        } else {
            jsResult = multiPartToSinglePartOperator.executeMany(jsGeometries);
        }

        const result = jsResult.map(buildDotNetGeometry);
        return result;
    }
}

export async function buildDotNetMultiPartToSinglePartOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultiPartToSinglePartOperatorGenerated } = await import('./multiPartToSinglePartOperator.gb');
    return await buildDotNetMultiPartToSinglePartOperatorGenerated(jsObject, layerId, viewId);
}

export function buildJsMultiPartToSinglePartOperator(dotNetObject: any): any {
    return new MultiPartToSinglePartOperatorWrapper(dotNetObject);
}
