
export async function buildDotNetUserSettings(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUserSettingsGenerated } = await import('./userSettings.gb');
    return await buildDotNetUserSettingsGenerated(jsObject, layerId, viewId);
}

export async function buildJsUserSettings(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUserSettingsGenerated } = await import('./userSettings.gb');
    return await buildJsUserSettingsGenerated(dotNetObject, layerId, viewId);
}
