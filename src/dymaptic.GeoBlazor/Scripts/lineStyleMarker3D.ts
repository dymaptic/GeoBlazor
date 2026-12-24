import { buildJsLineStyleMarker3DGenerated } from './lineStyleMarker3D.gb';
import { buildDotNetLineStyleMarker3DGenerated } from './lineStyleMarker3D.gb';

export function buildDotNetLineStyleMarker3D(jsObject: any): any {
    return buildDotNetLineStyleMarker3DGenerated(jsObject);
}

export function buildJsLineStyleMarker3D(dotNetObject: any): any {
    return buildJsLineStyleMarker3DGenerated(dotNetObject);
}
