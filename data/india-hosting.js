const providers=require('./india-hosting-providers.json');
const existingIds=new Set([...require('./provider-research').providers,...require('./usa-hosting').providers].map(p=>p.id));
module.exports={checked:'2026-12-04',providers,byId:Object.fromEntries(providers.map(p=>[p.id,p])),
  labels:{all:'All companies',INR:'Rupee offers',USD:'US-dollar offers'},
  newProviders:providers.filter(p=>!existingIds.has(p.id))};
