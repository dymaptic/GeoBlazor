import { buildJsCIMSymbolAnimationSizeGenerated } from './cIMSymbolAnimationSize.gb';
import { buildDotNetCIMSymbolAnimationSizeGenerated } from './cIMSymbolAnimationSize.gb';

export function buildDotNetCIMSymbolAnimationSize(jsObject: any): any {
    return buildDotNetCIMSymbolAnimationSizeGenerated(jsObject);
}

export function buildJsCIMSymbolAnimationSize(dotNetObject: any): any {
    return buildJsCIMSymbolAnimationSizeGenerated(dotNetObject);
}
