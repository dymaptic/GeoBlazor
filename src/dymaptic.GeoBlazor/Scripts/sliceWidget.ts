// override generated code in this file
import SliceWidgetGenerated from './sliceWidget.gb';
import type { ArcgisSlice } from '@arcgis/map-components/dist/components/arcgis-slice';

export default class SliceWidgetWrapper extends SliceWidgetGenerated {

    constructor(widget: ArcgisSlice) {
        super(widget);
    }
    
}

export async function buildJsSliceWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliceWidgetGenerated } = await import('./sliceWidget.gb');
    return await buildJsSliceWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSliceWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliceWidgetGenerated } = await import('./sliceWidget.gb');
    return await buildDotNetSliceWidgetGenerated(jsObject, layerId, viewId);
}
