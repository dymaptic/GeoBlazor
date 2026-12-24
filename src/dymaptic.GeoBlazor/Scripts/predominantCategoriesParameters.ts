
export async function buildDotNetPredominantCategoriesParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPredominantCategoriesParametersGenerated } =
        await import('./predominantCategoriesParameters.gb');
    return await buildDotNetPredominantCategoriesParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPredominantCategoriesParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPredominantCategoriesParametersGenerated } = await import('./predominantCategoriesParameters.gb');
    return await buildJsPredominantCategoriesParametersGenerated(dotNetObject, layerId, viewId);
}
