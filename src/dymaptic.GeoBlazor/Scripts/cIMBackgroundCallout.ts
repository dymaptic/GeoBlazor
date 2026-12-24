
export async function buildDotNetCIMBackgroundCallout(jsObject: any): Promise<any> {
    const { buildDotNetCIMBackgroundCalloutGenerated } = await import('./cIMBackgroundCallout.gb');
    return await buildDotNetCIMBackgroundCalloutGenerated(jsObject);
}

export async function buildJsCIMBackgroundCallout(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMBackgroundCalloutGenerated } = await import('./cIMBackgroundCallout.gb');
    return await buildJsCIMBackgroundCalloutGenerated(dotNetObject, layerId, viewId);
}
