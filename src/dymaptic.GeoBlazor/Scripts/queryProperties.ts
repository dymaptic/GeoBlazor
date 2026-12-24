import { buildDotNetQueryPropertiesGenerated } from './queryProperties.gb';
import { buildJsQueryPropertiesGenerated } from './queryProperties.gb';

export function buildDotNetQueryProperties(jsObject: any): any {
    return buildDotNetQueryPropertiesGenerated(jsObject);
}

export function buildJsQueryProperties(dotNetObject: any): any {
    return buildJsQueryPropertiesGenerated(dotNetObject);
}
