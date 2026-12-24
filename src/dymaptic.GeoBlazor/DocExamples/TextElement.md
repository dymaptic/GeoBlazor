## Plain-text and markdown text elements

<!-- key: dymaptic.GeoBlazor.Components.TextElement#class:TextElement#1 hash: 04cfb8d6700b0229 -->

```razor
<FeatureLayer>
    <FormTemplate Title="Plain-text and markdown text elements">
        @* Plain-text element *@
        <TextElement Text="Tree species: {COMMONNAME}." />
        
        @* Markdown text element with italics and bold text. *@
        <TextElement TextFormat="TextFormatType.Markdown"
                     Text="_This text is italicized_ &amp; **This text is bold.**" />
    </FormTemplate>
</FeatureLayer>
```

## Markdown heading

<!-- key: dymaptic.GeoBlazor.Components.TextElement#property:Text#1 hash: 39cdde7f3ed148f4 -->

```razor
@* This TextElement uses the markdown large heading. *@
<TextElement TextFormat="TextFormatType.Markdown"
             Text="##### This tree type is {COMMONNAME}." />
```
