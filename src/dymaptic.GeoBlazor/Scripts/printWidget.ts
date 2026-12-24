// override generated code in this file
import PrintWidgetGenerated from './printWidget.gb';
import type { ArcgisPrint } from '@arcgis/map-components/dist/components/arcgis-print';

export default class PrintWidgetWrapper extends PrintWidgetGenerated {

    constructor(widget: ArcgisPrint) {
        super(widget);
    }
    
    async setTemplateOptions(templateOptions: any): Promise<void> {
        const { buildJsTemplateOptions } = await import('./templateOptions');
        const jsTemplateOptions = await buildJsTemplateOptions(templateOptions, this.layerId, this.viewId);
        this.widget.templateOptions = jsTemplateOptions;
    }
    
    async getTemplateOptions(): Promise<any> {
        const { buildDotNetTemplateOptions } = await import('./templateOptions');
        return await buildDotNetTemplateOptions(this.widget.templateOptions, this.layerId, this.viewId);
    }
}

export async function buildJsPrintWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    // the generated builder already wires arcgisComplete/arcgisSubmit; do not attach duplicates here
    const { buildJsPrintWidgetGenerated } = await import('./printWidget.gb');
    return await buildJsPrintWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetPrintWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintWidgetGenerated } = await import('./printWidget.gb');
    return await buildDotNetPrintWidgetGenerated(jsObject, layerId, viewId);
}
