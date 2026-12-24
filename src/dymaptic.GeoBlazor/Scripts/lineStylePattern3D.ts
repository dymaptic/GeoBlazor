import { buildDotNetLineStylePattern3DGenerated } from './lineStylePattern3D.gb';
import { buildJsLineStylePattern3DGenerated } from './lineStylePattern3D.gb';

export function buildDotNetLineStylePattern3D(jsObject: any): any {
    return buildDotNetLineStylePattern3DGenerated(jsObject);
}

export function buildJsLineStylePattern3D(dotNetObject: any): any {
    return buildJsLineStylePattern3DGenerated(dotNetObject);
}
