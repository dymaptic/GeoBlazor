// override generated code in this file
import { hasValue } from './geoBlazor';
import CoordinateConversionWidgetGenerated from './coordinateConversionWidget.gb';
import type { ArcgisCoordinateConversion } from '@arcgis/map-components/dist/components/arcgis-coordinate-conversion';
import Collection from '@arcgis/core/core/Collection';

export default class CoordinateConversionWidgetWrapper extends CoordinateConversionWidgetGenerated {

    constructor(widget: ArcgisCoordinateConversion) {
        super(widget);
    }

    async getFormats(): Promise<any> {
        if (!hasValue(this.widget.formats)) {
            return null;
        }

        const { buildDotNetFormat } = await import('./format');
        return await Promise.all(
            this.widget.formats!.map(async i => await buildDotNetFormat(i)));
    }

    async setFormats(value: any): Promise<void> {
        if (!hasValue(value)) {
            this.widget.formats = new Collection();
        }
        const { buildJsFormat } = await import('./format');
        this.widget.formats =
            await Promise.all(value.map(async i => await buildJsFormat(i))) as any;
    }
}

export async function buildJsCoordinateConversionWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCoordinateConversionWidgetGenerated } = await import('./coordinateConversionWidget.gb');
    return await buildJsCoordinateConversionWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetCoordinateConversionWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCoordinateConversionWidgetGenerated } = await import('./coordinateConversionWidget.gb');
    return await buildDotNetCoordinateConversionWidgetGenerated(jsObject, layerId, viewId);
}
