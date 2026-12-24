
export async function buildDotNetWCSSpatialDomain(jsObject: any): Promise<any> {
    const { buildDotNetWCSSpatialDomainGenerated } = await import('./wCSSpatialDomain.gb');
    return await buildDotNetWCSSpatialDomainGenerated(jsObject);
}

export async function buildJsWCSSpatialDomain(dotNetObject: any): Promise<any> {
    const { buildJsWCSSpatialDomainGenerated } = await import('./wCSSpatialDomain.gb');
    return await buildJsWCSSpatialDomainGenerated(dotNetObject);
}
