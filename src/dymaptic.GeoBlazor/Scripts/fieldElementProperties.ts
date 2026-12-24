
export async function buildDotNetFieldElementProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldElementPropertiesGenerated } = await import('./fieldElementProperties.gb');
    return await buildDotNetFieldElementPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldElementProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldElementPropertiesGenerated } = await import('./fieldElementProperties.gb');
    return await buildJsFieldElementPropertiesGenerated(dotNetObject, layerId, viewId);
}
