
export async function buildDotNetCIMCalloutBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMCalloutBaseGenerated } = await import('./cIMCalloutBase.gb');
    return await buildDotNetCIMCalloutBaseGenerated(jsObject);
}

export async function buildJsCIMCalloutBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMCalloutBaseGenerated } = await import('./cIMCalloutBase.gb');
    return await buildJsCIMCalloutBaseGenerated(dotNetObject, layerId, viewId);
}
