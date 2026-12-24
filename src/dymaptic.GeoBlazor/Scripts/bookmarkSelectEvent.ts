
export async function buildDotNetBookmarkSelectEvent(jsObject: any): Promise<any> {
    const { buildDotNetBookmarkSelectEventGenerated } = await import('./bookmarkSelectEvent.gb');
    return await buildDotNetBookmarkSelectEventGenerated(jsObject);
}

export async function buildJsBookmarkSelectEvent(dotNetObject: any): Promise<any> {
    const { buildJsBookmarkSelectEventGenerated } = await import('./bookmarkSelectEvent.gb');
    return await buildJsBookmarkSelectEventGenerated(dotNetObject);
}
