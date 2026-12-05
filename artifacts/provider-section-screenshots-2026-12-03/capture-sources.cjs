const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const catalogue = require('../../data/provider-catalogue');
const research = require('../../data/provider-research');
const providers = research.providers.filter(p=>p.id!=='bigcloudy');
const tasks = providers.map(p=>({provider:p.id,section:'hero',source:p.id==='hosting'?catalogue[p.id].source:catalogue[p.id].planSource}));
fs.writeFileSync(path.join(__dirname,'capture-tasks.json'),JSON.stringify(tasks,null,2));
const tasksFile=process.argv[2]||'capture-tasks.json';
const jobs=JSON.parse(fs.readFileSync(path.join(__dirname,tasksFile)));
let cursor=0;
async function worker(){
  while(cursor<jobs.length){
    const job=jobs[cursor++];
    const stem=job.provider+'-'+job.section;
    const recordFile=path.join(__dirname,stem+'-capture.json');
    if(fs.existsSync(recordFile)&&!job.refresh){console.log('EXISTS '+stem);continue;}
    const endpoint='https://image.thum.io/get/width/1440/crop/'+(job.height||1100)+'/noanimate/png/?url='+encodeURIComponent(job.source);
    try {
      const response=await fetch(endpoint,{signal:AbortSignal.timeout(55000)});
      const bytes=Buffer.from(await response.arrayBuffer());
      const png=bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a';
      const record={...job,requested:job.source,captureApi:endpoint,captured:'2026-12-03',status:response.status,type:response.headers.get('content-type'),bytes:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),...(png?{width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)}:{})};
      fs.writeFileSync(path.join(__dirname,stem+'-raw.'+(png?'png':'response')),bytes);
      fs.writeFileSync(recordFile,JSON.stringify(record,null,2));
      console.log(JSON.stringify({provider:job.provider,section:job.section,status:response.status,png,bytes:bytes.length}));
    }catch(error){console.log(JSON.stringify({provider:job.provider,section:job.section,error:error.message}));}
  }
}
Promise.all([worker(),worker()]).catch(error=>{console.error(error);process.exit(1)});
