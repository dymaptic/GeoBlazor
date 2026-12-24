import { buildDotNetSearchLayerGenerated } from './searchLayer.gb';
import { buildJsSearchLayerGenerated } from './searchLayer.gb';

export function buildJsSearchLayer(dotNetObject: any): any {
    return buildJsSearchLayerGenerated(dotNetObject);
}     

export function buildDotNetSearchLayer(jsObject: any): any {
    return buildDotNetSearchLayerGenerated(jsObject);
}
