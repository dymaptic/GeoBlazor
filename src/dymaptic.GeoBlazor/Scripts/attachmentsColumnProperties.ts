
export async function buildDotNetAttachmentsColumnProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttachmentsColumnPropertiesGenerated } = await import('./attachmentsColumnProperties.gb');
    return await buildDotNetAttachmentsColumnPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttachmentsColumnProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttachmentsColumnPropertiesGenerated } = await import('./attachmentsColumnProperties.gb');
    return await buildJsAttachmentsColumnPropertiesGenerated(dotNetObject, layerId, viewId);
}
