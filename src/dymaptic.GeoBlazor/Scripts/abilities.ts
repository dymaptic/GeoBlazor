import { buildDotNetAbilitiesGenerated } from './abilities.gb';
import { buildJsAbilitiesGenerated } from './abilities.gb';

export function buildJsAbilities(dotNetObject: any): any {
    return buildJsAbilitiesGenerated(dotNetObject);
}     

export function buildDotNetAbilities(jsObject: any): any {
    return buildDotNetAbilitiesGenerated(jsObject);
}
