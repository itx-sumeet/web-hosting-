const pages=require('../../editorial-site')();
for(const name of ['verify-india-hosting','verify-usa-hosting','verify-directory-products','verify-company-logos','verify-company-layout','verify-header-search','verify-price-format','verify-reader-content'])require('../../scripts/'+name)(pages);
const seo=require('../../scripts/verify-seo');
seo.verifyPages(pages);
const server=require('../../index').listen(0,'127.0.0.1',async()=>{
 try{const base='http://127.0.0.1:'+server.address().port;for(const route of pages.keys()){const response=await fetch(base+route);if(response.status!==200)throw Error(route+': '+response.status);}await seo.verifyRoutes(base,pages);console.log('Current India integration checks passed on all 55 routes.');}
 catch(error){console.error(error);process.exitCode=1;}finally{server.close();}
});
