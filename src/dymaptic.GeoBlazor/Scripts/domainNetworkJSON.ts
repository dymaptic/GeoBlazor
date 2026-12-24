
export async function buildDotNetDomainNetworkJSON(jsObject: any): Promise<any> {
    const { buildDotNetDomainNetworkJSONGenerated } = await import('./domainNetworkJSON.gb');
    return await buildDotNetDomainNetworkJSONGenerated(jsObject);
}

export async function buildJsDomainNetworkJSON(dotNetObject: any): Promise<any> {
    const { buildJsDomainNetworkJSONGenerated } = await import('./domainNetworkJSON.gb');
    return await buildJsDomainNetworkJSONGenerated(dotNetObject);
}
