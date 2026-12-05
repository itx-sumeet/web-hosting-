// Real website section captures stay static, with no zoom or image links.
module.exports = ({escape}) => (asset, {hero = false} = {}) => {
  return `<figure class="pg-provider-screenshot${hero?' pg-provider-screenshot-hero':''}" data-provider-screenshot="${escape(asset.section)}"><div class="pg-provider-image-frame"><img src="${escape(asset.file)}" alt="${escape(asset.alt)}" width="${asset.width}" height="${asset.height}" ${hero?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div><figcaption><strong>${escape(asset.label)}.</strong> ${escape(asset.caption)}</figcaption></figure>`;
};
