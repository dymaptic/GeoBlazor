export async function buildDotNetFeatureContent(jsObject: any): Promise<any> {
    const { buildDotNetFeatureContentGenerated } = await import('./featureContent.gb');
    return await buildDotNetFeatureContentGenerated(jsObject);
}

export async function buildJsFeatureContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureContentGenerated } = await import('./featureContent.gb');
    const jsFeatureContent = await buildJsFeatureContentGenerated(dotNetObject, layerId, viewId);

    // The generated builder maps the content collection through the synchronous content factory, but a
    // CustomContent resolves its creator asynchronously, so it arrives as a pending Promise. ArcGIS rejects a
    // Promise as a content element. Resolving the collection here is the same fix buildJsContentCollection
    // makes for PopupTemplate.content in popupTemplate.ts, and it stays correct if the generated builder ever
    // learns to await: Promise.all passes an already-resolved value straight through.
    if (Array.isArray(jsFeatureContent?.featureContentContentCollection)) {
        jsFeatureContent.featureContentContentCollection =
            await Promise.all(jsFeatureContent.featureContentContentCollection);
    }

    return jsFeatureContent;
}
