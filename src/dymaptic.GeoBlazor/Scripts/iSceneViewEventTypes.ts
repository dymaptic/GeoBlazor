import { buildJsISceneViewEventTypesGenerated } from './iSceneViewEventTypes.gb';
import { buildDotNetISceneViewEventTypesGenerated } from './iSceneViewEventTypes.gb';

export function buildDotNetISceneViewEventTypes(jsObject: any): any {
    return buildDotNetISceneViewEventTypesGenerated(jsObject);
}

export function buildJsISceneViewEventTypes(dotNetObject: any): any {
    return buildJsISceneViewEventTypesGenerated(dotNetObject);
}
