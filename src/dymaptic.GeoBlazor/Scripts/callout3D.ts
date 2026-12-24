import { buildJsCallout3DGenerated } from './callout3D.gb';
import { buildDotNetCallout3DGenerated } from './callout3D.gb';

export function buildDotNetCallout3D(jsObject: any): any {
    return buildDotNetCallout3DGenerated(jsObject);
}

export function buildJsCallout3D(dotNetObject: any): any {
    return buildJsCallout3DGenerated(dotNetObject);
}
