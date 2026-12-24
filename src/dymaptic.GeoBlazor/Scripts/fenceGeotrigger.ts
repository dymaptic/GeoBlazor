export async function buildDotNetFenceGeotrigger(jsObject: any): Promise<any> {
    const { buildDotNetFenceGeotriggerGenerated } = await import('./fenceGeotrigger.gb');
    return await buildDotNetFenceGeotriggerGenerated(jsObject);
}

export async function buildJsFenceGeotrigger(dotNetObject: any): Promise<any> {
    const { buildJsFenceGeotriggerGenerated } = await import('./fenceGeotrigger.gb');
    return await buildJsFenceGeotriggerGenerated(dotNetObject);
}
