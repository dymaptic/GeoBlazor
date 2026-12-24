
export async function buildDotNetGoToOptionsBase(jsObject: any): Promise<any> {
    const { buildDotNetGoToOptionsBaseGenerated } = await import('./goToOptionsBase.gb');
    return await buildDotNetGoToOptionsBaseGenerated(jsObject);
}

export async function buildJsGoToOptionsBase(dotNetObject: any): Promise<any> {
    const { buildJsGoToOptionsBaseGenerated } = await import('./goToOptionsBase.gb');
    return await buildJsGoToOptionsBaseGenerated(dotNetObject);
}
