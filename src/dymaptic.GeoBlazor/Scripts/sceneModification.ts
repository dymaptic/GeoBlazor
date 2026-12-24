import { buildDotNetSceneModificationGenerated } from './sceneModification.gb';
import { buildJsSceneModificationGenerated } from './sceneModification.gb';

export function buildDotNetSceneModification(jsObject: any): any {
    return buildDotNetSceneModificationGenerated(jsObject);
}

export function buildJsSceneModification(dotNetObject: any): any {
    return buildJsSceneModificationGenerated(dotNetObject);
}
