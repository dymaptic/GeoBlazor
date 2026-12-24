export async function buildJsFieldElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldElementGenerated } = await import('./fieldElement.gb');
    return await buildJsFieldElementGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFieldElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldElementGenerated } = await import('./fieldElement.gb');
    return await buildDotNetFieldElementGenerated(jsObject, layerId, viewId);
}
