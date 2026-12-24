// Check the actual custom element, not just the C# parameter values.
export async function assertSliderConnected(methodName, tagName) {
    const container = document.getElementById(methodName);
    if (!container) {
        throw new Error(`Test container '${methodName}' not found`);
    }
    let failure = '';
    for (let attempt = 0; attempt < 100; attempt++) {
        const map = container.querySelector('arcgis-map');
        const slider = container.querySelector(`${tagName}[id^="widget-component-"]`);
        const reference = typeof slider?.referenceElement === 'string'
            ? document.querySelector(slider.referenceElement)
            : slider?.referenceElement;
        const rect = slider?.getBoundingClientRect();
        if (map && slider && customElements.get(tagName) && slider.matches(':defined')
            && reference === map && rect.width > 0 && rect.height > 0) {
            return;
        }
        failure = `${tagName} must upgrade, render at non-zero size, and reference its map.`;
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error(failure);
}

