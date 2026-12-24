import { buildDotNetRendererLegendTitleOptionGenerated } from './rendererLegendTitleOption.gb';
import { buildJsRendererLegendTitleOptionGenerated } from './rendererLegendTitleOption.gb';

export function buildDotNetRendererLegendTitleOption(jsObject: any): any {
    return buildDotNetRendererLegendTitleOptionGenerated(jsObject);
}

export function buildJsRendererLegendTitleOption(dotNetObject: any): any {
    return buildJsRendererLegendTitleOptionGenerated(dotNetObject);
}
