
export async function buildDotNetAttributeTableTemplate(jsObject: any): Promise<any> {
    const { buildDotNetAttributeTableTemplateGenerated } = await import('./attributeTableTemplate.gb');
    return await buildDotNetAttributeTableTemplateGenerated(jsObject);
}

export async function buildJsAttributeTableTemplate(dotNetObject: any): Promise<any> {
    const { buildJsAttributeTableTemplateGenerated } = await import('./attributeTableTemplate.gb');
    return await buildJsAttributeTableTemplateGenerated(dotNetObject);
}
