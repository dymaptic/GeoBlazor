import TimeSliderWidgetGenerated from './timeSliderWidget.gb';
import * as Core from './geoBlazor';
import type MapView from '@arcgis/core/views/MapView';
import type WebMap from '@arcgis/core/WebMap';
import {hasValue} from './geoBlazor';
import * as timeUtils from '@arcgis/core/support/timeUtils.js';
import type { ArcgisTimeSlider } from '@arcgis/map-components/dist/components/arcgis-time-slider';

export default class TimeSliderWidgetWrapper extends TimeSliderWidgetGenerated {

    constructor(widget: ArcgisTimeSlider) {
        super(widget);
    }
    
    async setLabelFormatFunction(labelFormatFunc: any) {
        const labelFormat: Function | null = new Function(labelFormatFunc);

        // ReSharper disable TS2322
        // @ts-ignore
        this.widget.labelFormatFunction = labelFormat;
        // ReSharper restore TS2322
    }

    async setPropertiesFromWebMap(properties: any) {
        
        if (!hasValue(properties)) {
            // if GeoBlazor did not send properties, look them up directly from the web map
            const view = Core.arcGisObjectRefs[this.viewId!] as MapView;
            const webMap = view.map as WebMap;
            properties = await timeUtils.getTimeSliderSettingsFromWebDocument(webMap);
            this.widget.fullTimeExtent = properties.fullTimeExtent;
            this.widget.loop = properties.loop;
            this.widget.playRate = properties.playRate;
            this.widget.mode = properties.mode;
            this.widget.stops = properties.stops;
            this.widget.timeExtent = properties.timeExtent;
            return;
        }
        
        if (hasValue(properties.fullTimeExtent)) {
            const { buildJsTimeExtent } = await import('./timeExtent');
            this.widget.fullTimeExtent = await buildJsTimeExtent(properties.fullTimeExtent);
        }
        if (hasValue(properties.loop)) {
            this.widget.loop = properties.loop;
        }
        if (hasValue(properties.playRate)) {
            this.widget.playRate = properties.playRate;
        }
        if (hasValue(properties.mode)) {
            this.widget.mode = properties.mode;
        }
        if (hasValue(properties.stops)) {
            const { buildJsTimeSliderStops } = await import('./timeSliderStops');
            this.widget.stops = await buildJsTimeSliderStops(properties.stops, this.layerId, this.viewId);
        }
        if (hasValue(properties.timeExtent)) {
            const { buildJsTimeExtent } = await import('./timeExtent');
            this.widget.timeExtent = await buildJsTimeExtent(properties.timeExtent);
        }
    }

    async getPropertiesFromWebMap(signal: any): Promise<any> {
        const view = Core.arcGisObjectRefs[this.viewId!] as MapView;
        const webMap = view.map as WebMap;
        const properties = await timeUtils.getTimeSliderSettingsFromWebDocument(webMap, signal);
        if (properties == null) {
            return null;
        }
        
        const result : any = {};
        if (hasValue(properties.fullTimeExtent)) {
            const { buildDotNetTimeExtent } = await import('./timeExtent');
            result.fullTimeExtent = await buildDotNetTimeExtent(properties.fullTimeExtent);
        }
        if (hasValue(properties.loop)) {
            result.loop = properties.loop;
        }
        if (hasValue(properties.playRate)) {
            result.playRate = properties.playRate;
        }
        if (hasValue(properties.mode)) {
            result.mode = properties.mode;
        }
        if (hasValue(properties.stops)) {
            const { buildDotNetTimeSliderStops } = await import('./timeSliderStops');
            result.stops = await buildDotNetTimeSliderStops(properties.stops);
        }
        if (hasValue(properties.timeExtent)) {
            const { buildDotNetTimeExtent } = await import('./timeExtent');
            result.timeExtent = await buildDotNetTimeExtent(properties.timeExtent);
        }
        
        return result;
    }
    
    async setStops(stops: any) : Promise<any> {
        const { buildJsTimeSliderStops } = await import('./timeSliderStops');
        this.widget.stops = await buildJsTimeSliderStops(stops, this.layerId, this.viewId);
    }
}
export async function buildJsTimeSliderWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeSliderWidgetGenerated } = await import('./timeSliderWidget.gb');
    const jsWidget = await buildJsTimeSliderWidgetGenerated(dotNetObject, layerId, viewId);
    if (hasValue(dotNetObject.stops)) {
        const { buildJsTimeSliderStops } = await import('./timeSliderStops');
        jsWidget.stops = await buildJsTimeSliderStops(dotNetObject.stops, layerId, viewId);
    }
    return jsWidget;
}
export async function buildDotNetTimeSliderWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTimeSliderWidgetGenerated } = await import('./timeSliderWidget.gb');
    const dotNetWidget = await buildDotNetTimeSliderWidgetGenerated(jsObject, layerId, viewId);
    if (hasValue(jsObject.stops)) {
        const { buildDotNetTimeSliderStops } = await import('./timeSliderStops');
        dotNetWidget.stops = await buildDotNetTimeSliderStops(jsObject.stops);
    }
    return dotNetWidget;
}
