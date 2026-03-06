import {Graphics} from 'js-shared';
import Output from '~/Output';
import {waitForLoad} from '~/utils';

/**
 * Receives an image source and produces resized output in various formats.
 */
export default class {
  /**
   * The original image source to resize.
   * @type {HTMLImageElement|HTMLCanvasElement|string}
   */
  private target: HTMLImageElement|HTMLCanvasElement|string;

  /**
   * Creates a Scissor instance.
   *
   * @param {HTMLImageElement|HTMLCanvasElement|string} target Image element, canvas element, image URL, or Data URL.
   */
  constructor(target: HTMLImageElement|HTMLCanvasElement|string) {
    this.target = target;
  }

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
  public async resize(
    width: number|null,
    height?: number|null,
    opts?: {
      fit?: 'fill'|'cover'|'contain',
      background?: string,
      format?: 'image/webp'|'image/png'|'image/jpeg'
    }
  ): Promise<Output> {
    if (!width && !height)
      throw new Error('Width or height required');

    // Merge user options with defaults.
    opts = Object.assign({
      fit: 'fill',
      background: '#000',
      format: 'image/png'
    }, opts||{});

    // Resolve the target to a loaded HTMLImageElement or HTMLCanvasElement.
    let target = this.target;
    if (typeof target === 'string') {
      // Load the image from URL or Data URL string.
      const img = new Image();
      img.src = target as string;
      await waitForLoad(img);
      target = img;
    } else if (target instanceof HTMLImageElement)
      // Wait for the image element to finish loading.
      await waitForLoad(target);

    // Get the original image dimensions and aspect ratio.
    const dim = Graphics.getMediaDimensions(target);
    const sr = dim.height / dim.width;

    // Auto-calculate the missing dimension to preserve aspect ratio.
    if (!width)
      width = dim.width * height! / dim.height;
    if (!height)
      height = dim.height * width / dim.width;

    // Destination aspect ratio.
    const dr = height / width;

    // Calculate draw position and size based on fit mode.
    let sx = 0;
    let sy = 0;
    let sw = width;
    let sh = height;
    if (opts.fit === 'contain') {
      // Scale the image to fit entirely within the target area, letterboxing if needed.
      if (sr < dr) {
        sh = width * sr;
        sy = (height - sh) / 2;
      } else if (sr > dr) {
        sw = width * dr / sr;
        sx = (width - sw) / 2;
      }
    } else if (opts.fit === 'cover') {
      // Scale the image to fill the target area completely, cropping overflow.
      if (sr > dr) {
        sh = width * sr;
        sy = (height - sh) / 2;
      } else if (sr < dr) {
        sw = width * dr / sr;
        sx = (width - sw) / 2;
      }
    }
    // 'fill' uses the target dimensions directly (no aspect ratio correction).

    // Create a canvas at the target dimensions and draw the resized image.
    const cvs = document.createElement('canvas');
    cvs.setAttribute('width', width.toString());
    cvs.setAttribute('height', height.toString());
    const ctx = cvs.getContext('2d')!;
    if (opts.background) {
      ctx.fillStyle = opts.background;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(target as HTMLImageElement|HTMLCanvasElement, sx, sy, sw, sh);
    return new Output(cvs, opts.format!);
  }
}
