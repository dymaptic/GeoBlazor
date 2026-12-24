
export async function buildDotNetJobInfoProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetJobInfoPropertiesGenerated } = await import('./jobInfoProperties.gb');
    return await buildDotNetJobInfoPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsJobInfoProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsJobInfoPropertiesGenerated } = await import('./jobInfoProperties.gb');
    return await buildJsJobInfoPropertiesGenerated(dotNetObject, layerId, viewId);
}
