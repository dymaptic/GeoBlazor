import { buildJsCIMSymbolAnimationScaleGenerated } from './cIMSymbolAnimationScale.gb';
import { buildDotNetCIMSymbolAnimationScaleGenerated } from './cIMSymbolAnimationScale.gb';

export function buildDotNetCIMSymbolAnimationScale(jsObject: any): any {
    return buildDotNetCIMSymbolAnimationScaleGenerated(jsObject);
}

export function buildJsCIMSymbolAnimationScale(dotNetObject: any): any {
    return buildJsCIMSymbolAnimationScaleGenerated(dotNetObject);
}
