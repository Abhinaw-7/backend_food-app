const url= require('../models/urls');
const shortid = require("shortid");

async function handleGenerateNewShortURL(req,res){
    const {body}=req.body;
    if(!body.url) return res.status(400).json({error:'url is required'})
        const shortId=shortid();
        await url.create({
            shortId:shortId,
            redirectURL:body.url,
            visitHistory:[],
         })

    }

 module.exports =  handleGenerateNewShortURL