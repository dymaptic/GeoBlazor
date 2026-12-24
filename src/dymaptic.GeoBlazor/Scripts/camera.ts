import { buildJsCameraGenerated } from './camera.gb';
import { buildDotNetCameraGenerated } from './camera.gb';

export function buildJsCamera(dotNetObject: any): any {
    return buildJsCameraGenerated(dotNetObject);
}     

export function buildDotNetCamera(jsObject: any): any {
    return buildDotNetCameraGenerated(jsObject);
}
