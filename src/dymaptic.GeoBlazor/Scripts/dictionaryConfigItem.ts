import { buildDotNetDictionaryConfigItemGenerated } from './dictionaryConfigItem.gb';
import { buildJsDictionaryConfigItemGenerated } from './dictionaryConfigItem.gb';

export function buildDotNetDictionaryConfigItem(jsObject: any): any {
    return buildDotNetDictionaryConfigItemGenerated(jsObject);
}

export function buildJsDictionaryConfigItem(dotNetObject: any): any {
    return buildJsDictionaryConfigItemGenerated(dotNetObject);
}
