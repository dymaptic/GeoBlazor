// override generated code in this file
import TransformationGenerated from './transformation.gb';
import Transformation from '@arcgis/core/geometry/operators/support/Transformation';
import { arcGisObjectRefs, jsObjectRefs, hasValue } from './geoBlazor';

export default class TransformationWrapper extends TransformationGenerated {

    constructor(component: Transformation) {
        super(component);
    }

}

export async function buildDotNetTransformation(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTransformationGenerated } = await import('./transformation.gb');
    return await buildDotNetTransformationGenerated(jsObject, layerId, viewId);
}

export async function buildJsTransformation(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    // reuse the live object so state set through Shift, Scale, etc. survives into later operator calls
    if (hasValue(arcGisObjectRefs[dotNetObject.id])) {
        return arcGisObjectRefs[dotNetObject.id];
    }

    // the generated builder creates an empty object literal, which ArcGIS rejects as a Transformation
    const jsTransformation = new Transformation();
    const transformationWrapper = new TransformationWrapper(jsTransformation);
    transformationWrapper.geoBlazorId = dotNetObject.id;
    transformationWrapper.viewId = viewId;
    transformationWrapper.layerId = layerId;
    transformationWrapper.dotNetComponentReference = dotNetObject.dotNetComponentReference;

    jsObjectRefs[dotNetObject.id] = transformationWrapper;
    arcGisObjectRefs[dotNetObject.id] = jsTransformation;

    return jsTransformation;
}
