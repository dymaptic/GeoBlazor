
export async function buildDotNetSettingsCommon(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSettingsCommonGenerated } = await import('./settingsCommon.gb');
    return await buildDotNetSettingsCommonGenerated(jsObject, layerId, viewId);
}

export async function buildJsSettingsCommon(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSettingsCommonGenerated } = await import('./settingsCommon.gb');
    return await buildJsSettingsCommonGenerated(dotNetObject, layerId, viewId);
}
