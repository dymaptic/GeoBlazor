import CredentialGenerated from './credential.gb';
// override generated code in this file
import type Credential from '@arcgis/core/identity/Credential';

export async function buildDotNetCredential(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCredentialGenerated } = await import('./credential.gb');
    return await buildDotNetCredentialGenerated(jsObject, layerId, viewId);
}

export async function buildJsCredential(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCredentialGenerated } = await import('./credential.gb');
    return await buildJsCredentialGenerated(dotNetObject, layerId, viewId);
}

export default class CredentialWrapper extends CredentialGenerated {

    constructor(component: Credential) {
        super(component);
    }

}
