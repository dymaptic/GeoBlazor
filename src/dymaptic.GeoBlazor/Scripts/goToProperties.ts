import { buildDotNetGoToPropertiesGenerated } from './goToProperties.gb';

export function buildDotNetGoToProperties(jsObject: any): any {
    return buildDotNetGoToPropertiesGenerated(jsObject);
}

export async function buildJsGoToProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGoToPropertiesGenerated } = await import('./goToProperties.gb');
    return await buildJsGoToPropertiesGenerated(dotNetObject, layerId, viewId);
}
