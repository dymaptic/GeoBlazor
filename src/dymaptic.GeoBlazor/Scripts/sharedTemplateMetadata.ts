export async function buildDotNetSharedTemplateMetadata(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSharedTemplateMetadataGenerated } = await import('./sharedTemplateMetadata.gb');
    return await buildDotNetSharedTemplateMetadataGenerated(jsObject, layerId, viewId);
}

export async function buildJsSharedTemplateMetadata(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSharedTemplateMetadataGenerated } = await import('./sharedTemplateMetadata.gb');
    return await buildJsSharedTemplateMetadataGenerated(dotNetObject, layerId, viewId);
}
