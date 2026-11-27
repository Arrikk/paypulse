import { env } from "../../config/env.js"; import { surface } from "./client.js";
export const supportMemory={
  async remember(customerId:string,text:string,metadata:Record<string,unknown>={}){
    if(!env.CLIODOT_MEMORY_APP_ID)return {stored:false,reason:"memory_app_not_provisioned"};
    return surface.memory.store({memoryAppId:env.CLIODOT_MEMORY_APP_ID,collection:"support",content:{customerId,text},metadata:{...metadata,customerId}});
  },
  async recall(customerId:string,query:string,limit=8){
    if(!env.CLIODOT_MEMORY_APP_ID)throw Object.assign(new Error("PayPulse Memory app is not provisioned yet."),{statusCode:503});
    return surface.memory.find({memoryAppId:env.CLIODOT_MEMORY_APP_ID,collection:"support",q:query,metadata:{customerId},limit});
  }
};