
export async function buildDotNetPCContinuousResultBase(jsObject: any): Promise<any> {
    const { buildDotNetPCContinuousResultBaseGenerated } = await import('./pCContinuousResultBase.gb');
    return await buildDotNetPCContinuousResultBaseGenerated(jsObject);
}

export async function buildJsPCContinuousResultBase(dotNetObject: any): Promise<any> {
    const { buildJsPCContinuousResultBaseGenerated } = await import('./pCContinuousResultBase.gb');
    return await buildJsPCContinuousResultBaseGenerated(dotNetObject);
}
