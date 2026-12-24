# AuthenticationManager

`AuthenticationManager` is the injectable service that configures ArcGIS authentication (API key, OAuth app ID, portal URL, trusted servers). It also exposes the parts of the ArcGIS JS `IdentityManager` that apps commonly need, so you do not have to add the `IdentityManager` component to the page for them.

## Members that map to IdentityManager

| `AuthenticationManager` | `IdentityManager` (JS) |
|---|---|
| `IsBusy()` | `isBusy()` |
| `DestroyCredentials()` | `destroyCredentials()` (no page reload, unlike `Logout()`) |
| `FindCredential(url, userId?)` | `findCredential()` |
| `CheckSignInStatus(url)` | `checkSignInStatus()` (returns `null` when not signed in) |
| `FindServerInfo(url)` | `findServerInfo()` |
| `RegisterServers(serverInfos)` | `registerServers()` |
| `RegisterToken(token, expires, server?, userId?)` | `registerToken()` |
| `SetOAuthResponseHash(hash)` | `setOAuthResponseHash()` |
| `EnablePostMessageAuth(url?)` / `DisablePostMessageAuth()` | `enablePostMessageAuth()` / `disablePostMessageAuth()` |

Credentials come back as `CredentialInfo` (token, server, user, expiration). Servers are `ServerInfoDetails`.

## Sample: register a token for a standalone ArcGIS Server

```csharp
@inject AuthenticationManager AuthenticationManager

await AuthenticationManager.RegisterServers([
    new ServerInfoDetails("https://gis.example.com/arcgis", "https://gis.example.com/arcgis/tokens/generateToken",
        null, 60, false, true)
]);
await AuthenticationManager.RegisterToken(token, expiresAt, "https://gis.example.com/arcgis/rest", "jane");

CredentialInfo? credential = await AuthenticationManager.FindCredential("https://gis.example.com/arcgis/rest");
Console.WriteLine(credential?.ExpirationDateTime);
```

## Not yet covered

The IdentityManager members that take callbacks (`setOAuthRedirectionHandler`, `setProtocolErrorHandler`), `generateToken`, `checkAppAccess`, and a token-expiration event are not exposed here. The `IdentityManager` component wraps the callback members.
