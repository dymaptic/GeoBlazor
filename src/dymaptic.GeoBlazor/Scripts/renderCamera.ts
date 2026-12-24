import { buildJsRenderCameraGenerated } from './renderCamera.gb';
import { buildDotNetRenderCameraGenerated } from './renderCamera.gb';

export function buildDotNetRenderCamera(jsObject: any): any {
    return buildDotNetRenderCameraGenerated(jsObject);
}

export function buildJsRenderCamera(dotNetObject: any): any {
    return buildJsRenderCameraGenerated(dotNetObject);
}
