
export async function buildDotNetICIMBaseAnimation(jsObject: any): Promise<any> {
    const { buildDotNetICIMBaseAnimationGenerated } = await import('./iCIMBaseAnimation.gb');
    return await buildDotNetICIMBaseAnimationGenerated(jsObject);
}

export async function buildJsICIMBaseAnimation(dotNetObject: any): Promise<any> {
    const { buildJsICIMBaseAnimationGenerated } = await import('./iCIMBaseAnimation.gb');
    return await buildJsICIMBaseAnimationGenerated(dotNetObject);
}
