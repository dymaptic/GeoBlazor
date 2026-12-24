export async function buildDotNetICIMSymbolAnimation(jsObject: any): Promise<any> {
    const { buildDotNetICIMSymbolAnimationGenerated } = await import('./iCIMSymbolAnimation.gb');
    return await buildDotNetICIMSymbolAnimationGenerated(jsObject);
}

export async function buildJsICIMSymbolAnimation(dotNetObject: any): Promise<any> {
    const { buildJsICIMSymbolAnimationGenerated } = await import('./iCIMSymbolAnimation.gb');
    return await buildJsICIMSymbolAnimationGenerated(dotNetObject);
}
