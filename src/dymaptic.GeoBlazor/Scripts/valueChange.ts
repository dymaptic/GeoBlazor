import { buildDotNetValueChangeGenerated } from './valueChange.gb';
import { buildJsValueChangeGenerated } from './valueChange.gb';

export function buildDotNetValueChange(jsObject: any): any {
    return buildDotNetValueChangeGenerated(jsObject);
}

export function buildJsValueChange(dotNetObject: any): any {
    return buildJsValueChangeGenerated(dotNetObject);
}
