const companyLogo=require('../data/company-logos');
module.exports=({escape})=>(id,{size=45,className='pg-company-logo',brand=false,lazy=false}={})=>{
  const asset=companyLogo(id);
  return `<img class="${escape(className)}" data-company-logo="${escape(id)}" data-logo-shape="${asset.shape}"${brand?` data-brand="${escape(id)}"`:''} src="${escape(asset.file)}" alt="" width="${size}" height="${size}"${lazy?' loading="lazy"':''}>`;
};
