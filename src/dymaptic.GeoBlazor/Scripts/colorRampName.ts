import { buildJsColorRampNameGenerated } from './colorRampName.gb';
import { buildDotNetColorRampNameGenerated } from './colorRampName.gb';

export function buildDotNetColorRampName(jsObject: any): any {
    return buildDotNetColorRampNameGenerated(jsObject);
}

export function buildJsColorRampName(dotNetObject: any): any {
    return buildJsColorRampNameGenerated(dotNetObject);
}
