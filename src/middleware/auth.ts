import type { Request, Response, NextFunction } from "express";
import { surface } from "../integrations/cliodot/client.js";
export async function requireAuth(req:Request,res:Response,next:NextFunction){
  const token=req.header("authorization")?.replace(/^Bearer\\s+/i,"");
  if(!token)return res.status(401).json({error:"authentication_required"});
  try{const claims=await surface.identity.verify({token});if(!claims||!(claims as any).sub)return res.status(401).json({error:"invalid_token"});(req as any).auth=claims;return next();}
  catch{return res.status(401).json({error:"invalid_token"});}
}
