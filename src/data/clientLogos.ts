import shimmerwali from "@/assets/Shimmerwali.jpeg.asset.json";
import nerdOut from "@/assets/Take_the_Nerd_out.jpg.asset.json";
import hyperhero from "@/assets/hyperhero.jpg.asset.json";
import tctv from "@/assets/Tradingcardtv.jpg.asset.json";
import elitismtv from "@/assets/Elitismtv.jpg.asset.json";
import pokehaven from "@/assets/pokehavencollects.jpg.asset.json";
import danial from "@/assets/Dr_Danial_Olaiya.jpeg.asset.json";
import operationOuch from "@/assets/Operation_Ouch.jpeg.asset.json";
import cbbc from "@/assets/CBBC.jpeg.asset.json";
import longGame from "@/assets/Long_Game_of_Wealth.jpg.asset.json";

export const clientLogos = [
  { name: "Shimmerwali", src: shimmerwali.url },
  { name: "Take the Nerd Out", src: nerdOut.url },
  { name: "HyperHero", src: hyperhero.url },
  { name: "TCTV", src: tctv.url },
  { name: "ElitismTV", src: elitismtv.url },
  { name: "Poke Haven Collects", src: pokehaven.url },
  { name: "Dr. Danial Olaiya", src: danial.url },
  { name: "Operations Ouch", src: operationOuch.url },
  { name: "CBBC", src: cbbc.url },
  { name: "Long Game of Wealth", src: longGame.url },
] as const;
