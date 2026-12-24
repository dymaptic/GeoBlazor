import { buildDotNetViewPopupOpenOptionsGenerated } from './viewPopupOpenOptions.gb';
import { buildJsViewPopupOpenOptionsGenerated } from './viewPopupOpenOptions.gb';

export function buildDotNetViewPopupOpenOptions(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetViewPopupOpenOptionsGenerated(jsObject, layerId, viewId);
}

export function buildJsViewPopupOpenOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsViewPopupOpenOptionsGenerated(dotNetObject, layerId, viewId);
}
