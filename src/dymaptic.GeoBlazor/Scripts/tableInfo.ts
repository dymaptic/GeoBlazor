
export async function buildDotNetTableInfo(jsObject: any): Promise<any> {
    const { buildDotNetTableInfoGenerated } = await import('./tableInfo.gb');
    return await buildDotNetTableInfoGenerated(jsObject);
}

export async function buildJsTableInfo(dotNetObject: any): Promise<any> {
    const { buildJsTableInfoGenerated } = await import('./tableInfo.gb');
    return await buildJsTableInfoGenerated(dotNetObject);
}
