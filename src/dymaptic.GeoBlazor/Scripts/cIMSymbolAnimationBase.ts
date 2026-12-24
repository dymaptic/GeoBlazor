export async function buildDotNetCIMSymbolAnimationBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolAnimationBaseGenerated } = await import('./cIMSymbolAnimationBase.gb');
    return await buildDotNetCIMSymbolAnimationBaseGenerated(jsObject);
}

export async function buildJsCIMSymbolAnimationBase(dotNetObject: any): Promise<any> {
    const { buildJsCIMSymbolAnimationBaseGenerated } = await import('./cIMSymbolAnimationBase.gb');
    return await buildJsCIMSymbolAnimationBaseGenerated(dotNetObject);
}
