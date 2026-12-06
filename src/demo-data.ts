import type { PublicEstimator, PublicEstimateInput, PublicQuoteResponse } from "./lib/public-estimator-contract";
export const DEMO: PublicEstimator = {
  slug:"demo", business:{name:"Your Cleaning Company",email:"",phone:"",website:""},
  languages:["en","es"],serviceArea:{city:"Colorado",state:"CO"},
  services:["standard","deep","turnover"],
  addOns:[
    {id:"oven",nameEn:"Inside oven",nameEs:"Interior del horno"},
    {id:"fridge",nameEn:"Inside refrigerator",nameEs:"Interior del refrigerador"},
    {id:"windows",nameEn:"Interior windows",nameEs:"Ventanas interiores"},
    {id:"laundry",nameEn:"Laundry service",nameEs:"Servicio de lavandería"},
    {id:"linens",nameEn:"Change linens",nameEs:"Cambio de ropa de cama"},
    {id:"petHair",nameEn:"Pet hair treatment",nameEs:"Tratamiento de pelo de mascota"},
  ],
  branding:{primaryColor:"#1267e5",accentColor:"#20c7a1",welcomeEn:"Get an instant cleaning estimate",welcomeEs:"Obtén una estimación de limpieza al instante"}
};
const base = {standard:95,deep:155,moveOut:185,turnover:120};
const frequency = {oneTime:1,weekly:.85,biweekly:.9,monthly:.95};
const lastClean = {recent:0,oneToThree:5,fourToSix:15,overSix:25,never:30};
const extras: Record<string,number> = {oven:25,fridge:20,windows:30,laundry:22,linens:12,petHair:20};
export function demoQuote(s:PublicEstimateInput, preferredDate:string, consent:boolean):PublicQuoteResponse {
  const beforeDiscount = base[s.service]+Math.max(s.sqft-500,0)*.035+s.bedrooms*6+s.bathrooms*12+
    (s.levels-1)*12+s.pets*5+(s.conditionLevel-1)*10+lastClean[s.lastProfessionalClean];
  const low = Math.round(beforeDiscount*frequency[s.frequency] + [...new Set(s.addOnIds)].reduce((n,x)=>n+(extras[x]??0),0));
  return {
    quote:{id:"demo",status:"new",createdAt:"",replayed:false,estimate:{currency:"USD",low,high:Math.ceil(low*1.15)}},
    confirmation:{companyName:"",companyEmail:"",companyPhone:"",companyWebsite:"",maskedEmail:"alex***@example.invalid",preferredDate,
     emailStatus:"not_configured",smsStatus:consent?"not_configured":"not_requested"}
  };
}
