import { buildDotNetRendererLegendOptionsGenerated } from './rendererLegendOptions.gb';
import { buildJsRendererLegendOptionsGenerated } from './rendererLegendOptions.gb';

export function buildDotNetRendererLegendOptions(jsObject: any): any {
    return buildDotNetRendererLegendOptionsGenerated(jsObject);
}

export function buildJsRendererLegendOptions(dotNetObject: any): any {
    return buildJsRendererLegendOptionsGenerated(dotNetObject);
}
