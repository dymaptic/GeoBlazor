import { buildDotNetSceneViewHitTestResultGroundGenerated } from './sceneViewHitTestResultGround.gb';
import { buildJsSceneViewHitTestResultGroundGenerated } from './sceneViewHitTestResultGround.gb';

export function buildDotNetSceneViewHitTestResultGround(jsObject: any): any {
    return buildDotNetSceneViewHitTestResultGroundGenerated(jsObject);
}

export function buildJsSceneViewHitTestResultGround(dotNetObject: any): any {
    return buildJsSceneViewHitTestResultGroundGenerated(dotNetObject);
}
