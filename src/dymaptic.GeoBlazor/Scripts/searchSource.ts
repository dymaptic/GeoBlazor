import LocatorSearchSource from '@arcgis/core/widgets/Search/LocatorSearchSource';
import {ensureDotNetInvokeShim, hasValue} from './geoBlazor';

export async function buildDotNetSearchSource(jsSource: any, viewId: string | null): Promise<any> {
    if (jsSource instanceof LocatorSearchSource) {
        const {buildDotNetLocatorSearchSource} = await import('./locatorSearchSource');
        return await buildDotNetLocatorSearchSource(jsSource, null, viewId);
    }

    const {buildDotNetLayerSearchSource} = await import('./layerSearchSource');
    return await buildDotNetLayerSearchSource(jsSource, null, viewId);
}

export async function buildJsSearchSource(dotNetSource: any, viewId: string | null): Promise<any> {
    let jsSource: any;

    // The generated builders (layerSearchSource.gb.ts / locatorSearchSource.gb.ts) wire up the
    // getResults / getSuggestions callbacks against `dotNetObject.invokeMethodAsync(...)`, but the
    // serialized SearchSource DTO is a plain JS object whose .NET callback reference lives on
    // `dotNetComponentReference`. Shim the method onto the DTO before delegating so the generated
    // closures invoke the real .NET reference. The two source builders do this themselves as well,
    // because the widget's `sources` reach them through the union dispatch instead of this function.
    ensureDotNetInvokeShim(dotNetSource);

    if (hasValue(dotNetSource.url)) {
        const {buildJsLocatorSearchSource} = await import('./locatorSearchSource');
        jsSource = await buildJsLocatorSearchSource(dotNetSource, null, viewId);
    } else {
        const {buildJsLayerSearchSource} = await import('./layerSearchSource');
        const layerId = dotNetSource.layerId ?? dotNetSource.layer?.id;
        jsSource = await buildJsLayerSearchSource(dotNetSource, layerId, viewId);
    }

    return jsSource;
}
