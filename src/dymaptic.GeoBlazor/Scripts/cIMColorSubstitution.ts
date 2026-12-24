import { buildJsCIMColorSubstitutionGenerated } from './cIMColorSubstitution.gb';
import { buildDotNetCIMColorSubstitutionGenerated } from './cIMColorSubstitution.gb';

export function buildDotNetCIMColorSubstitution(jsObject: any): any {
    return buildDotNetCIMColorSubstitutionGenerated(jsObject);
}

export function buildJsCIMColorSubstitution(dotNetObject: any): any {
    return buildJsCIMColorSubstitutionGenerated(dotNetObject);
}
