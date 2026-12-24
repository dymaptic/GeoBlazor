// override generated code in this file
import AttachmentsViewModelGenerated from './attachmentsViewModel.gb';
import type AttachmentsViewModel from '@arcgis/core/widgets/Attachments/AttachmentsViewModel';

export default class AttachmentsViewModelWrapper extends AttachmentsViewModelGenerated {

    constructor(component: AttachmentsViewModel) {
        super(component);
    }

}

export async function buildDotNetAttachmentsViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttachmentsViewModelGenerated } = await import('./attachmentsViewModel.gb');
    return await buildDotNetAttachmentsViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttachmentsViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttachmentsViewModelGenerated } = await import('./attachmentsViewModel.gb');
    return await buildJsAttachmentsViewModelGenerated(dotNetObject, layerId, viewId);
}
