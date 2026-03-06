import Scissor from '~/Scissor';

/**
 * Creates a new Scissor instance for resizing the given image source.
 *
 * @param  {HTMLImageElement|HTMLCanvasElement|string} target Image element, canvas element, image URL, or Data URL.
 * @return {Scissor} A Scissor instance bound to the given image source.
 */
export default function(target: HTMLImageElement|HTMLCanvasElement|string): Scissor {
  return new Scissor(target);
}
