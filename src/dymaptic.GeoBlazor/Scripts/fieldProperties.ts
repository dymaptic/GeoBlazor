
export async function buildDotNetFieldProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldPropertiesGenerated } = await import('./fieldProperties.gb');
    return await buildDotNetFieldPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldPropertiesGenerated } = await import('./fieldProperties.gb');
    return await buildJsFieldPropertiesGenerated(dotNetObject, layerId, viewId);
}
