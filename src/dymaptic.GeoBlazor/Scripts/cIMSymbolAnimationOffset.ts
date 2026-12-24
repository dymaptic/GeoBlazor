import { buildJsCIMSymbolAnimationOffsetGenerated } from './cIMSymbolAnimationOffset.gb';
import { buildDotNetCIMSymbolAnimationOffsetGenerated } from './cIMSymbolAnimationOffset.gb';

export function buildDotNetCIMSymbolAnimationOffset(jsObject: any): any {
    return buildDotNetCIMSymbolAnimationOffsetGenerated(jsObject);
}

export function buildJsCIMSymbolAnimationOffset(dotNetObject: any): any {
    return buildJsCIMSymbolAnimationOffsetGenerated(dotNetObject);
}
