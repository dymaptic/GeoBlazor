import TimeExtentGenerated from './timeExtent.gb';
// override generated code in this file
import TimeExtent from '@arcgis/core/time/TimeExtent';
import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';
export default class TimeExtentWrapper extends TimeExtentGenerated {
    public component: TimeExtent;
    public geoBlazorId: string | null = null;
    public viewId: string | null = null;
    public layerId: string | null = null;

    constructor(component: TimeExtent) {
        super(component);
        this.component = component;
    }

    // region methods
    async updateComponent(dotNetObject: any): Promise<void> {

        if (hasValue(dotNetObject.end)) {
            this.component.end = dotNetObject.end;
        }
        if (hasValue(dotNetObject.start)) {
            this.component.start = dotNetObject.start;
        }
    }

    async intersection(timeExtent: any): Promise<any> {
        const jsTimeExtent = await buildJsTimeExtent(timeExtent) as any;
        // @ts-ignore This method does exist
        const result = this.component.intersection(jsTimeExtent);
        return buildDotNetTimeExtent(result);
    }

    async union(timeExtent: any): Promise<any> {
        const jsTimeExtent = await buildJsTimeExtent(timeExtent) as any;
        // @ts-ignore This method does exist
        const result = this.component.union(jsTimeExtent);
        return buildDotNetTimeExtent(result);
    }

    // region properties
}

export async function buildJsTimeExtent(dotNetObject: any): Promise<any> {
    const properties: any = {};

    if (hasValue(dotNetObject.end)) {
        properties.end = dotNetObject.end;
    }
    if (hasValue(dotNetObject.start)) {
        properties.start = dotNetObject.start;
    }
    
    const jsTimeExtent = new TimeExtent(properties);

    const timeExtentWrapper = new TimeExtentWrapper(jsTimeExtent);
    timeExtentWrapper.geoBlazorId = dotNetObject.geoBlazorId;
    
    jsObjectRefs[dotNetObject.id] = timeExtentWrapper;
    arcGisObjectRefs[dotNetObject.id] = jsTimeExtent;
    
    return jsTimeExtent;
}

export function buildDotNetTimeExtent(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetTimeExtent: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    if (hasValue(jsObject.end)) {
        dotNetTimeExtent.end = jsObject.end.toISOString();
    }
    if (hasValue(jsObject.start)) {
        dotNetTimeExtent.start = jsObject.start.toISOString();
    }

    return dotNetTimeExtent;
}
