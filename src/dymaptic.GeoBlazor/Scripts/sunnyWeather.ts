import { buildJsSunnyWeatherGenerated } from './sunnyWeather.gb';
import { buildDotNetSunnyWeatherGenerated } from './sunnyWeather.gb';

export function buildDotNetSunnyWeather(jsObject: any): any {
    return buildDotNetSunnyWeatherGenerated(jsObject);
}

export function buildJsSunnyWeather(dotNetObject: any): any {
    return buildJsSunnyWeatherGenerated(dotNetObject);
}
