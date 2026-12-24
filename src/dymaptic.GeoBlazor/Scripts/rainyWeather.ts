import { buildJsRainyWeatherGenerated } from './rainyWeather.gb';
import { buildDotNetRainyWeatherGenerated } from './rainyWeather.gb';

export function buildDotNetRainyWeather(jsObject: any): any {
    return buildDotNetRainyWeatherGenerated(jsObject);
}

export function buildJsRainyWeather(dotNetObject: any): any {
    return buildJsRainyWeatherGenerated(dotNetObject);
}
