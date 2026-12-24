// IPSInfo is serialized from C# only: there is no ArcGIS-side builder for it, so this arm returns null
// instead of delegating to a generated function that does not exist.
export async function buildJsIPSInfo(_dotNetObject: any): Promise<any> {
    return null;
}     

export async function buildDotNetIPSInfo(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetIPSInfoGenerated } = await import('./iPSInfo.gb');
    return await buildDotNetIPSInfoGenerated(jsObject, layerId, viewId);
}
