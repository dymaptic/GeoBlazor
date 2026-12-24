
export async function buildDotNetDataModel(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetDataModelGenerated } = await import('./dataModel.gb');
    return await buildDotNetDataModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsDataModel(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsDataModelGenerated } = await import('./dataModel.gb');
    return await buildJsDataModelGenerated(dotNetObject, layerId, viewId);
}
