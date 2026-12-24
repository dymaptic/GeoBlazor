
export async function buildDotNetCIMFill(jsObject: any): Promise<any> {
    const { buildDotNetCIMFillGenerated } = await import('./cIMFill.gb');
    return await buildDotNetCIMFillGenerated(jsObject);
}

export async function buildJsCIMFill(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsCIMFillGenerated } = await import('./cIMFill.gb');
    return await buildJsCIMFillGenerated(dotNetObject, layerId, viewId);
}
