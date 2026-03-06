/**
 * Waits for an image element to finish loading.
 * Resolves immediately if the image is already loaded.
 *
 * @param  {HTMLImageElement} img The image element to wait for.
 * @return {Promise<void>} Resolves when the image has loaded.
 */
export default function(img: HTMLImageElement): Promise<void> {
  return new Promise<void>(resolve => {
    if (img.complete)
      return void resolve();
    img.addEventListener('load', () => {
      resolve();
    });
  });
}
