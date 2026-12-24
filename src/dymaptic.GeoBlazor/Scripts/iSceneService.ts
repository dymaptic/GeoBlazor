import { buildDotNetISceneServiceGenerated } from './iSceneService.gb';
import { buildJsISceneServiceGenerated } from './iSceneService.gb';

export function buildDotNetISceneService(jsObject: any): any {
    return buildDotNetISceneServiceGenerated(jsObject);
}

export function buildJsISceneService(dotNetObject: any): any {
    return buildJsISceneServiceGenerated(dotNetObject);
}
