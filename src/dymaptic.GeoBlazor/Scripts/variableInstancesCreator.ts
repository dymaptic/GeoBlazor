import { buildDotNetVariableInstancesCreatorGenerated } from './variableInstancesCreator.gb';
import { buildJsVariableInstancesCreatorGenerated } from './variableInstancesCreator.gb';

export function buildDotNetVariableInstancesCreator(jsObject: any): any {
    return buildDotNetVariableInstancesCreatorGenerated(jsObject);
}

export function buildJsVariableInstancesCreator(dotNetObject: any): any {
    return buildJsVariableInstancesCreatorGenerated(dotNetObject);
}
