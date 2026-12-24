import { buildJsSolidEdges3DGenerated } from './solidEdges3D.gb';
import { buildDotNetSolidEdges3DGenerated } from './solidEdges3D.gb';
export function buildJsSolidEdges3D(dotNetObject: any): any {
    return buildJsSolidEdges3DGenerated(dotNetObject);
}     

export function buildDotNetSolidEdges3D(jsObject: any): any {
    return buildDotNetSolidEdges3DGenerated(jsObject);
}
