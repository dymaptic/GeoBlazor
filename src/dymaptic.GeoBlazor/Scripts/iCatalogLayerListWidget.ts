export async function buildDotNetICatalogLayerListWidget(jsObject: any): Promise<any> {
    try {
        const { buildDotNetCatalogLayerListWidget } = await import('./catalogLayerListWidget');
        return await buildDotNetCatalogLayerListWidget(jsObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
export async function buildJsICatalogLayerListWidget(dotNetObject: any): Promise<any> {
    try {
        const { buildJsCatalogLayerListWidget } = await import('./catalogLayerListWidget');
        return await buildJsCatalogLayerListWidget(dotNetObject, null, null);
    } catch (e) {
        
        throw e;
    }
}
