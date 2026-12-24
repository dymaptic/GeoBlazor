import { buildDotNetSnowyWeatherGenerated } from './snowyWeather.gb';
import { buildJsSnowyWeatherGenerated } from './snowyWeather.gb';

export function buildDotNetSnowyWeather(jsObject: any): any {
    return buildDotNetSnowyWeatherGenerated(jsObject);
}

export function buildJsSnowyWeather(dotNetObject: any): any {
    return buildJsSnowyWeatherGenerated(dotNetObject);
}
