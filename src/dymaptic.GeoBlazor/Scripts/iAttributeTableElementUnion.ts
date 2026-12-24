
export async function buildDotNetIAttributeTableElementUnion(jsObject: any): Promise<any> {
    const { buildDotNetIAttributeTableElementUnionGenerated } = await import('./iAttributeTableElementUnion.gb');
    return await buildDotNetIAttributeTableElementUnionGenerated(jsObject);
}

export async function buildJsIAttributeTableElementUnion(dotNetObject: any): Promise<any> {
    const { buildJsIAttributeTableElementUnionGenerated } = await import('./iAttributeTableElementUnion.gb');
    return await buildJsIAttributeTableElementUnionGenerated(dotNetObject);
}
