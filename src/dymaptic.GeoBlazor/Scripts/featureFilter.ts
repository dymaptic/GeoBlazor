import FeatureFilterGenerated from './featureFilter.gb';
// override generated code in this file
import type FeatureFilter from '@arcgis/core/layers/support/FeatureFilter';

export async function buildJsFeatureFilter(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFeatureFilterGenerated} = await import('./featureFilter.gb');
    return await buildJsFeatureFilterGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetFeatureFilter(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetFeatureFilterGenerated} = await import('./featureFilter.gb');
    return await buildDotNetFeatureFilterGenerated(jsObject, layerId, viewId);
}

export default class FeatureFilterWrapper extends FeatureFilterGenerated {

    constructor(component: FeatureFilter) {
        super(component);
    }
    
}
