import { buildJsCIMSymbolAnimationTransparencyGenerated } from './cIMSymbolAnimationTransparency.gb';
import { buildDotNetCIMSymbolAnimationTransparencyGenerated } from './cIMSymbolAnimationTransparency.gb';

export function buildDotNetCIMSymbolAnimationTransparency(jsObject: any): any {
    return buildDotNetCIMSymbolAnimationTransparencyGenerated(jsObject);
}

export function buildJsCIMSymbolAnimationTransparency(dotNetObject: any): any {
    return buildJsCIMSymbolAnimationTransparencyGenerated(dotNetObject);
}
