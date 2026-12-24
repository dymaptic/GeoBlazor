import { buildDotNetSearchLayerFieldGenerated } from './searchLayerField.gb';
import { buildJsSearchLayerFieldGenerated } from './searchLayerField.gb';

export function buildJsSearchLayerField(dotNetObject: any): any {
    return buildJsSearchLayerFieldGenerated(dotNetObject);
}     

export function buildDotNetSearchLayerField(jsObject: any): any {
    return buildDotNetSearchLayerFieldGenerated(jsObject);
}
