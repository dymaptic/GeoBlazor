import OAuthInfo from '@arcgis/core/identity/OAuthInfo';
import IdentityManager from '@arcgis/core/identity/IdentityManager';
import ServerInfo from '@arcgis/core/identity/ServerInfo';
import type Credential from '@arcgis/core/identity/Credential';
import esriConfig from '@arcgis/core/config';
import type {LogInterceptor} from '@arcgis/core/core/types';
import {logUncaughtError} from './geoBlazor';
export default class AuthenticationManager {
    private appId: string | undefined;
    private info: OAuthInfo | undefined;
    private dotNetRef: unknown;
    constructor(dotNetReference: unknown, apiKey: string | null, appId: string | null, portalUrl: string | null, 
        trustedServers: string[] | null, fontsUrl: string | null) {
        if (appId !== null) {
            this.appId = appId;
            this.info = new OAuthInfo({
                appId: appId,
                flowType: 'auto',
                popup: false
            });
            if (portalUrl !== undefined && portalUrl !== null) {
                this.info.portalUrl = portalUrl;
            }
            IdentityManager.registerOAuthInfos([this.info]);
        } else if (apiKey !== null) {
            esriConfig.apiKey = apiKey;
        }
        if (portalUrl !== undefined && portalUrl !== null) {
            esriConfig.portalUrl = portalUrl;
        }
        if (trustedServers !== null) {
            esriConfig.request.trustedServers = esriConfig.request.trustedServers !== undefined
                ? esriConfig.request.trustedServers.concat(trustedServers)
                : trustedServers;
        }
        if (fontsUrl !== null) {
            esriConfig.fontsUrl = fontsUrl;
        }
        this.dotNetRef = dotNetReference;
        
        const interceptorName = 'authenticationManagerInterceptor';
        const currentInterceptor = esriConfig.log.interceptors
            .find(i => i.name === interceptorName);
        
        if (!currentInterceptor) {
            const newInterceptor = new Function('logUncaughtError',
                `return function ${interceptorName}(level, module, ...args) {
                    return logUncaughtError(level, module, 'global', ...args);
                }`);
            esriConfig.log.interceptors.push((newInterceptor(logUncaughtError) as LogInterceptor));
        }
    }

    setApiKey(apiKey: string | null): void {
        esriConfig.apiKey = apiKey;
    }

    async isLoggedIn(): Promise<boolean> {
        await IdentityManager.checkSignInStatus(this.info?.portalUrl + '/sharing');
        return true;
    }

    doLogin(): void {
        IdentityManager.getCredential(this.info?.portalUrl + '/sharing');
    }

    doLogout(): void {
        IdentityManager.destroyCredentials();
        window.location.reload();
    }

    async getToken(): Promise<string | null> {
        if (this.appId === undefined) {
            return esriConfig.apiKey as string;
        }
        const credential = await IdentityManager.getCredential(this.info?.portalUrl + '/sharing');
        return credential.token;
    }
    
    async getTokenExpires(): Promise<number | null> {
        if (this.appId === undefined) {
            return null;
        }
        const credential = await IdentityManager.getCredential(this.info?.portalUrl + '/sharing');
        return credential.expires as number;
    }
    
    registerToken(token: string, expires: number, server: string | null = null, userId: string | null = null): void {
        let tokenServer: string;
        if (server !== null) {
            tokenServer = server;
        } else if (this.info?.portalUrl !== undefined && this.info?.portalUrl !== null) {
            tokenServer = this.info.portalUrl + '/sharing/rest';
        } else {
            tokenServer = 'https://www.arcgis.com/sharing/rest';
        }
        
        IdentityManager.registerToken({
            expires: expires,
            server: tokenServer,
            ssl: true,
            token: token,
            ...(userId !== null ? {userId: userId} : {})
        });
    }

    isBusy(): boolean {
        return IdentityManager.isBusy();
    }

    destroyCredentials(): void {
        IdentityManager.destroyCredentials();
    }

    findCredential(url: string, userId: string | null = null): CredentialInfo | null {
        return toCredentialInfo(IdentityManager.findCredential(url, userId ?? undefined));
    }

    async checkSignInStatus(url: string): Promise<CredentialInfo | null> {
        try {
            return toCredentialInfo(await IdentityManager.checkSignInStatus(url));
        } catch {
            // checkSignInStatus rejects when the user is not signed in
            return null;
        }
    }

    findServerInfo(url: string): ServerInfoDetails | null {
        const info = IdentityManager.findServerInfo(url);
        if (info === undefined) {
            return null;
        }
        return {
            server: info.server ?? url,
            tokenServiceUrl: info.tokenServiceUrl ?? null,
            adminTokenServiceUrl: info.adminTokenServiceUrl ?? null,
            shortLivedTokenValidity: info.shortLivedTokenValidity ?? null,
            hasPortal: info.hasPortal ?? false,
            hasServer: info.hasServer ?? false
        };
    }

    registerServers(serverInfos: ServerInfoDetails[]): void {
        IdentityManager.registerServers(serverInfos.map(s => new ServerInfo(s)));
    }

    setOAuthResponseHash(hash: string): void {
        IdentityManager.setOAuthResponseHash(hash);
    }

    enablePostMessageAuth(resourceUrl: string | null = null): void {
        IdentityManager.enablePostMessageAuth(resourceUrl ?? undefined);
    }

    disablePostMessageAuth(): void {
        IdentityManager.disablePostMessageAuth();
    }
}

type CredentialInfo = {
    token: string,
    server: string,
    userId: string | null,
    expires: number | null,
    ssl: boolean
};

type ServerInfoDetails = {
    server: string,
    tokenServiceUrl: string | null,
    adminTokenServiceUrl: string | null,
    shortLivedTokenValidity: number | null,
    hasPortal: boolean,
    hasServer: boolean
};

function toCredentialInfo(credential: Credential | undefined | null): CredentialInfo | null {
    if (credential === undefined || credential === null) {
        return null;
    }
    return {
        token: credential.token,
        server: credential.server,
        userId: credential.userId ?? null,
        expires: credential.expires ?? null,
        ssl: credential.ssl ?? false
    };
}
