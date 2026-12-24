export async function buildDotNetPCTrueColorRendererResult(jsObject: any): Promise<any> {
    const { buildDotNetPCTrueColorRendererResultGenerated } = await import('./pCTrueColorRendererResult.gb');
    return await buildDotNetPCTrueColorRendererResultGenerated(jsObject);
}

export async function buildJsPCTrueColorRendererResult(dotNetObject: any): Promise<any> {
    const { buildJsPCTrueColorRendererResultGenerated } = await import('./pCTrueColorRendererResult.gb');
    return await buildJsPCTrueColorRendererResultGenerated(dotNetObject);
}
