// override generated code in this file
import ScaleRangesGenerated from './scaleRanges.gb';
import type ScaleRanges from '@arcgis/core/widgets/ScaleRangeSlider/ScaleRanges';

export default class ScaleRangesWrapper extends ScaleRangesGenerated {

    constructor(component: ScaleRanges) {
        super(component);
    }
    
}

export async function buildDotNetScaleRanges(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetScaleRangesGenerated } = await import('./scaleRanges.gb');
    return await buildDotNetScaleRangesGenerated(jsObject, layerId, viewId);
}

export async function buildJsScaleRanges(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsScaleRangesGenerated } = await import('./scaleRanges.gb');
    return await buildJsScaleRangesGenerated(dotNetObject, layerId, viewId);
}
