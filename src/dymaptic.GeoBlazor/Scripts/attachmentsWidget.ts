// override generated code in this file
import AttachmentsWidgetGenerated from './attachmentsWidget.gb';
import type { ArcgisAttachments as AttachmentsWidget } from '@arcgis/map-components/dist/components/arcgis-attachments';

export default class AttachmentsWidgetWrapper extends AttachmentsWidgetGenerated {

    constructor(widget: AttachmentsWidget) {
        super(widget);
    }

}

export async function buildDotNetAttachmentsWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttachmentsWidgetGenerated } = await import('./attachmentsWidget.gb');
    return await buildDotNetAttachmentsWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttachmentsWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttachmentsWidgetGenerated } = await import('./attachmentsWidget.gb');
    return await buildJsAttachmentsWidgetGenerated(dotNetObject, layerId, viewId);
}
