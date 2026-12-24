## Options for a new bookmark

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#property:DefaultCreateOptions#1 hash: 2b58aa043e275865 -->

```csharp
// ArcGIS: defaultCreateOptions = { takeScreenshot, captureViewpoint, captureTimeExtent, screenshotSettings }.
// GeoBlazor takes the same options as a record.
bookmarks.ShowAddBookmarkButton = true;
bookmarks.DefaultCreateOptions = new BookmarkOptions(
    CaptureViewpoint: false,
    CaptureTimeExtent: false,
    TakeScreenshot: true,
    ScreenshotSettings: new UserSettings { Width = 100, Height = 100 });
```

## Bookmarks defined in code

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#property:Bookmarks#1 hash: 4350970ff7b0cbb4 -->

```razor
@* ArcGIS builds Bookmark instances with a name and a viewpoint. GeoBlazor does the same, and the
   bookmarks can be declared as child components. *@
<BookmarksWidget>
    <Bookmark Name="Angeles National Forest">
        <Viewpoint TargetGeometry="@(_angelesExtent)" />
    </Bookmark>
    <Bookmark Name="Crystal Lake">
        <Viewpoint TargetGeometry="@(_crystalLakeExtent)" Rotation="90" />
    </Bookmark>
</BookmarksWidget>

@code {
    private readonly Extent _angelesExtent = new(xmin: -13139131.948889678, ymin: 4047767.23531948,
        xmax: -13092887.54677721, ymax: 4090610.189673263,
        spatialReference: SpatialReference.WebMercator);

    private readonly Extent _crystalLakeExtent = new(xmin: -13125852.551697943,
        ymin: 4066904.1101411926, xmax: -13114291.451169826, ymax: 4077614.8487296384,
        spatialReference: SpatialReference.WebMercator);
}
```

## React to a bookmark edit

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#event:BookmarkEdit#1 hash: 4eee308fb334658f -->

```razor
@* ArcGIS listens for arcgisBookmarkEdit. GeoBlazor raises OnBookmarkEdit, and the page can enable its
   own save button from that handler. *@
<BookmarksWidget OnBookmarkEdit="OnBookmarkEdit" />
<button disabled="@(_saveDisabled)">Save web map</button>

@code {
    private bool _saveDisabled = true;

    private void OnBookmarkEdit(BookmarkEditEvent editEvent)
    {
        // An edit happened, so the user now has something to save.
        _saveDisabled = false;
    }
}
```

## GoTo override

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#property:GoToOverride#1 hash: 77caf926f482ca66 -->

```csharp
// ArcGIS rewrites goToParams.options inside the override and then navigates. GeoBlazor hands over the
// view and the parameters, so the override replaces the animation and navigates through that view.
bookmarks.OnGoToOverride = async (view, goToParameters) =>
{
    goToParameters.Options = new GoToOptions2D(Animate: true, Duration: updatedDuration);

    if (view is MapView mapView && goToParameters.Target.GoToTargetGraphic is not null)
    {
        await mapView.GoTo(goToParameters.Target.GoToTargetGraphic, goToParameters.Options);
    }
};
```

## Heading level

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#property:HeadingLevel#1 hash: 86e8580d99fa317e -->

```razor
@* The empty state text renders as an h3. *@
<BookmarksWidget HeadingLevel="HeadingLevel.H3" />
```

## Collapse the expander when a bookmark is chosen

<!-- key: dymaptic.GeoBlazor.Components.Widgets.BookmarksWidget#event:BookmarkSelect#1 hash: d97bb5a2e0538c3b -->

```razor
@* ArcGIS listens for arcgisBookmarkSelect and collapses the surrounding expander. GeoBlazor raises
   OnBookmarkSelect, and the expander collapses from the handler. *@
<ExpandWidget @ref="expand" Expanded="true">
    <BookmarksWidget OnBookmarkSelect="OnBookmarkSelect" />
</ExpandWidget>

@code {
    private ExpandWidget? expand;

    private void OnBookmarkSelect(BookmarkSelectEvent selectEvent)
    {
        expand!.Expanded = false;
    }
}
```
