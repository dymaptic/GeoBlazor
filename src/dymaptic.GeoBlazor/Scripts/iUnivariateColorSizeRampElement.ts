export async function buildDotNetIUnivariateColorSizeRampElement(jsObject: any): Promise<any> {
    const { buildDotNetIUnivariateColorSizeRampElementGenerated } =
        await import('./iUnivariateColorSizeRampElement.gb');
    return await buildDotNetIUnivariateColorSizeRampElementGenerated(jsObject);
}

export async function buildJsIUnivariateColorSizeRampElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIUnivariateColorSizeRampElementGenerated } = await import('./iUnivariateColorSizeRampElement.gb');
    return await buildJsIUnivariateColorSizeRampElementGenerated(dotNetObject, layerId, viewId);
}
