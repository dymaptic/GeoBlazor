export async function buildDotNetIBasemapLayerListCatalogOptionsVisibleElements(jsObject: any): Promise<any> {
    try {
        const { buildDotNetBasemapLayerListCatalogOptionsVisibleElements } = await import('./basemapLayerListCatalogOptionsVisibleElements');
        return await buildDotNetBasemapLayerListCatalogOptionsVisibleElements(jsObject);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsIBasemapLayerListCatalogOptionsVisibleElements(dotNetObject: any): Promise<any> {
    try {
        const { buildJsBasemapLayerListCatalogOptionsVisibleElements } = await import('./basemapLayerListCatalogOptionsVisibleElements');
        return await buildJsBasemapLayerListCatalogOptionsVisibleElements(dotNetObject);
    } catch (e) {
        
        throw e;
    }
}
