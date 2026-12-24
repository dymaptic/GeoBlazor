import { buildJsSketchEdges3DGenerated } from './sketchEdges3D.gb';
import { buildDotNetSketchEdges3DGenerated } from './sketchEdges3D.gb';
export function buildJsSketchEdges3D(dotNetObject: any): any {
    return buildJsSketchEdges3DGenerated(dotNetObject);
}     

export function buildDotNetSketchEdges3D(jsObject: any): any {
    return buildDotNetSketchEdges3DGenerated(jsObject);
}
