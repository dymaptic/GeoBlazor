
export async function buildDotNetBookmarkEditEvent(jsObject: any): Promise<any> {
    const { buildDotNetBookmarkEditEventGenerated } = await import('./bookmarkEditEvent.gb');
    return await buildDotNetBookmarkEditEventGenerated(jsObject);
}

export async function buildJsBookmarkEditEvent(dotNetObject: any): Promise<any> {
    const { buildJsBookmarkEditEventGenerated } = await import('./bookmarkEditEvent.gb');
    return await buildJsBookmarkEditEventGenerated(dotNetObject);
}
