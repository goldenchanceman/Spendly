import type { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { createTransactionSchema, transactionQuerySchema, updateTransactionSchema } from "../schemas/transaction.schema";
import { serializeTransaction } from "../utils/serialize-transaction";
export async function getTransactions(req:Request,res:Response,next:NextFunction) { try {
 const q=transactionQuerySchema.parse(req.query);
 const where:Prisma.TransactionWhereInput={...(q.type?{type:q.type}:{}),...(q.category?{category:q.category}:{}),...(q.search?{OR:[{title:{contains:q.search,mode:"insensitive"}},{description:{contains:q.search,mode:"insensitive"}}]}:{}),...(q.from||q.to?{date:{...(q.from?{gte:q.from}:{}),...(q.to?{lte:q.to}:{})}}:{})};
 const rows=await prisma.transaction.findMany({where,orderBy:{date:q.sort}}); res.json({data:rows.map(serializeTransaction),count:rows.length});
 } catch(e){next(e);} }
export async function getTransactionById(req:Request,res:Response,next:NextFunction){try{const row=await prisma.transaction.findUnique({where:{id:req.params.id}});if(!row)return res.status(404).json({error:"Transaction not found"});res.json({data:serializeTransaction(row)});}catch(e){next(e);}}
export async function createTransaction(req:Request,res:Response,next:NextFunction){try{const input=createTransactionSchema.parse(req.body);const row=await prisma.transaction.create({data:{...input,amount:new Prisma.Decimal(input.amount),description:input.description||null}});res.status(201).json({data:serializeTransaction(row)});}catch(e){next(e);}}
export async function updateTransaction(req:Request,res:Response,next:NextFunction){try{const input=updateTransactionSchema.parse(req.body);const row=await prisma.transaction.update({where:{id:req.params.id},data:{...input,...(input.amount!==undefined?{amount:new Prisma.Decimal(input.amount)}:{})}});res.json({data:serializeTransaction(row)});}catch(e){next(e);}}
export async function deleteTransaction(req:Request,res:Response,next:NextFunction){try{await prisma.transaction.delete({where:{id:req.params.id}});res.json({message:"Transaction deleted successfully"});}catch(e){next(e);}}