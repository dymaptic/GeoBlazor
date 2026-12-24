import { buildDotNetEdges3DPropertiesGenerated } from './edges3DProperties.gb';
import { buildJsEdges3DPropertiesGenerated } from './edges3DProperties.gb';

export function buildDotNetEdges3DProperties(jsObject: any): any {
    return buildDotNetEdges3DPropertiesGenerated(jsObject);
}

export function buildJsEdges3DProperties(dotNetObject: any): any {
    return buildJsEdges3DPropertiesGenerated(dotNetObject);
}
