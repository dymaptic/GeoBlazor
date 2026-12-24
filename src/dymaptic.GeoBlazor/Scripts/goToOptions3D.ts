import { buildJsGoToOptions3DGenerated } from './goToOptions3D.gb';
import { buildDotNetGoToOptions3DGenerated } from './goToOptions3D.gb';

export function buildDotNetGoToOptions3D(jsObject: any): any {
    return buildDotNetGoToOptions3DGenerated(jsObject);
}

export function buildJsGoToOptions3D(dotNetObject: any): any {
    return buildJsGoToOptions3DGenerated(dotNetObject);
}
