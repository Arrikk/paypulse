import { surface } from "./client.js";
export type WalletOperation={customerId:string;walletId:string;amountMinor:number;currency:"USD";reference:string;idempotencyKey:string;reason:string};
const major=(minor:number)=>{if(!Number.isSafeInteger(minor)||minor<=0)throw new Error("amountMinor must be a positive safe integer");return Number((minor/100).toFixed(2));};
export const ledger={
  hold:(x:WalletOperation)=>surface.commercial.hold({customerId:x.customerId,walletId:x.walletId,amount:major(x.amountMinor),unit:x.currency,reference:`${x.reference}:${x.idempotencyKey}`,reason:x.reason}),
  capture:(customerId:string,walletId:string,holdId:string,reference?:string)=>surface.commercial.captureHold({customerId,walletId,holdId,reference}),
  release:(customerId:string,walletId:string,holdId:string,reference:string)=>surface.commercial.releaseHold({customerId,walletId,holdId,reference}),
  createWallet:(customerId:string)=>surface.commercial.createWallet({customerId,name:"USD Wallet",units:["USD"],key:"usd"})
};