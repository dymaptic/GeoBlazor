
export async function buildDotNetIFormInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFormInputGenerated } = await import('./iFormInput.gb');
    return await buildDotNetIFormInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFormInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFormInputGenerated } = await import('./iFormInput.gb');
    return await buildJsIFormInputGenerated(dotNetObject, layerId, viewId);
}
