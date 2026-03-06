import Output from '~/Output';
/**
 * Receives an image source and produces resized output in various formats.
 */
export default class {
    /**
     * The original image source to resize.
     * @type {HTMLImageElement|HTMLCanvasElement|string}
     */
    private target;
    /**
     * Creates a Scissor instance.
     *
     * @param {HTMLImageElement|HTMLCanvasElement|string} target Image element, canvas element, image URL, or Data URL.
     */
    constructor(target: HTMLImageElement | HTMLCanvasElement | string);
    /**
     * Resizes the image and returns an Output object for retrieving the result in various formats.
     *
     * @param  {number|null}                           width            Resize width. Pass null to auto-calculate from height.
     * @param  {number|null}                           height           Resize height. Pass null or omit to auto-calculate from width.
     * @param  {'fill'|'cover'|'contain'}              options.fit      How the image fits the target area. Defaults to 'fill'.
     * @param  {string}                                options.background Background fill color. Defaults to '#000'.
     * @param  {'image/webp'|'image/png'|'image/jpeg'} options.format   Output image MIME type. Defaults to 'image/png'.
     * @return {Promise<Output>} An Output object that provides the resized image as Base64, Blob, or HTMLImageElement.
     * @throws {Error} If both width and height are omitted.
     */
    resize(width: number | null, height?: number | null, opts?: {
        fit?: 'fill' | 'cover' | 'contain';
        background?: string;
        format?: 'image/webp' | 'image/png' | 'image/jpeg';
    }): Promise<Output>;
}
