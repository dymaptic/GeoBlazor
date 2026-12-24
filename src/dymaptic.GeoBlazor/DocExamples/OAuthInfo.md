## Register an app id for OAuth

<!-- key: dymaptic.GeoBlazor.Model.OAuthInfo#property:FlowType#2 hash: 4c631274e9473a6e -->

```csharp
// ArcGIS: new OAuthInfo({ appId, flowType: "implicit", popup, popupCallbackUrl }). GeoBlazor registers the same
// info with its IdentityManager. Implicit is the one-step flow, which only older portals need.
OAuthInfo implicitInfo = new()
{
    AppId = "put client id here",
    FlowType = FlowType.Implicit,
    Popup = true,
    PopupCallbackUrl = "oauth-callback.html"
};

await identityManager.RegisterOAuthInfos([implicitInfo]);
```

## Let the flow type pick itself

<!-- key: dymaptic.GeoBlazor.Model.OAuthInfo#property:FlowType#1 hash: c7f9de55b90c2f6f -->

```csharp
// ArcGIS leaves flowType at its "auto" default, which means two-step authentication where the portal supports
// it and one-step where it does not. GeoBlazor names the same default as FlowType.Auto.
OAuthInfo autoInfo = new()
{
    AppId = "put client id here",
    FlowType = FlowType.Auto
};

await identityManager.RegisterOAuthInfos([autoInfo]);
```
