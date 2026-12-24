import { buildJsCIMShapeVerticesGenerated } from './cIMShapeVertices.gb';
import { buildDotNetCIMShapeVerticesGenerated } from './cIMShapeVertices.gb';

export function buildDotNetCIMShapeVertices(jsObject: any): any {
    return buildDotNetCIMShapeVerticesGenerated(jsObject);
}

export function buildJsCIMShapeVertices(dotNetObject: any): any {
    return buildJsCIMShapeVerticesGenerated(dotNetObject);
}
