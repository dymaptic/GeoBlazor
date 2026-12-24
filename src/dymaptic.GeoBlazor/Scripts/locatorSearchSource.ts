import { ensureDotNetInvokeShim } from './geoBlazor';

export async function buildJsLocatorSearchSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    // the generated builder's getResults / getSuggestions closures call dotNetObject.invokeMethodAsync
    ensureDotNetInvokeShim(dotNetObject);

    const { buildJsLocatorSearchSourceGenerated } = await import('./locatorSearchSource.gb');
    return await buildJsLocatorSearchSourceGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLocatorSearchSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocatorSearchSourceGenerated } = await import('./locatorSearchSource.gb');
    return await buildDotNetLocatorSearchSourceGenerated(jsObject, layerId, viewId);
}
