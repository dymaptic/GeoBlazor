import { buildJsVideoCameraInfoGenerated } from './videoCameraInfo.gb';
import { buildDotNetVideoCameraInfoGenerated } from './videoCameraInfo.gb';

export function buildDotNetVideoCameraInfo(jsObject: any): any {
    return buildDotNetVideoCameraInfoGenerated(jsObject);
}

export function buildJsVideoCameraInfo(dotNetObject: any): any {
    return buildJsVideoCameraInfoGenerated(dotNetObject);
}
