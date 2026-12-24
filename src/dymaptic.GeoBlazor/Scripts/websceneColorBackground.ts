import { buildDotNetWebsceneColorBackgroundGenerated } from './websceneColorBackground.gb';
import { buildJsWebsceneColorBackgroundGenerated } from './websceneColorBackground.gb';

export function buildDotNetWebsceneColorBackground(jsObject: any): any {
    return buildDotNetWebsceneColorBackgroundGenerated(jsObject);
}

export function buildJsWebsceneColorBackground(dotNetObject: any): any {
    return buildJsWebsceneColorBackgroundGenerated(dotNetObject);
}
