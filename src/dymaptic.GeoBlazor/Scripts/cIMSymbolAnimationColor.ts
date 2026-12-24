import { buildJsCIMSymbolAnimationColorGenerated } from './cIMSymbolAnimationColor.gb';
import { buildDotNetCIMSymbolAnimationColorGenerated } from './cIMSymbolAnimationColor.gb';

export function buildDotNetCIMSymbolAnimationColor(jsObject: any): any {
    return buildDotNetCIMSymbolAnimationColorGenerated(jsObject);
}

export function buildJsCIMSymbolAnimationColor(dotNetObject: any): any {
    return buildJsCIMSymbolAnimationColorGenerated(dotNetObject);
}
