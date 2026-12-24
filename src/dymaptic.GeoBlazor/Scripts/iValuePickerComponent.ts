
export async function buildDotNetIValuePickerComponent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIValuePickerComponentGenerated } = await import('./iValuePickerComponent.gb');
    return await buildDotNetIValuePickerComponentGenerated(jsObject, layerId, viewId);
}

export async function buildJsIValuePickerComponent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIValuePickerComponentGenerated } = await import('./iValuePickerComponent.gb');
    return await buildJsIValuePickerComponentGenerated(dotNetObject, layerId, viewId);
}
