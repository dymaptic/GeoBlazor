import { buildDotNetPopupOpenOptionsGenerated } from './popupOpenOptions.gb';
import { buildJsPopupOpenOptionsGenerated } from './popupOpenOptions.gb';

export function buildJsPopupOpenOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsPopupOpenOptionsGenerated(dotNetObject, layerId, viewId);
}

export function buildDotNetPopupOpenOptions(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetPopupOpenOptionsGenerated(jsObject, layerId, viewId);
}
