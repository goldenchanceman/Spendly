import type { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
export async function getDashboardSummary(_req:Request,res:Response,next:NextFunction){try{
 const [inc,exp,count,groups]=await Promise.all([prisma.transaction.aggregate({where:{type:"INCOME"},_sum:{amount:true}}),prisma.transaction.aggregate({where:{type:"EXPENSE"},_sum:{amount:true}}),prisma.transaction.count(),prisma.transaction.groupBy({by:["category"],where:{type:"EXPENSE"},_sum:{amount:true},orderBy:{_sum:{amount:"desc"}}})]);
 const income=Number(inc._sum.amount??new Prisma.Decimal(0)),expenses=Number(exp._sum.amount??new Prisma.Decimal(0));
 res.json({data:{income,expenses,balance:income-expenses,transactionCount:count,expensesByCategory:groups.map(g=>({category:g.category,amount:Number(g._sum.amount??0)}))}});
 }catch(e){next(e);}}