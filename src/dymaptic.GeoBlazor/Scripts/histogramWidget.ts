// override generated code in this file
// The widget renders <arcgis-histogram> from @arcgis/common-components. The generator only emits
// @arcgis/map-components imports, so the element is registered here rather than in geoBlazorPro.ts.
import '@arcgis/common-components/components/arcgis-histogram';
import type { ArcgisHistogram } from '@arcgis/common-components/components/arcgis-histogram';
import BaseComponent from './baseComponent';
import { buildDotNetHistogramWidgetGenerated } from './histogramWidget.gb';
import { buildJsBin } from './bin';
import { buildJsHistogramDataLine } from './histogramDataLine';
import { arcGisObjectRefs, buildJsStreamReference, hasValue, jsObjectRefs } from './geoBlazor';

function applyHistogramProperties(widget: ArcgisHistogram, dotNetObject: any): void {
    if (hasValue(dotNetObject.average)) {
        widget.average = dotNetObject.average;
    }

    // Gate on presence alone, not on length: an update that empties the list has to clear the bars that are
    // already on the element, and `length > 0` would leave them there.
    if (hasValue(dotNetObject.bins)) {
        widget.bins = dotNetObject.bins.map((bin: any) => buildJsBin(bin));
    }

    if (hasValue(dotNetObject.colorBlendingEnabled)) {
        widget.colorBlendingEnabled = dotNetObject.colorBlendingEnabled;
    }

    if (hasValue(dotNetObject.dataLines)) {
        widget.dataLines = dotNetObject.dataLines.map((line: any) => buildJsHistogramDataLine(line));
    }

    if (hasValue(dotNetObject.icon)) {
        widget.icon = dotNetObject.icon;
    }

    if (hasValue(dotNetObject.label)) {
        widget.label = dotNetObject.label;
    }

    if (hasValue(dotNetObject.layout)) {
        widget.layout = dotNetObject.layout;
    }

    if (hasValue(dotNetObject.max)) {
        widget.max = dotNetObject.max;
    }

    if (hasValue(dotNetObject.min)) {
        widget.min = dotNetObject.min;
    }

    if (hasValue(dotNetObject.standardDeviation)) {
        widget.standardDeviation = dotNetObject.standardDeviation;
    }
}

export class HistogramWidgetWrapper extends BaseComponent {
    public widget: ArcgisHistogram;

    constructor(widget: ArcgisHistogram) {
        super(widget);
        this.widget = widget;
    }

    async updateComponent(dotNetObject: any): Promise<void> {
        applyHistogramProperties(this.widget, dotNetObject);
    }
}

export async function buildJsHistogramWidget(
    dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    let jsHistogram = document.getElementById(`widget-component-${dotNetObject.id}`) as ArcgisHistogram | null;

    if (!hasValue(jsHistogram)) {
        jsHistogram = document.createElement('arcgis-histogram') as ArcgisHistogram;
    }

    applyHistogramProperties(jsHistogram, dotNetObject);

    const wrapper = new HistogramWidgetWrapper(jsHistogram);
    wrapper.geoBlazorId = dotNetObject.id;
    jsObjectRefs[dotNetObject.id] = wrapper;
    arcGisObjectRefs[dotNetObject.id] = jsHistogram;

    // serialize data and send back to .NET to populate properties
    // we call requestAnimationFrame to pull this out of the synchronous render flow
    requestAnimationFrame(async () => {
        try {
            const jsObjectRef = DotNet.createJSObjectReference(wrapper);
            const dnInstantiatedObject = await buildDotNetHistogramWidget(jsHistogram);
            const dnStream = buildJsStreamReference(dnInstantiatedObject);
            await dotNetObject.dotNetComponentReference?.invokeMethodAsync('OnJsComponentCreated',
                jsObjectRef, dnStream);
        } catch (e) {
            console.error('Error invoking OnJsComponentCreated for HistogramWidget', e);
        }
    });

    return jsHistogram;
}

export async function buildDotNetHistogramWidget(jsObject: any): Promise<any> {
    const dotNetHistogramWidget = await buildDotNetHistogramWidgetGenerated(jsObject);

    // the generated reader copies `id` into widgetId, which for an element is the DOM id GeoBlazor rendered
    if (hasValue(dotNetHistogramWidget)) {
        delete dotNetHistogramWidget.widgetId;
    }

    return dotNetHistogramWidget;
}
