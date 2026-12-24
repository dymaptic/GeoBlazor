
export async function buildDotNetCIMHatchFill(jsObject: any): Promise<any> {
    const { buildDotNetCIMHatchFillGenerated } = await import('./cIMHatchFill.gb');
    return await buildDotNetCIMHatchFillGenerated(jsObject);
}

export async function buildJsCIMHatchFill(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMHatchFillGenerated } = await import('./cIMHatchFill.gb');
    return await buildJsCIMHatchFillGenerated(dotNetObject, layerId, viewId);
}
