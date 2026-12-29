// @ts-check
import sharp from 'astro/assets/services/sharp';
import { imageMetadata } from 'astro/assets/utils';

/** @type {typeof sharp} */
const service = {
  ...sharp,
  async transform(input, options, config, logger) {
    const output = await sharp.transform(input, options, config, logger);
    if (output.format !== 'webp' || output.data.byteLength <= input.byteLength ||
        options.background || options.position) return output;

    // Solo WebP simple sin EXIF, XMP, perfil ICC ni animación. Una variante
    // redimensionada o de otro formato debe conservar los bytes de Sharp.
    const type = String.fromCharCode(...input.subarray(12, 16));
    if (type !== 'VP8 ' && type !== 'VP8L') return output;
    const source = await imageMetadata(input);
    if (source.format !== 'webp') return output;
    const result = await imageMetadata(output.data);
    if (source.width !== result.width || source.height !== result.height) return output;
    return { data: input, format: 'webp' };
  },
};

export default service;
