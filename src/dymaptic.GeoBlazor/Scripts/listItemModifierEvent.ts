
export async function buildDotNetListItemModifierEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetListItemModifierEventGenerated } = await import('./listItemModifierEvent.gb');
    return await buildDotNetListItemModifierEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsListItemModifierEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsListItemModifierEventGenerated } = await import('./listItemModifierEvent.gb');
    return await buildJsListItemModifierEventGenerated(dotNetObject, layerId, viewId);
}
