
export async function buildDotNetIEditableInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIEditableInputGenerated } = await import('./iEditableInput.gb');
    return await buildDotNetIEditableInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsIEditableInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIEditableInputGenerated } = await import('./iEditableInput.gb');
    return await buildJsIEditableInputGenerated(dotNetObject, layerId, viewId);
}
