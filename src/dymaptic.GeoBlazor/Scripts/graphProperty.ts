import { buildDotNetGraphPropertyGenerated } from './graphProperty.gb';
import { buildJsGraphPropertyGenerated } from './graphProperty.gb';

export function buildDotNetGraphProperty(jsObject: any): any {
    return buildDotNetGraphPropertyGenerated(jsObject);
}

export function buildJsGraphProperty(dotNetObject: any): any {
    return buildJsGraphPropertyGenerated(dotNetObject);
}
