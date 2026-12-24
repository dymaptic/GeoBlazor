import { buildJsMeshVertexGenerated } from './meshVertex.gb';
import { buildDotNetMeshVertexGenerated } from './meshVertex.gb';

export function buildDotNetMeshVertex(jsObject: any): any {
    return buildDotNetMeshVertexGenerated(jsObject);
}

export function buildJsMeshVertex(dotNetObject: any): any {
    return buildJsMeshVertexGenerated(dotNetObject);
}
