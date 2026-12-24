
export async function buildDotNetTableFilter(jsObject: any): Promise<any> {
    const { buildDotNetTableFilterGenerated } = await import('./tableFilter.gb');
    return await buildDotNetTableFilterGenerated(jsObject);
}

export async function buildJsTableFilter(dotNetObject: any): Promise<any> {
    const { buildJsTableFilterGenerated } = await import('./tableFilter.gb');
    return await buildJsTableFilterGenerated(dotNetObject);
}
