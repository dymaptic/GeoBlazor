import { buildDotNetSceneLayerPropertiesGenerated } from './sceneLayerProperties.gb';
import { buildJsSceneLayerPropertiesGenerated } from './sceneLayerProperties.gb';

export function buildDotNetSceneLayerProperties(jsObject: any): any {
    return buildDotNetSceneLayerPropertiesGenerated(jsObject);
}

export function buildJsSceneLayerProperties(dotNetObject: any): any {
    return buildJsSceneLayerPropertiesGenerated(dotNetObject);
}
