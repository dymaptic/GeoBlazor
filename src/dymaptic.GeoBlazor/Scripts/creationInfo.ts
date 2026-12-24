
export async function buildDotNetCreationInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCreationInfoGenerated } = await import('./creationInfo.gb');
    return await buildDotNetCreationInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsCreationInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCreationInfoGenerated } = await import('./creationInfo.gb');
    return await buildJsCreationInfoGenerated(dotNetObject, layerId, viewId);
}
