import PixelBlockGenerated from './pixelBlock.gb';
// override generated code in this file
import type PixelBlock from '@arcgis/core/layers/support/PixelBlock';

export async function buildJsPixelBlock(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsPixelBlockGenerated} = await import('./pixelBlock.gb');
    return await buildJsPixelBlockGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPixelBlock(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetPixelBlockGenerated} = await import('./pixelBlock.gb');
    return await buildDotNetPixelBlockGenerated(jsObject, layerId, viewId);
}

export default class PixelBlockWrapper extends PixelBlockGenerated {

    constructor(component: PixelBlock) {
        super(component);
    }
    
}
