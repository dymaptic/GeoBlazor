export async function buildDotNetVisualVariable(jsObject: any): Promise<any> {
    switch (jsObject?.type) {
        case 'color':
            const {buildDotNetColorVariable} = await import('./colorVariable');
            return await buildDotNetColorVariable(jsObject);
        case 'size':
            const {buildDotNetSizeVariable} = await import('./sizeVariable');
            return await buildDotNetSizeVariable(jsObject, null, null);
        case 'opacity':
            const {buildDotNetOpacityVariable} = await import('./opacityVariable');
            return await buildDotNetOpacityVariable(jsObject);
        case 'rotation':
            const {buildDotNetRotationVariable} = await import('./rotationVariable');
            return await buildDotNetRotationVariable(jsObject);
        default:
            throw new Error('Unknown visual variable type');
    }
}

export async function buildJsVisualVariable(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    switch (dotNetObject?.type) {
        case 'color':
            const {buildJsColorVariable} = await import('./colorVariable');
            return await buildJsColorVariable(dotNetObject);
        case 'size':
            const {buildJsSizeVariable} = await import('./sizeVariable');
            return await buildJsSizeVariable(dotNetObject, layerId, viewId);
        case 'opacity':
            const {buildJsOpacityVariable} = await import('./opacityVariable');
            return await buildJsOpacityVariable(dotNetObject);
        case 'rotation':
            const {buildJsRotationVariable} = await import('./rotationVariable');
            return await buildJsRotationVariable(dotNetObject);
        default:
            throw new Error('Unknown visual variable type');
    }
}
