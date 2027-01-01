const {turn,open}=require('../dialog/server');
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.status(200).json({open:open()});
 if(req.method!=='POST')return res.status(405).json({error:'input'});
 try{res.status(200).json(await turn(req.body))}catch(e){res.status(e.status||500).json({error:e.status?e.code:'service'})}
};
