import * as labelPointOperator from '@arcgis/core/geometry/operators/labelPointOperator';
import LabelPointOperatorGenerated from './labelPointOperator.gb';
import { buildDotNetGeometry, buildJsGeometry } from './geometry';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetLabelPointOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLabelPointOperatorGenerated } = await import('./labelPointOperator.gb');
    return await buildDotNetLabelPointOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsLabelPointOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLabelPointOperatorGenerated } = await import('./labelPointOperator.gb');
    return await buildJsLabelPointOperatorGenerated(dotNetObject, layerId, viewId);
}

// The logic-component loader instantiates the default export with no arguments, so this wrapper calls the
// ArcGIS operator module directly instead of the empty component the generated base would hold.
export default class LabelPointOperatorWrapper extends LabelPointOperatorGenerated {

    constructor(_component?: any) {
        super(labelPointOperator);
    }

    async execute(geometry: any): Promise<any> {
        return buildDotNetGeometry(labelPointOperator.execute(buildJsGeometry(geometry)));
    }

    async executeMany(geometries: any[]): Promise<any> {
        if (!hasValue(geometries) || geometries.length === 0) {
            return [];
        }

        const jsGeometries = geometries.map(g => buildJsGeometry(g));
        const jsResult = labelPointOperator.executeMany(jsGeometries);

        return jsResult.map(r => buildDotNetGeometry(r));
    }
}
