import { buildJsTimeSliderTriggerActionEventGenerated } from './timeSliderTriggerActionEvent.gb';
import { buildDotNetTimeSliderTriggerActionEventGenerated } from './timeSliderTriggerActionEvent.gb';
export function buildJsTimeSliderTriggerActionEvent(dotNetObject: any): any {
    return buildJsTimeSliderTriggerActionEventGenerated(dotNetObject);
}     

export function buildDotNetTimeSliderTriggerActionEvent(jsObject: any): any {
    return buildDotNetTimeSliderTriggerActionEventGenerated(jsObject);
}
