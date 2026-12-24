import { buildJsVideoElementVideoGenerated } from './videoElementVideo.gb';
import { buildDotNetVideoElementVideoGenerated } from './videoElementVideo.gb';

export function buildDotNetVideoElementVideo(jsObject: any): any {
    return buildDotNetVideoElementVideoGenerated(jsObject);
}

export function buildJsVideoElementVideo(dotNetObject: any): any {
    return buildJsVideoElementVideoGenerated(dotNetObject);
}
