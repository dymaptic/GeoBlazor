// override generated code in this file
import TimeSliderViewModelGenerated from './timeSliderViewModel.gb';
import type TimeSliderViewModel from '@arcgis/core/widgets/TimeSlider/TimeSliderViewModel';

export default class TimeSliderViewModelWrapper extends TimeSliderViewModelGenerated {

    constructor(component: TimeSliderViewModel) {
        super(component);
    }

}

export async function buildJsTimeSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsTimeSliderViewModelGenerated} = await import('./timeSliderViewModel.gb');
    return await buildJsTimeSliderViewModelGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetTimeSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetTimeSliderViewModelGenerated} = await import('./timeSliderViewModel.gb');
    return await buildDotNetTimeSliderViewModelGenerated(jsObject, layerId, viewId);
}
