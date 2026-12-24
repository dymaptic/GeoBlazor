// override generated code in this file
import PointCloudLayerViewMixinGenerated from './pointCloudLayerViewMixin.gb';
import type { PointCloudLayerViewMixin } from '@arcgis/core/views/layers/PointCloudLayerView';

export default class PointCloudLayerViewMixinWrapper extends PointCloudLayerViewMixinGenerated {

    constructor(component: PointCloudLayerViewMixin) {
        super(component);
    }

}

export async function buildDotNetPointCloudLayerViewMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointCloudLayerViewMixinGenerated } = await import('./pointCloudLayerViewMixin.gb');
    return await buildDotNetPointCloudLayerViewMixinGenerated(jsObject, layerId, viewId);
}

export async function buildJsPointCloudLayerViewMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointCloudLayerViewMixinGenerated } = await import('./pointCloudLayerViewMixin.gb');
    return await buildJsPointCloudLayerViewMixinGenerated(dotNetObject, layerId, viewId);
}
