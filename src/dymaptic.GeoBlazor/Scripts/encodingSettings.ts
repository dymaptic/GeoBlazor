
export async function buildDotNetEncodingSettings(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEncodingSettingsGenerated } = await import('./encodingSettings.gb');
    return await buildDotNetEncodingSettingsGenerated(jsObject, layerId, viewId);
}

export async function buildJsEncodingSettings(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEncodingSettingsGenerated } = await import('./encodingSettings.gb');
    return await buildJsEncodingSettingsGenerated(dotNetObject, layerId, viewId);
}
