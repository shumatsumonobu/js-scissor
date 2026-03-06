/**
 * Converts a resized canvas image into various output formats (Base64, HTMLImageElement, Blob).
 */
export default class {
    /**
     * The canvas element holding the resized image.
     * @type {HTMLCanvasElement}
     */
    private cvs;
    /**
     * The MIME type used when encoding the canvas image.
     * @type {'image/webp'|'image/png'|'image/jpeg'}
     */
    private format;
    /**
     * Creates an Output instance.
     *
     * @param {HTMLCanvasElement}                      cvs    The canvas element containing the resized image.
     * @param {'image/webp'|'image/png'|'image/jpeg'} format The MIME type for output encoding.
     */
    constructor(cvs: HTMLCanvasElement, format: 'image/webp' | 'image/png' | 'image/jpeg');
    /**
     * Returns the resized image as a Base64-encoded Data URL.
     *
     * @return {string} Data URL string, e.g. "data:image/png;base64,iVBOR..."
     */
    toBase64(): string;
    /**
     * Returns the resized image as a new HTMLImageElement with the source set to the Base64 Data URL.
     *
     * @return {HTMLImageElement} An <img> element containing the resized image.
     */
    toImage(): HTMLImageElement;
    /**
     * Returns the resized image as a Blob, suitable for uploading or downloading.
     *
     * @return {Blob} Binary blob of the resized image with the correct MIME type.
     */
    toBlob(): Blob;
}
