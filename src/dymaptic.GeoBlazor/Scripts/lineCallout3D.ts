import { buildJsLineCallout3DGenerated } from './lineCallout3D.gb';
import { buildDotNetLineCallout3DGenerated } from './lineCallout3D.gb';

export function buildDotNetLineCallout3D(jsObject: any): any {
    return buildDotNetLineCallout3DGenerated(jsObject);
}

export function buildJsLineCallout3D(dotNetObject: any): any {
    return buildJsLineCallout3DGenerated(dotNetObject);
}
