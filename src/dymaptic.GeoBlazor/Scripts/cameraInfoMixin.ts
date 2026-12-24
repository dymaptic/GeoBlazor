import { buildDotNetCameraInfoMixinGenerated } from './cameraInfoMixin.gb';
import { buildJsCameraInfoMixinGenerated } from './cameraInfoMixin.gb';

export function buildDotNetCameraInfoMixin(jsObject: any): any {
    return buildDotNetCameraInfoMixinGenerated(jsObject);
}

export function buildJsCameraInfoMixin(dotNetObject: any): any {
    return buildJsCameraInfoMixinGenerated(dotNetObject);
}
