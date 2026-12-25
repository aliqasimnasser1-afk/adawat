export const TARGETS = [['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']];
/** PNG بدون فقد، فلا معنى لخيار الجودة معه */
export const hasQuality = (type) => type !== 'image/png';
