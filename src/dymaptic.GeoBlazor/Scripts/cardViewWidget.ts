// override generated code in this file
import CardViewWidgetGenerated from './cardViewWidget.gb';
import type CardView from '@arcgis/core/widgets/Legend/styles/card/CardView';

export default class CardViewWidgetWrapper extends CardViewWidgetGenerated {

    constructor(widget: CardView) {
        super(widget);
    }

}

export async function buildDotNetCardViewWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCardViewWidgetGenerated } = await import('./cardViewWidget.gb');
    return await buildDotNetCardViewWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsCardViewWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCardViewWidgetGenerated } = await import('./cardViewWidget.gb');
    return await buildJsCardViewWidgetGenerated(dotNetObject, layerId, viewId);
}
