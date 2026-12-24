import { buildDotNetVertexRemoveEventInfoGenerated } from './vertexRemoveEventInfo.gb';
import { buildJsVertexRemoveEventInfoGenerated } from './vertexRemoveEventInfo.gb';

export function buildDotNetVertexRemoveEventInfo(jsObject: any): any {
    return buildDotNetVertexRemoveEventInfoGenerated(jsObject);
}

export function buildJsVertexRemoveEventInfo(dotNetObject: any): any {
    return buildJsVertexRemoveEventInfoGenerated(dotNetObject);
}
