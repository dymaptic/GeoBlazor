export async function buildJsUniqueValueClass(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUniqueValueClassGenerated } = await import('./uniqueValueClass.gb');
    return await buildJsUniqueValueClassGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUniqueValueClass(jsObject: any): Promise<any> {
    const { buildDotNetUniqueValueClassGenerated } = await import('./uniqueValueClass.gb');
    return await buildDotNetUniqueValueClassGenerated(jsObject);
}
