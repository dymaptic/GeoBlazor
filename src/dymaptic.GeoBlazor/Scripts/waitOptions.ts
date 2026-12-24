export async function buildDotNetWaitOptions(jsObject: any): Promise<any> {
    const { buildDotNetWaitOptionsGenerated } = await import('./waitOptions.gb');
    return await buildDotNetWaitOptionsGenerated(jsObject);
}

export async function buildJsWaitOptions(dotNetObject: any): Promise<any> {
    const { buildJsWaitOptionsGenerated } = await import('./waitOptions.gb');
    return await buildJsWaitOptionsGenerated(dotNetObject);
}
