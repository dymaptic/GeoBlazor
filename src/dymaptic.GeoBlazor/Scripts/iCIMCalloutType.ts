
export async function buildDotNetICIMCalloutType(jsObject: any): Promise<any> {
    const { buildDotNetICIMCalloutTypeGenerated } = await import('./iCIMCalloutType.gb');
    return await buildDotNetICIMCalloutTypeGenerated(jsObject);
}

export async function buildJsICIMCalloutType(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsICIMCalloutTypeGenerated } = await import('./iCIMCalloutType.gb');
    return await buildJsICIMCalloutTypeGenerated(dotNetObject, layerId, viewId);
}
