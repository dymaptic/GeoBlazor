import { buildJsStylePattern3DGenerated } from './stylePattern3D.gb';
import { buildDotNetStylePattern3DGenerated } from './stylePattern3D.gb';

export function buildDotNetStylePattern3D(jsObject: any): any {
    return buildDotNetStylePattern3DGenerated(jsObject);
}

export function buildJsStylePattern3D(dotNetObject: any): any {
    return buildJsStylePattern3DGenerated(dotNetObject);
}
