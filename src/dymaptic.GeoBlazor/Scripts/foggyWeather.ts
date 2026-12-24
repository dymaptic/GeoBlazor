import { buildJsFoggyWeatherGenerated } from './foggyWeather.gb';
import { buildDotNetFoggyWeatherGenerated } from './foggyWeather.gb';

export function buildDotNetFoggyWeather(jsObject: any): any {
    return buildDotNetFoggyWeatherGenerated(jsObject);
}

export function buildJsFoggyWeather(dotNetObject: any): any {
    return buildJsFoggyWeatherGenerated(dotNetObject);
}
