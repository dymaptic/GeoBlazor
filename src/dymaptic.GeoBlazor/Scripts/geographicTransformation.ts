import type GeographicTransformation from '@arcgis/core/geometry/operators/support/GeographicTransformation';
import GeographicTransformationGenerated from './geographicTransformation.gb';

export function buildDotNetGeographicTransformation(jsObject: any): any {
    if (jsObject === undefined || jsObject === null) return null;
    const steps: any[] = [];
    jsObject.steps.forEach(s => {
        steps.push({
            isInverse: s.isInverse,
            wkid: s.wkid,
            wkt: s.wkt
        });
    });
    return {
        steps: steps
    };
}

export default class GeographicTransformationWrapper extends GeographicTransformationGenerated {

    constructor(component: GeographicTransformation) {
        super(component);
    }

}

export async function buildJsGeographicTransformation(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsGeographicTransformationGenerated} = await import('./geographicTransformation.gb');
    return await buildJsGeographicTransformationGenerated(dotNetObject, layerId, viewId);
}
