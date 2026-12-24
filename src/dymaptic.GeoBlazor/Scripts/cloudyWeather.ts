import { buildJsCloudyWeatherGenerated } from './cloudyWeather.gb';
import { buildDotNetCloudyWeatherGenerated } from './cloudyWeather.gb';

export function buildDotNetCloudyWeather(jsObject: any): any {
    return buildDotNetCloudyWeatherGenerated(jsObject);
}

export function buildJsCloudyWeather(dotNetObject: any): any {
    return buildJsCloudyWeatherGenerated(dotNetObject);
}
