import { buildDotNetPopupPositionGenerated } from './popupPosition.gb';
import { buildJsPopupPositionGenerated } from './popupPosition.gb';

export function buildDotNetPopupPosition(jsObject: any): any {
    return buildDotNetPopupPositionGenerated(jsObject);
}

export function buildJsPopupPosition(dotNetObject: any): any {
    return buildJsPopupPositionGenerated(dotNetObject);
}
