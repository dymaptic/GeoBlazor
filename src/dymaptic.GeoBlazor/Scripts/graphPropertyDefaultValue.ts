import { buildDotNetGraphPropertyDefaultValueGenerated } from './graphPropertyDefaultValue.gb';
import { buildJsGraphPropertyDefaultValueGenerated } from './graphPropertyDefaultValue.gb';

export function buildDotNetGraphPropertyDefaultValue(jsObject: any): any {
    return buildDotNetGraphPropertyDefaultValueGenerated(jsObject);
}

export function buildJsGraphPropertyDefaultValue(dotNetObject: any): any {
    return buildJsGraphPropertyDefaultValueGenerated(dotNetObject);
}
