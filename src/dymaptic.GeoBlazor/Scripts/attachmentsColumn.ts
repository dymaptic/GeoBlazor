// override generated code in this file
import AttachmentsColumnGenerated from './attachmentsColumn.gb';
import type AttachmentsColumn from '@arcgis/core/widgets/FeatureTable/AttachmentsColumn';

export default class AttachmentsColumnWrapper extends AttachmentsColumnGenerated {

    constructor(component: AttachmentsColumn) {
        super(component);
    }

}

export async function buildDotNetAttachmentsColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttachmentsColumnGenerated } = await import('./attachmentsColumn.gb');
    return await buildDotNetAttachmentsColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttachmentsColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttachmentsColumnGenerated } = await import('./attachmentsColumn.gb');
    return await buildJsAttachmentsColumnGenerated(dotNetObject, layerId, viewId);
}
