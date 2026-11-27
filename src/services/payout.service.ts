import { env } from "../config/env.js";

// Fail closed: the workspace has no verified USD payout adapter yet.
// Do not place a wallet hold until a provider adapter and signed callbacks exist.
export async function initiatePayout(_input:{customerId:string;walletId:string;amountMinor:number;currency:"USD";destination:Record<string,unknown>;idempotencyKey:string}){
  const provider=env.PAYMENT_PROVIDER;
  throw Object.assign(new Error(`USD payout is not enabled. Configure and verify a USD-capable provider adapter first (current: ${provider}). No wallet funds were held.`),{statusCode:503});
}
export async function settlePayout(_input:{customerId:string;walletId:string;holdId:string;providerSucceeded:boolean;reference:string}){
  throw Object.assign(new Error("Payout settlement is unavailable until a provider adapter is configured."),{statusCode:503});
}
