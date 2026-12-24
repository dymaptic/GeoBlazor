import { buildDotNetPopupPositionStyleGenerated } from './popupPositionStyle.gb';
import { buildJsPopupPositionStyleGenerated } from './popupPositionStyle.gb';

export function buildDotNetPopupPositionStyle(jsObject: any): any {
    return buildDotNetPopupPositionStyleGenerated(jsObject);
}

export function buildJsPopupPositionStyle(dotNetObject: any): any {
    return buildJsPopupPositionStyleGenerated(dotNetObject);
}
