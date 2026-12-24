// override generated code in this file
import SlideGenerated from './slide.gb';
import type Slide from '@arcgis/core/webscene/Slide';
import { replaceMapBasemap } from './geoBlazor';

export default class SlideWrapper extends SlideGenerated {

    constructor(component: Slide) {
        super(component);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }
    
}

export async function buildDotNetSlide(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetSlideGenerated } = await import('./slide.gb');
    return await buildDotNetSlideGenerated(jsObject, layerId, viewId);
}

export async function buildJsSlide(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsSlideGenerated } = await import('./slide.gb');
    return await buildJsSlideGenerated(dotNetObject, layerId, viewId);
}
