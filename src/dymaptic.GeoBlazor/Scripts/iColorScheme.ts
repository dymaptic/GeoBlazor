
export async function buildDotNetIColorScheme(jsObject: any): Promise<any> {
    const { buildDotNetIColorSchemeGenerated } = await import('./iColorScheme.gb');
    return await buildDotNetIColorSchemeGenerated(jsObject);
}

export async function buildJsIColorScheme(dotNetObject: any): Promise<any> {
    const { buildJsIColorSchemeGenerated } = await import('./iColorScheme.gb');
    return await buildJsIColorSchemeGenerated(dotNetObject);
}
