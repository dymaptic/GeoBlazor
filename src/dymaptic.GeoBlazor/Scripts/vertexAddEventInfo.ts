import { buildDotNetVertexAddEventInfoGenerated } from './vertexAddEventInfo.gb';
import { buildJsVertexAddEventInfoGenerated } from './vertexAddEventInfo.gb';

export function buildDotNetVertexAddEventInfo(jsObject: any): any {
    return buildDotNetVertexAddEventInfoGenerated(jsObject);
}

export function buildJsVertexAddEventInfo(dotNetObject: any): any {
    return buildJsVertexAddEventInfoGenerated(dotNetObject);
}
