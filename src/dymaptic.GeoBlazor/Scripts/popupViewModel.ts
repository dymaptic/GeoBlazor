import PopupViewModelGenerated from './popupViewModel.gb';
import type PopupViewModel from '@arcgis/core/widgets/Popup/PopupViewModel';
import {hasValue} from './geoBlazor';
import {buildJsWidget} from './widget';
import type Widget from '@arcgis/core/widgets/Widget';

export async function buildJsPopupViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsPopupViewModelGenerated} = await import('./popupViewModel.gb');
    const jsViewModel = await buildJsPopupViewModelGenerated(dotNetObject, layerId, viewId);
    if (hasValue(dotNetObject.content)) {
        const { buildJsFeaturesContent } = await import('./featuresContent');
        jsViewModel.content = await buildJsFeaturesContent(dotNetObject.content, layerId, viewId);
    }

    if (hasValue(dotNetObject.widgetContent)) {
        const widgetContent =
            await buildJsWidget(dotNetObject.widgetContent, dotNetObject.widgetContent.layerId, viewId);
        if (hasValue(widgetContent)) {
            jsViewModel.content = widgetContent as Widget;
        }
    }

    if (hasValue(dotNetObject.htmlContent)) {
        jsViewModel.content = dotNetObject.htmlContent;
    }

    if (hasValue(dotNetObject.stringContent)) {
        jsViewModel.content = dotNetObject.stringContent;
    }

    return jsViewModel;
}

export async function buildDotNetPopupViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPopupViewModelGenerated } = await import('./popupViewModel.gb');
    return await buildDotNetPopupViewModelGenerated(jsObject, layerId, viewId);
}

export default class PopupViewModelWrapper extends PopupViewModelGenerated {

    constructor(component: PopupViewModel) {
        super(component);
    }
    
}
