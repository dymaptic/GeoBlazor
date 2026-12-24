import { buildDotNetSceneModificationsGenerated } from './sceneModifications.gb';
import { buildJsSceneModificationsGenerated } from './sceneModifications.gb';

export function buildDotNetSceneModifications(jsObject: any): any {
    return buildDotNetSceneModificationsGenerated(jsObject);
}

export function buildJsSceneModifications(dotNetObject: any): any {
    return buildJsSceneModificationsGenerated(dotNetObject);
}
