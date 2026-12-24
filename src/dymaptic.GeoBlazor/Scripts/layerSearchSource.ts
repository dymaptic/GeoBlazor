// override generated code in this file

import {ensureDotNetInvokeShim, hasValue, lookupGeoBlazorId} from './geoBlazor';

export async function buildJsLayerSearchSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    // the generated builder's getResults / getSuggestions closures call dotNetObject.invokeMethodAsync
    ensureDotNetInvokeShim(dotNetObject);

    const { buildJsLayerSearchSourceGenerated } = await import('./layerSearchSource.gb');
    return await buildJsLayerSearchSourceGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLayerSearchSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetLayerSearchSourceGenerated} = await import('./layerSearchSource.gb');
    const dnObject = await buildDotNetLayerSearchSourceGenerated(jsObject, layerId, viewId);
    
    if (hasValue(jsObject.layer)) {
        dnObject.layerId = lookupGeoBlazorId(jsObject.layer);
    }
    
    return dnObject;
}
