import { buildDotNetEffectScaleStopGenerated } from './effectScaleStop.gb';
import { buildJsEffectScaleStopGenerated } from './effectScaleStop.gb';

export function buildDotNetEffectScaleStop(jsObject: any): any {
    return buildDotNetEffectScaleStopGenerated(jsObject);
}

export function buildJsEffectScaleStop(dotNetObject: any): any {
    return buildJsEffectScaleStopGenerated(dotNetObject);
}
