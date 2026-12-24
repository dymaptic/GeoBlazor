import { buildJsElevationProfileLineSceneGenerated } from './elevationProfileLineScene.gb';
import { buildDotNetElevationProfileLineSceneGenerated } from './elevationProfileLineScene.gb';
export function buildDotNetElevationProfileLineScene(jsObject: any): any {
    return buildDotNetElevationProfileLineSceneGenerated(jsObject);
}

export function buildJsElevationProfileLineScene(dotNetObject: any): any {
    return buildJsElevationProfileLineSceneGenerated(dotNetObject);
}
