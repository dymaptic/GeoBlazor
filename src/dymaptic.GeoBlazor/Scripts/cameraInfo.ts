import { buildDotNetCameraInfoGenerated } from './cameraInfo.gb';
import { buildJsCameraInfoGenerated } from './cameraInfo.gb';

export function buildDotNetCameraInfo(jsObject: any): any {
    return buildDotNetCameraInfoGenerated(jsObject);
}

export function buildJsCameraInfo(dotNetObject: any): any {
    return buildJsCameraInfoGenerated(dotNetObject);
}
