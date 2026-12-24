## Default flow type

<!-- key: dymaptic.GeoBlazor.Enums.FlowType#class:FlowType#1 hash: c7f9de55b90c2f6f -->

```csharp
// flowType defaults to auto: two-step authentication where the server supports it, and one-step where it does not.
OAuthInfo infoAuto = new OAuthInfo(AppId: "put client id here");
```

## One-step flow

<!-- key: dymaptic.GeoBlazor.Enums.FlowType#class:FlowType#2 hash: 4c631274e9473a6e -->

```csharp
// One-step workflow, no longer recommended. Only use it with Server or Portal older than 10.9.
// The updated callback page works with both two-step and one-step authentication.
OAuthInfo infoImplicit = new OAuthInfo(
    AppId: "put client id here",
    FlowType: FlowType.Implicit,
    Popup: true,
    PopupCallbackUrl: "oauth-callback.html");
```
