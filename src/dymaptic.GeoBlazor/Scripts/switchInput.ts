import { buildDotNetSwitchInputGenerated } from './switchInput.gb';
import { buildJsSwitchInputGenerated } from './switchInput.gb';

export function buildJsSwitchInput(dotNetObject: any): any {
    return buildJsSwitchInputGenerated(dotNetObject);
}

export function buildDotNetSwitchInput(jsObject: any): any {
    return buildDotNetSwitchInputGenerated(jsObject);
}
