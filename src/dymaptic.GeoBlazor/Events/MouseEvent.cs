namespace dymaptic.GeoBlazor.Events;

/// <summary>
///     Represents the standard DOM <c>MouseEvent</c> raised by user interaction with a pointing device (typically a mouse).
///     Mirrors the <c>MouseEvent</c> interface defined in the browser's <c>lib.dom.d.ts</c>.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent">MDN Reference</a>
/// </summary>
/// <param name="AltKey">
///     A boolean value that indicates whether the alt key was pressed or not when a given mouse event occurs.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/altKey">MDN Reference</a>
/// </param>
/// <param name="Button">
///     Indicates which button was pressed or released on the mouse to trigger the event.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/button">MDN Reference</a>
/// </param>
/// <param name="Buttons">
///     Indicates which buttons are pressed on the mouse (or other input device) when a mouse event is triggered.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/buttons">MDN Reference</a>
/// </param>
/// <param name="ClientX">
///     The horizontal coordinate within the application's viewport at which the event occurred (as opposed to the coordinate within the page).
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/clientX">MDN Reference</a>
/// </param>
/// <param name="ClientY">
///     The vertical coordinate within the application's viewport at which the event occurred (as opposed to the coordinate within the page).
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/clientY">MDN Reference</a>
/// </param>
/// <param name="CtrlKey">
///     A boolean value that indicates whether the ctrl key was pressed or not when a given mouse event occurs.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/ctrlKey">MDN Reference</a>
/// </param>
/// <param name="LayerX">
///     The horizontal coordinate of the event relative to the current layer.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/layerX">MDN Reference</a>
/// </param>
/// <param name="LayerY">
///     The vertical coordinate of the event relative to the current layer.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/layerY">MDN Reference</a>
/// </param>
/// <param name="MetaKey">
///     A boolean value that indicates whether the meta key was pressed or not when a given mouse event occurs.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/metaKey">MDN Reference</a>
/// </param>
/// <param name="MovementX">
///     The difference in the X coordinate of the mouse (or pointer) between the given move event and the previous move event of the same type.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/movementX">MDN Reference</a>
/// </param>
/// <param name="MovementY">
///     The difference in the Y coordinate of the mouse (or pointer) between the given move event and the previous move event of the same type.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/movementY">MDN Reference</a>
/// </param>
/// <param name="OffsetX">
///     The offset in the X coordinate of the mouse pointer between that event and the padding edge of the target node.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/offsetX">MDN Reference</a>
/// </param>
/// <param name="OffsetY">
///     The offset in the Y coordinate of the mouse pointer between that event and the padding edge of the target node.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/offsetY">MDN Reference</a>
/// </param>
/// <param name="PageX">
///     The X (horizontal) coordinate (in pixels) at which the mouse was clicked, relative to the left edge of the entire document. This includes any portion of the document not currently visible.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/pageX">MDN Reference</a>
/// </param>
/// <param name="PageY">
///     The Y (vertical) coordinate (in pixels) at which the mouse was clicked, relative to the top edge of the entire document. This includes any portion of the document not currently visible.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/pageY">MDN Reference</a>
/// </param>
/// <param name="RelatedTarget">
///     The secondary target for the mouse event, if there is one.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/relatedTarget">MDN Reference</a>
/// </param>
/// <param name="ScreenX">
///     The horizontal coordinate (offset) of the mouse pointer in screen coordinates.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/screenX">MDN Reference</a>
/// </param>
/// <param name="ScreenY">
///     The vertical coordinate (offset) of the mouse pointer in screen coordinates.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/screenY">MDN Reference</a>
/// </param>
/// <param name="ShiftKey">
///     A boolean value that indicates whether the shift key was pressed or not when a given mouse event occurs.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/shiftKey">MDN Reference</a>
/// </param>
/// <param name="X">
///     An alias for <see cref="ClientX" />.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/x">MDN Reference</a>
/// </param>
/// <param name="Y">
///     An alias for <see cref="ClientY" />.
///     <a href="https://developer.mozilla.org/docs/Web/API/MouseEvent/y">MDN Reference</a>
/// </param>
public record MouseEvent(
    bool AltKey,
    int Button,
    int Buttons,
    int ClientX,
    int ClientY,
    bool CtrlKey,
    double LayerX,
    double LayerY,
    bool MetaKey,
    double? MovementX,
    double? MovementY,
    double OffsetX,
    double OffsetY,
    double PageX,
    double PageY,
    ElementReference? RelatedTarget,
    int ScreenX,
    int ScreenY,
    bool ShiftKey,
    int X,
    int Y);