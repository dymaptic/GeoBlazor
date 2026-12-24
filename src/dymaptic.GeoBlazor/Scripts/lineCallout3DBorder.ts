import { buildJsLineCallout3DBorderGenerated } from './lineCallout3DBorder.gb';
import { buildDotNetLineCallout3DBorderGenerated } from './lineCallout3DBorder.gb';

export function buildDotNetLineCallout3DBorder(jsObject: any): any {
    return buildDotNetLineCallout3DBorderGenerated(jsObject);
}

export function buildJsLineCallout3DBorder(dotNetObject: any): any {
    return buildJsLineCallout3DBorderGenerated(dotNetObject);
}
