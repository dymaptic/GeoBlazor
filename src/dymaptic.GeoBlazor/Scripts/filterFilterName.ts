import { buildDotNetFilterFilterNameGenerated } from './filterFilterName.gb';
import { buildJsFilterFilterNameGenerated } from './filterFilterName.gb';

export function buildDotNetFilterFilterName(jsObject: any): any {
    return buildDotNetFilterFilterNameGenerated(jsObject);
}

export function buildJsFilterFilterName(dotNetObject: any): any {
    return buildJsFilterFilterNameGenerated(dotNetObject);
}
