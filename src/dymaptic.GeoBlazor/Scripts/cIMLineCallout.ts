
export async function buildDotNetCIMLineCallout(jsObject: any): Promise<any> {
    const { buildDotNetCIMLineCalloutGenerated } = await import('./cIMLineCallout.gb');
    return await buildDotNetCIMLineCalloutGenerated(jsObject);
}

export async function buildJsCIMLineCallout(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMLineCalloutGenerated } = await import('./cIMLineCallout.gb');
    return await buildJsCIMLineCalloutGenerated(dotNetObject, layerId, viewId);
}
