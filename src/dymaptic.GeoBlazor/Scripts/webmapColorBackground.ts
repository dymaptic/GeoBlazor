import { buildDotNetWebmapColorBackgroundGenerated } from './webmapColorBackground.gb';
import { buildJsWebmapColorBackgroundGenerated } from './webmapColorBackground.gb';

export function buildDotNetWebmapColorBackground(jsObject: any): any {
    return buildDotNetWebmapColorBackgroundGenerated(jsObject);
}

export function buildJsWebmapColorBackground(dotNetObject: any): any {
    return buildJsWebmapColorBackgroundGenerated(dotNetObject);
}
