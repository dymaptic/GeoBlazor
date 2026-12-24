// override generated code in this file
import SpriteSourceGenerated from './spriteSource.gb';
import type SpriteSource from '@arcgis/core/layers/support/SpriteSource';

export default class SpriteSourceWrapper extends SpriteSourceGenerated {

    constructor(component: SpriteSource) {
        super(component);
    }

}

export async function buildDotNetSpriteSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSpriteSourceGenerated } = await import('./spriteSource.gb');
    return await buildDotNetSpriteSourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsSpriteSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSpriteSourceGenerated } = await import('./spriteSource.gb');
    return await buildJsSpriteSourceGenerated(dotNetObject, layerId, viewId);
}
