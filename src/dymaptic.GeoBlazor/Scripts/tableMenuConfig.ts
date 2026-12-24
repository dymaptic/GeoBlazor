
export async function buildDotNetTableMenuConfig(jsObject: any): Promise<any> {
    const { buildDotNetTableMenuConfigGenerated } = await import('./tableMenuConfig.gb');
    return await buildDotNetTableMenuConfigGenerated(jsObject);
}

export async function buildJsTableMenuConfig(dotNetObject: any): Promise<any> {
    const { buildJsTableMenuConfigGenerated } = await import('./tableMenuConfig.gb');
    return await buildJsTableMenuConfigGenerated(dotNetObject);
}
