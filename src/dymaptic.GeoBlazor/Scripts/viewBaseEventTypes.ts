
export async function buildDotNetViewBaseEventTypes(jsObject: any): Promise<any> {
    const { buildDotNetViewBaseEventTypesGenerated } = await import('./viewBaseEventTypes.gb');
    return await buildDotNetViewBaseEventTypesGenerated(jsObject);
}

export async function buildJsViewBaseEventTypes(dotNetObject: any): Promise<any> {
    const { buildJsViewBaseEventTypesGenerated } = await import('./viewBaseEventTypes.gb');
    return await buildJsViewBaseEventTypesGenerated(dotNetObject);
}
