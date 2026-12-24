import { buildDotNetFieldInfosConfigGenerated } from './fieldInfosConfig.gb';
import { buildJsFieldInfosConfigGenerated } from './fieldInfosConfig.gb';

export function buildDotNetFieldInfosConfig(jsObject: any): any {
    return buildDotNetFieldInfosConfigGenerated(jsObject);
}

export function buildJsFieldInfosConfig(dotNetObject: any): any {
    return buildJsFieldInfosConfigGenerated(dotNetObject);
}
