// override generated code in this file
import WeatherWidgetGenerated from './weatherWidget.gb';
import type { ArcgisWeather } from '@arcgis/map-components/dist/components/arcgis-weather';

export default class WeatherWidgetWrapper extends WeatherWidgetGenerated {

    constructor(widget: ArcgisWeather) {
        super(widget);
    }
    
}

export async function buildJsWeatherWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWeatherWidgetGenerated } = await import('./weatherWidget.gb');
    return await buildJsWeatherWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetWeatherWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWeatherWidgetGenerated } = await import('./weatherWidget.gb');
    return await buildDotNetWeatherWidgetGenerated(jsObject, layerId, viewId);
}
