import { buildDotNetCameraInfoPropertiesGenerated } from './cameraInfoProperties.gb';
import { buildJsCameraInfoPropertiesGenerated } from './cameraInfoProperties.gb';

export function buildDotNetCameraInfoProperties(jsObject: any): any {
    return buildDotNetCameraInfoPropertiesGenerated(jsObject);
}

export function buildJsCameraInfoProperties(dotNetObject: any): any {
    return buildJsCameraInfoPropertiesGenerated(dotNetObject);
}
