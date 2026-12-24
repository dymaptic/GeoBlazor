
export async function buildDotNetViewEvent(jsObject: any): Promise<any> {
    const { buildDotNetViewEventGenerated } = await import('./viewEvent.gb');
    return await buildDotNetViewEventGenerated(jsObject);
}

export async function buildJsViewEvent(dotNetObject: any): Promise<any> {
    const { buildJsViewEventGenerated } = await import('./viewEvent.gb');
    return await buildJsViewEventGenerated(dotNetObject);
}
