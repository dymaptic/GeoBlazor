export async function buildDotNetPCClassRendererResult(jsObject: any): Promise<any> {
    const { buildDotNetPCClassRendererResultGenerated } = await import('./pCClassRendererResult.gb');
    return await buildDotNetPCClassRendererResultGenerated(jsObject);
}

export async function buildJsPCClassRendererResult(dotNetObject: any): Promise<any> {
    const { buildJsPCClassRendererResultGenerated } = await import('./pCClassRendererResult.gb');
    return await buildJsPCClassRendererResultGenerated(dotNetObject);
}
