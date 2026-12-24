export async function buildDotNetPCContinuousRendererResult(jsObject: any): Promise<any> {
    const { buildDotNetPCContinuousRendererResultGenerated } = await import('./pCContinuousRendererResult.gb');
    return await buildDotNetPCContinuousRendererResultGenerated(jsObject);
}

export async function buildJsPCContinuousRendererResult(dotNetObject: any): Promise<any> {
    const { buildJsPCContinuousRendererResultGenerated } = await import('./pCContinuousRendererResult.gb');
    return await buildJsPCContinuousRendererResultGenerated(dotNetObject);
}
