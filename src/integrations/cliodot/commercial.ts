import { surface } from "./client.js";
export const commercial={
  createCustomer:(x:{email:string;name:string;externalId:string})=>surface.commercial.createCustomer({customer_key:x.externalId,name:x.name,email:x.email,preferred_currency:"USD",metadata:{source:"paypulse-signup"}}),
  createSubscription:(x:{customerId:string;planKey:string})=>surface.commercial.createSubscription({customer:x.customerId,plan:x.planKey}),
  recordApiUsage:(customerId:string,quantity=1)=>surface.commercial.consume({customer:customerId,feature:"api_calls",quantity})
};