/**
 * Converts a resized canvas image into various output formats (Base64, HTMLImageElement, Blob).
 */
export default class {
  /**
   * The canvas element holding the resized image.
   * @type {HTMLCanvasElement}
   */
  private cvs: HTMLCanvasElement;

  /**
   * The MIME type used when encoding the canvas image.
   * @type {'image/webp'|'image/png'|'image/jpeg'}
   */
  private format: 'image/webp'|'image/png'|'image/jpeg';

  /**
   * Creates an Output instance.
   *
   * @param {HTMLCanvasElement}                      cvs    The canvas element containing the resized image.
   * @param {'image/webp'|'image/png'|'image/jpeg'} format The MIME type for output encoding.
   */
  constructor(cvs: HTMLCanvasElement, format: 'image/webp'|'image/png'|'image/jpeg') {
    this.cvs = cvs;
    this.format = format;
  }

  /**
   * Returns the resized image as a Base64-encoded Data URL.
   *
   * @return {string} Data URL string, e.g. "data:image/png;base64,iVBOR..."
   */
  public toBase64(): string {
    return this.cvs.toDataURL(this.format, 1.);
  }

  /**
   * Returns the resized image as a new HTMLImageElement with the source set to the Base64 Data URL.
   *
   * @return {HTMLImageElement} An <img> element containing the resized image.
   */
  public toImage(): HTMLImageElement {
    const img = new Image();
    img.src = this.toBase64();
    return img;
  }

  /**
   * Returns the resized image as a Blob, suitable for uploading or downloading.
   *
   * @return {Blob} Binary blob of the resized image with the correct MIME type.
   */
  public toBlob(): Blob {
    // Convert Base64 Data URL to raw binary string.
    const base64 = this.toBase64();
    const bin = atob(base64.replace(/^.*,/, ''));

    // Copy binary string into a typed array buffer.
    const buf = new Uint8Array(bin.length);
    for (let i=0; i<bin.length; i++)
      buf[i] = bin.charCodeAt(i);
    return new Blob([buf.buffer], {type: this.format});
  }
}
