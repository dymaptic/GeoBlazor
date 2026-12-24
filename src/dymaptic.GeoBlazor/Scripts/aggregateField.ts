import { buildJsAggregateFieldGenerated } from './aggregateField.gb';
import { buildDotNetAggregateFieldGenerated } from './aggregateField.gb';
export function buildJsAggregateField(dotNetObject: any): any {
    return buildJsAggregateFieldGenerated(dotNetObject);
}     

export function buildDotNetAggregateField(jsObject: any): any {
    return buildDotNetAggregateFieldGenerated(jsObject);
}
