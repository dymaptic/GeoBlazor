import { buildDotNetImageVolumeParametersGenerated } from './imageVolumeParameters.gb';
import { buildJsImageVolumeParametersGenerated } from './imageVolumeParameters.gb';
export function buildDotNetImageVolumeParameters(jsObject: any): any {
    return buildDotNetImageVolumeParametersGenerated(jsObject);
}

export function buildJsImageVolumeParameters(dotNetObject: any): any {
    return buildJsImageVolumeParametersGenerated(dotNetObject);
}
