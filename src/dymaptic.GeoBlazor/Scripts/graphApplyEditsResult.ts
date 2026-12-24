export async function buildDotNetGraphApplyEditsResult(jsObject: any): Promise<any> {
    const { buildDotNetGraphApplyEditsResultGenerated } = await import('./graphApplyEditsResult.gb');
    return await buildDotNetGraphApplyEditsResultGenerated(jsObject);
}

export async function buildJsGraphApplyEditsResult(dotNetObject: any): Promise<any> {
    const { buildJsGraphApplyEditsResultGenerated } = await import('./graphApplyEditsResult.gb');
    return await buildJsGraphApplyEditsResultGenerated(dotNetObject);
}
