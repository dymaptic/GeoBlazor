import { buildDotNetLabelItemGenerated } from './labelItem.gb';
import { buildJsLabelItemGenerated } from './labelItem.gb';

export function buildJsLabelItem(dotNetObject: any): any {
    return buildJsLabelItemGenerated(dotNetObject);
}

export function buildDotNetLabelItem(jsObject: any): any {
    return buildDotNetLabelItemGenerated(jsObject);
}
