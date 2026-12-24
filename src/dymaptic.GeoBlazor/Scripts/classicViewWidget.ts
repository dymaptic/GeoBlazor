// override generated code in this file
import ClassicViewWidgetGenerated from './classicViewWidget.gb';
import type ClassicView from '@arcgis/core/widgets/Legend/styles/classic/ClassicView';

export default class ClassicViewWidgetWrapper extends ClassicViewWidgetGenerated {

    constructor(widget: ClassicView) {
        super(widget);
    }

}

export async function buildDotNetClassicViewWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClassicViewWidgetGenerated } = await import('./classicViewWidget.gb');
    return await buildDotNetClassicViewWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsClassicViewWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClassicViewWidgetGenerated } = await import('./classicViewWidget.gb');
    return await buildJsClassicViewWidgetGenerated(dotNetObject, layerId, viewId);
}
