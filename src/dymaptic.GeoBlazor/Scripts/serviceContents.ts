
export async function buildDotNetServiceContents(jsObject: any): Promise<any> {
    const { buildDotNetServiceContentsGenerated } = await import('./serviceContents.gb');
    return await buildDotNetServiceContentsGenerated(jsObject);
}

export async function buildJsServiceContents(dotNetObject: any): Promise<any> {
    const { buildJsServiceContentsGenerated } = await import('./serviceContents.gb');
    return await buildJsServiceContentsGenerated(dotNetObject);
}
