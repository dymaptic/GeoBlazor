
export async function buildDotNetMapNotesGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMapNotesGraphicOriginGenerated } = await import('./mapNotesGraphicOrigin.gb');
    return await buildDotNetMapNotesGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsMapNotesGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMapNotesGraphicOriginGenerated } = await import('./mapNotesGraphicOrigin.gb');
    return await buildJsMapNotesGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
