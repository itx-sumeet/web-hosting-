const {companies}=require('./company-logo-assets.json');
module.exports=id=>companies[id]||{file:'/logo/'+id+'.png',shape:'square'};
