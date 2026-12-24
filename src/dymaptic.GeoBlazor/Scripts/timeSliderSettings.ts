
export async function buildDotNetTimeSliderSettings(jsObject: any): Promise<any> {
    const { buildDotNetTimeSliderSettingsGenerated } = await import('./timeSliderSettings.gb');
    return await buildDotNetTimeSliderSettingsGenerated(jsObject);
}

export async function buildJsTimeSliderSettings(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeSliderSettingsGenerated } = await import('./timeSliderSettings.gb');
    return await buildJsTimeSliderSettingsGenerated(dotNetObject, layerId, viewId);
}
