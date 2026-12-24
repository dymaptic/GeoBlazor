// override generated code in this file
import AttributeBinsGraphicGenerated from './attributeBinsGraphic.gb';
import type AttributeBinsGraphic from '@arcgis/core/AttributeBinsGraphic';

export default class AttributeBinsGraphicWrapper extends AttributeBinsGraphicGenerated {

    constructor(component: AttributeBinsGraphic) {
        super(component);
    }
    
}

export async function buildDotNetAttributeBinsGraphic(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttributeBinsGraphicGenerated } = await import('./attributeBinsGraphic.gb');
    return await buildDotNetAttributeBinsGraphicGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttributeBinsGraphic(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttributeBinsGraphicGenerated } = await import('./attributeBinsGraphic.gb');
    return await buildJsAttributeBinsGraphicGenerated(dotNetObject, layerId, viewId);
}
