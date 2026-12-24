import { hasValue } from './geoBlazor';
import { buildJsFeatureSet } from './featureSet';

export async function buildDotNetServiceAreaParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaParametersGenerated } = await import('./serviceAreaParameters.gb');
    return await buildDotNetServiceAreaParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaParametersGenerated } = await import('./serviceAreaParameters.gb');
    const jsServiceAreaParameters = await buildJsServiceAreaParametersGenerated(dotNetObject, layerId, viewId);
    // `facilities` is a union type, so ArcGIS declares it with no autocast but still calls toJSON() on it when
    // serializing the request. The generated builder assigns the raw .NET object, which has no toJSON. The
    // codegen cannot take this over: FeatureSet and NetworkFeatureSet have identical property shapes, so the
    // union has no discriminator to dispatch on. Treated as a FeatureSet, which is what ArcGIS wants here.
    if (hasValue(dotNetObject.facilities?.features)) {
        jsServiceAreaParameters.facilities = buildJsFeatureSet(dotNetObject.facilities);
    }
    return jsServiceAreaParameters;
}
