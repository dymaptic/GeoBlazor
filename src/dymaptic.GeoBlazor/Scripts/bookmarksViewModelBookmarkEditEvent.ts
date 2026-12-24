
export async function buildDotNetBookmarksViewModelBookmarkEditEvent(jsObject: any): Promise<any> {
    const { buildDotNetBookmarksViewModelBookmarkEditEventGenerated } =
        await import('./bookmarksViewModelBookmarkEditEvent.gb');
    return await buildDotNetBookmarksViewModelBookmarkEditEventGenerated(jsObject);
}

export async function buildJsBookmarksViewModelBookmarkEditEvent(dotNetObject: any): Promise<any> {
    const { buildJsBookmarksViewModelBookmarkEditEventGenerated } =
        await import('./bookmarksViewModelBookmarkEditEvent.gb');
    return await buildJsBookmarksViewModelBookmarkEditEventGenerated(dotNetObject);
}
