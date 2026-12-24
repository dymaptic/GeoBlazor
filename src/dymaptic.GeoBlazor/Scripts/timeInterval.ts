import type TimeInterval from '@arcgis/core/time/TimeInterval';
import TimeIntervalGenerated from './timeInterval.gb';
export async function buildJsTimeInterval(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeIntervalGenerated } = await import('./timeInterval.gb');
    return await buildJsTimeIntervalGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetTimeInterval(jsObject: any): Promise<any> {
    return {
        unit: jsObject.unit,
        value: jsObject.value
    };
}

export default class TimeIntervalWrapper extends TimeIntervalGenerated {

    constructor(component: TimeInterval) {
        super(component);
    }

}
