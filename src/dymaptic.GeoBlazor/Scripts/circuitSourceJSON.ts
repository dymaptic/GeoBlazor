
export async function buildDotNetCircuitSourceJSON(jsObject: any): Promise<any> {
    const { buildDotNetCircuitSourceJSONGenerated } = await import('./circuitSourceJSON.gb');
    return await buildDotNetCircuitSourceJSONGenerated(jsObject);
}

export async function buildJsCircuitSourceJSON(dotNetObject: any): Promise<any> {
    const { buildJsCircuitSourceJSONGenerated } = await import('./circuitSourceJSON.gb');
    return await buildJsCircuitSourceJSONGenerated(dotNetObject);
}
