import {z} from 'zod'
import {civicSchema} from '../domain/civic'
import {sentenceSchema} from '../domain/sentence'
import {openDB} from 'idb'
import {findings,orderIds} from '../domain/content'
const caseId=z.string().regex(/^([AB][1-7][1-4]|C[1-7])$/)
const scoreSchema=z.object({heat:z.number().int().min(0).max(100),tp:z.number().int().nonnegative(),streak:z.number().int().min(0).max(2),previous:z.string().nullable(),counts:z.record(z.string(),z.number().int().nonnegative())})
const receiptSchema=z.object({
 sentence:sentenceSchema.optional(),id:z.string(),prank:z.enum(['Hit','Miss','Skip']).nullable().optional(),caseId,finding:z.enum(findings),orderId:z.enum(orderIds),key:z.string(),target:z.string(),
 instruction:z.string(),gag:z.string(),reply:z.string(),heat:z.number().int().min(0).max(100),riot:z.boolean(),gain:z.number().int().nonnegative(),
 terms:z.object({format:z.number().optional(),counter:z.number().optional(),cross:z.number().optional(),order:z.number(),fit:z.number(),prank:z.number(),law:z.number(),brink:z.number(),streak:z.number()}),next:scoreSchema.extend({previous:z.string()})
})
export const saveSchema=z.object({
 arenaMode:z.boolean().optional(),quickRun:z.boolean().optional(),
 version:z.literal(1),wig:z.enum(['clean','jelly']).optional(),ending:z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)]).optional(),archive:z.object({challengeAwards:z.array(z.string().max(40)).max(1000).optional(),challengeEntries:z.array(z.object({id:z.string(),at:z.number().int().nonnegative(),tp:z.number().int().nonnegative(),order:z.enum(orderIds),finding:z.enum(findings),heat:z.number().int().min(0).max(100)})).max(2000).optional(),secret:z.enum(['release','fine','appoint']).optional(),equipped:z.enum(['plain','silver','gold','jelly','royal']).optional(),seen:z.record(z.string(),z.number().int().nonnegative()),postcards:z.array(z.number().int().min(0).max(3)),best:z.number().int().nonnegative(),weeks:z.number().int().nonnegative(),riots:z.number().int().nonnegative()}).optional(),answer:z.enum(['honour','tear']).optional(),screen:z.enum(['hearing','folders','ending','riot','statute','trial','disposition']).optional(),lawBook:z.object({chosen:z.array(z.number().int().min(0).max(11)).max(6),invoked:z.boolean()}).optional(),riot:z.object({bossMoveUsed:z.boolean().optional(),recessUsed:z.boolean().optional(),inRecess:z.boolean().optional(),curtain:z.number().int().min(0).max(2).optional(),sceneryUsed:z.boolean().optional(),boss:z.number().int().min(0).max(4).optional(),charge:z.number().int().min(0).max(3).optional(),assists:z.number().int().min(0).max(1).optional(),shield:z.boolean().optional(),slams:z.number().int().min(0).max(10).optional(),lanes:z.array(z.number().int().min(0).max(2)).length(10),beat:z.number().int().min(0).max(10),hits:z.number().int().min(0).max(10),combo:z.number().int().min(0).max(10),paused:z.boolean(),done:z.boolean()}).optional(),campaign:z.object({run:z.number().int().positive(),day:z.number().int().min(1).max(7),slot:z.union([z.literal(0),z.literal(1),z.literal(2)]),seen:z.record(z.string(),z.number().int().nonnegative()),seed:z.number().int().nonnegative(),offers:z.array(caseId).min(1).max(2)}).optional(),revision:z.number().int().nonnegative(),
 settings:z.object({guide:z.boolean().optional(),reduced:z.boolean(),large:z.boolean(),untimed:z.boolean(),sound:z.boolean().default(false),volume:z.number().min(0).max(1).optional(),fast:z.boolean().optional(),music:z.boolean().optional(),voice:z.boolean().optional(),musicLevel:z.number().min(0).max(1).optional(),voiceLevel:z.number().min(0).max(1).optional()}),
 progress:z.object({civic:civicSchema.optional(),reviews:z.array(z.object({receiptId:z.string().max(100),choice:z.enum(['uphold','relief'])})).max(21).optional(),format:z.boolean().optional(),cross:z.boolean().optional(),petitions:z.array(z.object({day:z.number().int().min(2).max(7),choice:z.enum(['relief','enforce']),name:z.string().max(200),order:z.enum(orderIds)})).max(6).optional(),caseId:z.string().regex(/^([AB][1-7][1-4]|C[1-7])$/),phase:z.enum(['claim','defence','exhibit','question','reply','verdict','filed']),pressed:z.boolean().default(false),inspected:z.boolean().optional(),prank:z.enum(['Hit','Miss','Skip']).nullable().default(null),reply:z.string().max(600).default(''),score:scoreSchema,receipts:z.array(receiptSchema).max(21)})
})
export type Save=z.infer<typeof saveSchema>
export function parseSave(raw:unknown):Save{return saveSchema.parse(raw)}
export async function loadSave():Promise<Save|undefined>{
 const db=await openDB('your-dishonor',1,{upgrade(db){db.createObjectStore('saves')}})
 try{const raw=await db.get('saves','active');return raw===undefined?undefined:parseSave(raw)}finally{db.close()}
}
export async function writeSave(save:Save,expectedRevision:number|null):Promise<void>{
 const valid=parseSave(save)
 const db=await openDB('your-dishonor',1,{upgrade(db){db.createObjectStore('saves')}})
 try{
  const tx=db.transaction('saves','readwrite')
  const old=await tx.store.get('active')
  if((old===undefined?null:parseSave(old).revision)!==expectedRevision){tx.abort();await tx.done.catch(()=>{});throw new Error('This court record changed in another tab.')}
  await tx.store.put(valid,'active');await tx.done
 }finally{db.close()}
}
export function exportSave(save:Save){return JSON.stringify(parseSave(save),null,2)}
export function importSave(text:string){if(text.length>1_000_000)throw new Error('Save is too large');return parseSave(JSON.parse(text))}
