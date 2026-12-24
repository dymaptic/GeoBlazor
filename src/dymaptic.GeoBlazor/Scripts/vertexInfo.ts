import { buildDotNetVertexInfoGenerated } from './vertexInfo.gb';
import { buildJsVertexInfoGenerated } from './vertexInfo.gb';

export function buildDotNetVertexInfo(jsObject: any): any {
    return buildDotNetVertexInfoGenerated(jsObject);
}

export function buildJsVertexInfo(dotNetObject: any): any {
    return buildJsVertexInfoGenerated(dotNetObject);
}
