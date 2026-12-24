import { buildDotNetIWeatherUnionGenerated } from './iWeatherUnion.gb';
import { buildJsIWeatherUnionGenerated } from './iWeatherUnion.gb';

export function buildDotNetIWeatherUnion(jsObject: any): any {
    return buildDotNetIWeatherUnionGenerated(jsObject);
}

export function buildJsIWeatherUnion(dotNetObject: any): any {
    return buildJsIWeatherUnionGenerated(dotNetObject);
}
