import { buildJsSceneFilterGenerated } from './sceneFilter.gb';
import { buildDotNetSceneFilterGenerated } from './sceneFilter.gb';

export function buildJsSceneFilter(dotNetObject: any): any {
    return buildJsSceneFilterGenerated(dotNetObject);
}     

export function buildDotNetSceneFilter(jsObject: any): any {
    return buildDotNetSceneFilterGenerated(jsObject);
}
