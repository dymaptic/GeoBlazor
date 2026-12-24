import { buildDotNetCameraLayoutGenerated } from './cameraLayout.gb';
import { buildJsCameraLayoutGenerated } from './cameraLayout.gb';

export function buildJsCameraLayout(dotNetObject: any): any {
    return buildJsCameraLayoutGenerated(dotNetObject);
}     

export function buildDotNetCameraLayout(jsObject: any): any {
    return buildDotNetCameraLayoutGenerated(jsObject);
}
