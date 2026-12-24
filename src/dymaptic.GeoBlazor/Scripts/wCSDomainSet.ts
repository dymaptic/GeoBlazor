
export async function buildDotNetWCSDomainSet(jsObject: any): Promise<any> {
    const { buildDotNetWCSDomainSetGenerated } = await import('./wCSDomainSet.gb');
    return await buildDotNetWCSDomainSetGenerated(jsObject);
}

export async function buildJsWCSDomainSet(dotNetObject: any): Promise<any> {
    const { buildJsWCSDomainSetGenerated } = await import('./wCSDomainSet.gb');
    return await buildJsWCSDomainSetGenerated(dotNetObject);
}
