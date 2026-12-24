
export async function buildDotNetBookmarksViewModelBookmarkSelectEvent(jsObject: any): Promise<any> {
    const { buildDotNetBookmarksViewModelBookmarkSelectEventGenerated } =
        await import('./bookmarksViewModelBookmarkSelectEvent.gb');
    return await buildDotNetBookmarksViewModelBookmarkSelectEventGenerated(jsObject);
}

export async function buildJsBookmarksViewModelBookmarkSelectEvent(dotNetObject: any): Promise<any> {
    const { buildJsBookmarksViewModelBookmarkSelectEventGenerated } =
        await import('./bookmarksViewModelBookmarkSelectEvent.gb');
    return await buildJsBookmarksViewModelBookmarkSelectEventGenerated(dotNetObject);
}
