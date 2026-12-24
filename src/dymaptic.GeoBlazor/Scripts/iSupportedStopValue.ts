
export async function buildDotNetISupportedStopValue(jsObject: any): Promise<any> {
    const { buildDotNetISupportedStopValueGenerated } = await import('./iSupportedStopValue.gb');
    return await buildDotNetISupportedStopValueGenerated(jsObject);
}

export async function buildJsISupportedStopValue(dotNetObject: any): Promise<any> {
    const { buildJsISupportedStopValueGenerated } = await import('./iSupportedStopValue.gb');
    return await buildJsISupportedStopValueGenerated(dotNetObject);
}
