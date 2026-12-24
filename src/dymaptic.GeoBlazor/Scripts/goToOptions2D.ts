import { buildJsGoToOptions2DGenerated } from './goToOptions2D.gb';
import { buildDotNetGoToOptions2DGenerated } from './goToOptions2D.gb';

export function buildDotNetGoToOptions2D(jsObject: any): any {
    return buildDotNetGoToOptions2DGenerated(jsObject);
}

export function buildJsGoToOptions2D(dotNetObject: any): any {
    return buildJsGoToOptions2DGenerated(dotNetObject);
}
