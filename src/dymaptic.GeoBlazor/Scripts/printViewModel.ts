// override generated code in this file
import PrintViewModelGenerated from './printViewModel.gb';
import type PrintViewModel from '@arcgis/core/widgets/Print/PrintViewModel';

export default class PrintViewModelWrapper extends PrintViewModelGenerated {

    constructor(component: PrintViewModel) {
        super(component);
    }
    
}

export async function buildJsPrintViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintViewModelGenerated } = await import('./printViewModel.gb');
    return await buildJsPrintViewModelGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetPrintViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintViewModelGenerated } = await import('./printViewModel.gb');
    return await buildDotNetPrintViewModelGenerated(jsObject, layerId, viewId);
}
