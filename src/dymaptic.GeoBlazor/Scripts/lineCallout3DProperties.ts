import { buildDotNetLineCallout3DPropertiesGenerated } from './lineCallout3DProperties.gb';
import { buildJsLineCallout3DPropertiesGenerated } from './lineCallout3DProperties.gb';

export function buildDotNetLineCallout3DProperties(jsObject: any): any {
    return buildDotNetLineCallout3DPropertiesGenerated(jsObject);
}

export function buildJsLineCallout3DProperties(dotNetObject: any): any {
    return buildJsLineCallout3DPropertiesGenerated(dotNetObject);
}
