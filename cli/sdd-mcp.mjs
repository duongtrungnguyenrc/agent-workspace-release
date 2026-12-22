#!/usr/bin/env node
import{dirname as Sf,join as Nf}from"node:path";import{createHash as qd}from"node:crypto";function er(e){return Array.isArray(e)?`[${e.map(er).join(",")}]`:e!==null&&typeof e=="object"?`{${Object.keys(e).filter(t=>e[t]!==void 0).sort().map(t=>`${JSON.stringify(t)}:${er(e[t])}`).join(",")}}`:JSON.stringify(e)}function O(e){return qd("sha256").update(er(e)).digest("hex")}function fs(e,t){let n=new Set(e.rules.filter(({severity:i})=>i==="required").map(({id:i})=>i)),o=e.repositories.filter(({id:i})=>t.repositories.includes(i)).map(({technologyProfile:i})=>i);return e.invariants.map(i=>{let s=[[i.scope?.workItems,[t.workItem],"Work Item"],[i.scope?.repositories,t.repositories,"repository"],[i.scope?.modules,t.modules,"module"],[i.scope?.technologyProfiles,o,"technology profile"]],r=s.find(([f,l])=>f&&l.length&&!f.some(u=>l.includes(u))),a=s.find(([f,l])=>f&&!l.length),d=r?"not_applicable":a?"undetermined":"applicable",c=r?`The ${r[2]} scope does not match`:a?`The ${a[2]} scope could not be determined from the project graph`:i.scope?"The current Work Item and its visible graph match the configured scope":"Applies across this project";return{invariant:{id:i.id,revision:e.revision,contentHash:O(i)},statement:i.statement,severity:i.rules.some(f=>n.has(f))?"required":"advisory",...i.owner&&{owner:i.owner},...i.rationale&&{rationale:i.rationale},...i.verificationMethod&&{verificationMethod:i.verificationMethod},...i.waiverMaxHours&&{waiverMaxHours:i.waiverMaxHours},...i.knowledge&&{knowledge:i.knowledge},applicability:d,reason:c,state:r?"not_applicable":"unknown"}})}function tr(e,t,n=[]){let o=t.invariantChecks??[];return new Map(o.map(s=>[s.invariant.id,s])).size!==o.length||o.some(s=>!(e??[]).some(r=>r.applicability==="applicable"&&O(r.invariant)===O(s.invariant)))?!1:nr(e,t,n).every(({severity:s,state:r})=>s!=="required"||["passed","not_applicable","waived"].includes(r))}function nr(e,t,n=[]){let o=new Map;for(let i of t.invariantChecks??[]){let s=i.invariant.id;o.set(s,o.has(s)?void 0:i)}return(e??[]).map(i=>{let s=o.get(i.invariant.id),r=i.applicability==="applicable"&&t.trust==="trusted_executor"&&!!s&&!!i.verificationMethod&&s.method===i.verificationMethod&&s.invariant.revision===i.invariant.revision&&s.invariant.contentHash===i.invariant.contentHash,a=r&&s.result!=="inconclusive"?s.result:i.state,d=t.trust==="trusted_executor"&&i.applicability==="applicable"&&a!=="passed"&&n.find(c=>O(c.invariant)===O(i.invariant));return{invariant:i.invariant,severity:i.severity,state:d?"waived":a,...r&&{evidenceId:t.id},...d&&{waiver:{id:d.id,approver:d.approver,rationale:d.rationale,expiresAt:d.expiresAt}}}})}import{z as ge}from"zod";import{z as L}from"zod";var _=L.string().regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/),Yt=L.int().positive(),Ve=L.string().regex(/^[a-f0-9]{64}$/),St=L.iso.datetime({offset:!0}),Ee=L.string().trim().min(1),v=L.strictObject({id:_,revision:Yt,contentHash:Ve}),jf=L.strictObject({limit:L.int().min(1).max(100).default(25),cursor:Ee.optional()}),li=L.strictObject({code:L.enum(["invalid_input","unauthenticated","forbidden","not_found","conflict","internal"]),message:Ee,details:L.array(L.strictObject({path:L.array(L.union([L.string(),L.int()])),message:Ee})).optional(),correlationId:_}),Df=L.strictObject({schemaVersion:L.literal(0),id:_,type:_,occurredAt:St,correlationId:_,subject:v,payload:L.record(L.string(),L.json())}),ft=L.strictObject({schemaVersion:L.literal(0),ref:v,origin:L.enum(["issue_tracker","repository","mcp","api","skill","document","user"]),locator:Ee,provider:_.optional(),externalKey:Ee.optional(),title:Ee.optional(),upstreamRevision:Ee.optional(),fetchedAt:St,permissionScope:L.array(_)}),pi=L.strictObject({snapshot:v,locator:Ee}),ir=L.enum(["current","stale","restricted","unknown"]),zd=L.enum(["active","superseded","archived"]),Kd=L.enum(["intent","implementation","verification"]),ms=L.enum(["confirmed","derived","inferred","unverified","rejected"]),Vt=L.strictObject({schemaVersion:L.literal(0),ref:v,kind:_,name:Ee}),_s={schemaVersion:L.literal(0),ref:v,subject:v,truthDomain:Kd,epistemicStatus:ms,lifecycle:zd,freshness:ir,scope:L.array(_),validFrom:St.optional(),validUntil:St.optional(),provenance:L.array(pi).min(1),supersedes:v.optional()},Nt=L.union([L.boolean(),L.number(),L.string().min(1).max(2e3)]),ue=L.strictObject({..._s,statement:Ee,comparison:L.strictObject({key:_.max(160),basis:_.max(160),value:Nt}).optional(),resolutionRationale:Ee.max(4e3).optional()}),rr=L.strictObject({..._s,predicate:_,object:v,origin:L.enum(["explicit","source_derived","rule_derived","ai_inferred"])}),Cf=ue.omit({epistemicStatus:!0,lifecycle:!0,freshness:!0,resolutionRationale:!0}).strict(),et=L.strictObject({schemaVersion:L.literal(0),ref:v,claim:v,relation:L.enum(["supports","refutes","contextual"]),provenance:pi,observedAt:St,freshness:ir}),or=L.strictObject({title:Ee,description:Ee,sources:L.array(v).default([])}),$f=L.strictObject({schemaVersion:L.literal(0),kind:L.literal("source_ticket"),provider:_,externalKey:Ee,url:L.url(),snapshot:v}),mt=L.strictObject({schemaVersion:L.literal(0),kind:L.literal("agent_ticket"),ref:v,workItem:v,solution:Ee,citations:L.array(pi),repositoryObservations:L.array(v),graphReferences:L.array(v),assumptions:L.array(Ee),conflicts:L.array(Ee),risks:L.array(Ee),acceptanceCriteria:L.array(Ee).min(1),verificationPlan:L.array(Ee).min(1),executionPlan:L.array(Ee).min(1)}),Rt=L.strictObject({schemaVersion:L.literal(0),kind:L.literal("executable_ticket"),ref:v,approvedAgentTicket:v,approverId:_,approvedAt:St,policy:v,configuration:v}),Xd=L.strictObject({kind:L.literal("claim_refuted_by_evidence"),severity:L.literal("blocking"),status:L.literal("detected"),claim:v,evidence:v}),Bd=L.strictObject({kind:L.literal("incompatible_claim_values"),severity:L.literal("blocking"),status:L.literal("detected"),classification:L.enum(["intent_intent","intent_implementation","implementation_implementation"]),claim:v,conflictingClaim:v,key:_,basis:_,value:Nt,conflictingValue:Nt}),sr=L.discriminatedUnion("kind",[Xd,Bd]),En=L.strictObject({ref:v,citations:L.array(pi).min(1),relationshipPath:L.array(v),selectionReason:L.enum(["constraint","dependency","relationship","decision","claim","historical"]).optional(),summary:L.strictObject({kind:L.string().min(1).max(64),name:Ee.optional(),statement:Ee.optional(),epistemicStatus:ms.optional(),freshness:ir.optional()}).optional()}),Jd=L.strictObject({invariant:v,statement:Ee,severity:L.enum(["required","advisory"]),owner:_.optional(),rationale:Ee.optional(),verificationMethod:_.optional(),waiverMaxHours:L.int().positive().optional(),knowledge:v.optional(),applicability:L.enum(["applicable","undetermined","not_applicable"]),reason:Ee,state:L.enum(["unknown","not_applicable"])}),Ie=L.strictObject({schemaVersion:L.literal(0),ref:v,workItem:v,configuration:v.optional(),mandatory:L.array(En),relevant:L.array(En),historical:L.array(En),suggestions:L.array(En).optional(),potentialConflicts:L.array(En.extend({conflict:sr.optional()})),missing:L.array(Ee),staleWarnings:L.array(L.strictObject({ref:v,kind:L.string().min(1).max(64),reason:Ee,freshness:L.literal("stale")})).max(50).optional(),invariantMatrix:L.array(Jd).max(100).optional(),reanalysisInputs:L.discriminatedUnion("state",[L.strictObject({state:L.literal("archived"),format:L.int().positive(),asOf:St,graphHash:Ve}),L.strictObject({state:L.literal("capture_limit")})]).optional()}),Mf=L.strictObject({schemaVersion:L.literal(0),id:_,bundle:v,runId:_,startedAt:St}),Gd=L.strictObject({to:_,condition:Ee.max(512).optional()}),Yd=L.discriminatedUnion("kind",[L.strictObject({kind:L.literal("automatic")}),L.strictObject({kind:L.literal("human_review"),assignee:_.optional(),deadlineMs:L.int().min(1e3).max(720*60*60*1e3).optional()}),L.strictObject({kind:L.literal("effect"),capability:_,requiresApproval:_,idempotencyKey:_,evidence:L.array(_).min(1).max(20)})]),Vd=L.enum(["space_search","space_get","space_neighbors","space_brief","space_rules_for","artifact_get","evidence_get"]),Qd=L.strictObject({id:_,action:_,inputs:L.record(L.string(),L.json()).optional(),outputs:L.array(_).max(50).optional(),knowledgeTools:L.array(Vd).max(7).optional(),consumes:L.array(L.strictObject({step:_,output:_})).max(50).optional(),control:Yd.optional(),terminal:L.enum(["succeeded","failed","held"]).optional(),timeoutMs:L.int().min(1).max(36e5).optional(),retry:L.strictObject({attempts:L.int().min(1).max(10),delayMs:L.int().min(0).max(3e5)}).optional(),transitions:L.array(Gd).max(20).default([])}),vn=L.strictObject({schemaVersion:L.literal(0),id:_,revision:Yt,start:_,steps:L.array(Qd).min(1).max(128)}).superRefine((e,t)=>{let n=new Set;e.steps.forEach((o,i)=>{n.has(o.id)&&t.addIssue({code:"custom",path:["steps",i,"id"],message:"Duplicate step ID"}),n.add(o.id)}),n.has(e.start)||t.addIssue({code:"custom",path:["start"],message:"Unknown start step"}),e.steps.forEach((o,i)=>{o.transitions.forEach((s,r)=>{n.has(s.to)||t.addIssue({code:"custom",path:["steps",i,"transitions",r,"to"],message:"Unknown transition target"})})})}),yn=L.strictObject({decision:L.literal("approve"),reviewed:v});import{z as _e}from"zod";var kt=_e.string().max(240).refine(e=>e==="."||e.split("/").every(t=>/^[A-Za-z0-9_.-]+$/.test(t)&&t!=="."&&t!==".."),"Use a repository-relative path"),ar=_e.enum(["block","warn","off"]),Qt=_e.string().trim().min(1).max(500),gs=_.max(200),hs=_e.discriminatedUnion("kind",[_e.strictObject({id:_,kind:_e.literal("path"),enforcement:ar,forbiddenPaths:_e.array(kt.refine(e=>e!==".")).min(1).max(100)}),_e.strictObject({id:_,kind:_e.literal("command"),enforcement:ar,program:_,args:_e.array(_e.string().max(1024).refine(e=>!e.includes("\0"))).max(40),cwd:kt,timeoutMs:_e.int().min(10).max(12e4),report:_e.literal("test-cases").optional(),expectedTestIds:_e.array(Qt).min(1).max(1e3).optional(),tdd:_e.strictObject({criterionId:_,testId:Qt,expectedRedAssertion:gs.optional(),testFiles:_e.array(kt.refine(e=>e!==".")).min(1).max(100)}).optional()}).refine(e=>!e.expectedTestIds||e.report==="test-cases"&&new Set(e.expectedTestIds).size===e.expectedTestIds.length,"Expected test IDs require a test-cases report and must be unique").refine(e=>!e.tdd||e.report==="test-cases"&&e.enforcement==="block","TDD requires blocking per-test verification")]),ws=_e.strictObject({path:kt.optional(),line:_e.int().positive().optional(),message:_e.string().trim().min(1).max(1e3),remediation:_e.string().trim().min(1).max(1e3).optional()}),Hf=_e.strictObject({passed:_e.boolean(),findings:_e.array(ws).max(100)}),ks=_e.array(_e.discriminatedUnion("outcome",[_e.strictObject({id:Qt,outcome:_e.enum(["passed","skipped"])}),_e.strictObject({id:Qt,outcome:_e.literal("failed"),failure:_e.enum(["assertion","runner"]),assertionId:gs.optional()})])).max(1e3).refine(e=>new Set(e.map(({id:t})=>t)).size===e.length,"Test case IDs must be unique"),Es=_e.strictObject({cases:ks}),Zd=ws.extend({check:_,severity:_e.enum(["block","warn"])}),ui=_e.strictObject({id:_,enforcement:ar,outcome:_e.enum(["passed","failed","inconclusive","skipped"]),diagnostic:_.optional(),findings:_e.array(Zd).max(100),cases:ks.optional(),verification:v,rules:_e.array(v).max(100)});import{z as fi}from"zod";var cr=fi.strictObject({phase:fi.enum(["red","green","refactor"]),sourceSnapshot:Ve,testFingerprint:Ve,report:Es}),dr=fi.strictObject({criterionId:_,testId:Qt,runs:fi.tuple([cr,cr,cr])}).superRefine(({testId:e,runs:[t,n,o]},i)=>{let s=["red","green","refactor"],r=[t,n,o];for(let[a,d]of r.entries()){let c=d.report.cases.find(({id:u})=>u===e),f=d.report.cases.every(({id:u,outcome:p})=>u===e||p==="passed"),l=a===0?c?.outcome==="failed"&&c.failure==="assertion":c?.outcome==="passed";(d.phase!==s[a]||!f||!l)&&i.addIssue({code:"custom",path:["runs",a],message:`Invalid ${s[a]} result for the selected test`}),d.testFingerprint!==t.testFingerprint&&i.addIssue({code:"custom",path:["runs",a,"testFingerprint"],message:"Test inputs changed since Red"})}n.sourceSnapshot===t.sourceSnapshot&&i.addIssue({code:"custom",path:["runs",1,"sourceSnapshot"],message:"Green must identify the implementation snapshot"})}),Xf=dr.superRefine(({runs:e},t)=>{let n=new Set(e[0].report.cases.map(({id:o})=>o));for(let[o,{report:i}]of e.entries())(i.cases.length!==n.size||i.cases.some(({id:s})=>!n.has(s)))&&t.addIssue({code:"custom",path:["runs",o,"report","cases"],message:"Selected test cases changed since Red"})});var lr=ge.strictObject({id:_,kind:ge.enum(["source_snapshot","context_bundle","agent_ticket","executable_ticket","execution_log","test_report","diff","git_delivery"]),mediaType:ge.enum(["application/json","text/plain","text/x-diff","application/octet-stream"]),runId:_,step:ge.int().positive(),source:v.optional()}),Zt=ge.string().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/),Be=ge.strictObject({repository:_,commit:Zt,baseCommit:Zt.optional(),diffHash:Ve,contextBundle:v,executable:v.optional(),environment:_}),Tn=ge.strictObject({id:_,artifact:v,binding:Be,method:_,result:ge.enum(["passed","failed","inconclusive"]),trust:ge.enum(["agent_reported","trusted_executor"]),invariantChecks:ge.array(ge.strictObject({invariant:v,method:_,result:ge.enum(["passed","failed","inconclusive"])})).max(100).optional()}),Sn=lr.extend({ref:v,producer:_,leaseId:_.optional(),size:ge.int().nonnegative(),createdAt:ge.iso.datetime()}),Et=Tn.extend({producer:_,leaseId:_.optional(),workflow:v,configuration:v,observedAt:ge.iso.datetime()}),vs=ge.strictObject({schemaVersion:ge.literal(0),evidenceId:_,executor:_,runId:_,step:ge.int().positive(),configuration:v,binding:Be,result:Tn.shape.result,checks:ge.array(ui).min(1).max(16),invariantChecks:Tn.shape.invariantChecks,tddCycles:ge.array(dr.safeExtend({check:_,valid:ge.literal(!0),snapshots:ge.array(ge.strictObject({baseCommit:Zt,commit:Zt,diffHash:Ve})).length(3)})).max(16).optional()}),el=ge.strictObject({implementation:_,intent:v}),ys=ge.array(el).max(100).refine(e=>new Set(e.map(({implementation:t,intent:n})=>JSON.stringify([t,n.id,n.revision,n.contentHash]))).size===e.length,"Implementation associations must be unique"),Qf=ge.strictObject({repository:_,commit:Zt,verificationEvidence:_,implementations:ys.default([])}),pr=ge.strictObject({schemaVersion:ge.literal(0),runId:_,workItem:v,configuration:v,verificationEvidence:_,binding:Be.extend({baseCommit:Zt,executable:v}),branch:ge.string().min(1).max(1024).nullable(),paths:ge.array(ge.string().min(1)).max(500),implementations:ys.optional()}),Zf=ge.strictObject({artifact:v,delivery:pr,graph:ge.strictObject({source:v,touches:ge.array(v).max(101),implements:ge.array(v).max(100).optional()}).optional()}),Nn=ge.strictObject({id:_,binding:Be,workflow:v,configuration:v});import{createHash as tl,randomUUID as nl}from"node:crypto";import{closeSync as ur,constants as fr,fsyncSync as Ts,fstatSync as il,linkSync as rl,mkdirSync as ol,openSync as mr,readFileSync as sl,realpathSync as al,unlinkSync as cl,writeFileSync as dl}from"node:fs";import{join as Ss}from"node:path";var Rn=8*1024*1024;function en(e){return tl("sha256").update(e).digest("hex")}function _r(e){ol(e,{mode:448,recursive:!0});let t=al(e);function n(i){if(!/^[0-9a-f]{64}$/.test(i))throw new Error("Invalid artifact hash");return Ss(t,i)}function o(i){let s=mr(n(i),fr.O_RDONLY|fr.O_NOFOLLOW|fr.O_NONBLOCK);try{let r=il(s);if(!r.isFile()||r.size>Rn)throw new Error("Artifact blob is invalid");let a=sl(s);if(a.byteLength>Rn||en(a)!==i)throw new Error("Artifact content hash does not match");return a}finally{ur(s)}}return{put(i){if(i.byteLength>Rn)throw new Error("Artifact exceeds the size limit");let s=en(i),r=n(s),a=Ss(t,`.upload-${nl()}`),d=mr(a,"wx",384);try{dl(d,i),Ts(d);try{if(rl(a,r),process.platform!=="win32"){let c=mr(t,"r");try{Ts(c)}finally{ur(c)}}}catch(c){if(c.code!=="EEXIST")throw c;o(s)}}finally{ur(d),cl(a)}return s},read:o}}import{z as bs}from"zod";import{z as gr}from"zod";var Ns=gr.enum(["human","agent","service","runner"]),$t=gr.enum(["viewer","developer","approver","project_admin","space_admin"]),Rs=gr.enum(["project.read","proposal.prepare","ticket.approve","knowledge.confirm","policy.configure","identity.manage","connector.configure","workflow.start","workflow.execute","evidence.verify","invariant.waive","delivery.approve"]),ll={viewer:new Set(["project.read"]),developer:new Set(["project.read","proposal.prepare","workflow.start"]),approver:new Set(["project.read","ticket.approve","knowledge.confirm","delivery.approve"]),project_admin:new Set(["project.read","policy.configure","invariant.waive","identity.manage","connector.configure"]),space_admin:new Set(["project.read","policy.configure","invariant.waive","identity.manage","connector.configure"])},pl={agent:new Set(["project.read","proposal.prepare"]),service:new Set(["project.read"]),runner:new Set(["project.read","workflow.execute","evidence.verify"])};function mi(e,t){return ll[e].has(t)}function _i(e,t){return pl[e].has(t)}var ul=bs.strictObject({id:_,policy:v,configuration:v}),fl=bs.strictObject({id:_,kind:Ns});function Je(e){let t=e.prepare(`
    INSERT INTO sdd_projects (id, policy, configuration) VALUES (?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET policy = excluded.policy, configuration = excluded.configuration
  `),n=e.prepare("INSERT INTO sdd_local_actors (id, kind) VALUES (?, ?)"),o=e.prepare("UPDATE sdd_local_actors SET disabled_at = ? WHERE id = ? AND disabled_at IS NULL"),i=e.prepare(`
    INSERT INTO sdd_project_memberships (project_id, actor_id, role)
    SELECT ?, id, ? FROM sdd_local_actors
    WHERE id = ? AND kind = 'human' AND disabled_at IS NULL
    ON CONFLICT(project_id, actor_id, role) DO NOTHING
  `),s=e.prepare("DELETE FROM sdd_project_memberships WHERE project_id = ? AND actor_id = ? AND role = ?"),r=e.prepare(`
    SELECT m.role, p.policy, p.configuration
    FROM sdd_project_memberships m
    JOIN sdd_local_actors a ON a.id = m.actor_id
    JOIN sdd_projects p ON p.id = m.project_id
    WHERE m.actor_id = ? AND m.project_id = ? AND a.kind = 'human' AND a.disabled_at IS NULL
  `);function a(c,f,l){let u=r.all(c,f).find(p=>{let m=$t.safeParse(p.role);return m.success&&mi(m.data,l)});if(u)return{policy:v.parse(JSON.parse(String(u.policy))),configuration:v.parse(JSON.parse(String(u.configuration)))}}return{approvalAuthority:{resolve:(c,f)=>a(c,f,"ticket.approve")},authorize:a,roles(c,f){return r.all(c,f).map(({role:l})=>$t.parse(l))},putProject(c){let f=ul.parse(c);t.run(f.id,JSON.stringify(f.policy),JSON.stringify(f.configuration))},createActor(c){let f=fl.parse(c);n.run(f.id,f.kind)},disableActor(c){o.run(new Date().toISOString(),_.parse(c))},grantRole(c,f,l){return i.run(_.parse(f),$t.parse(l),_.parse(c)).changes===1},revokeRole(c,f,l){return s.run(_.parse(f),_.parse(c),$t.parse(l)).changes===1}}}import{createHash as ml,randomBytes as _l,randomUUID as gl}from"node:crypto";import{z as bn}from"zod";var hr=bn.enum(["agent","service","runner"]),bt=bn.strictObject({id:_,kind:hr,credentialId:_}),wr=bn.array(Rs).min(1),hl=bn.strictObject({actorId:_,projectId:_,actions:wr,expiresAt:bn.iso.datetime({offset:!0})});function xs(e){return ml("sha256").update(e).digest("hex")}function xt(e){let t=e.prepare("SELECT kind FROM sdd_local_actors WHERE id = ? AND disabled_at IS NULL"),n=e.prepare(`
    INSERT INTO sdd_machine_credentials
      (id, token_hash, actor_id, project_id, actions, expires_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `),o=e.prepare(`
    SELECT c.id, c.actor_id, c.actions, a.kind
    FROM sdd_machine_credentials c
    JOIN sdd_local_actors a ON a.id = c.actor_id
    WHERE token_hash = ? AND project_id = ? AND revoked_at IS NULL
      AND expires_at > ? AND a.disabled_at IS NULL
  `),i=e.prepare(`
    UPDATE sdd_machine_credentials SET revoked_at = ?
    WHERE id = ? AND project_id = ? AND revoked_at IS NULL
  `),s=e.prepare(`
    SELECT c.actions, a.kind FROM sdd_machine_credentials c
    JOIN sdd_local_actors a ON a.id = c.actor_id
    WHERE c.id = ? AND c.actor_id = ? AND c.project_id = ? AND c.revoked_at IS NULL
      AND c.expires_at > ? AND a.disabled_at IS NULL
  `);return{issue(r){let a=hl.parse(r),d=[...new Set(a.actions)],c=hr.safeParse(t.get(a.actorId)?.kind);if(!c.success||d.some(p=>!_i(c.data,p)))throw new Error("Requested scope exceeds the machine actor's authority");let f=new Date(a.expiresAt);if(!Number.isFinite(f.getTime())||f.getTime()<=Date.now())throw new Error("Credential expiry must be in the future");let l=gl(),u=_l(32).toString("base64url");return n.run(l,xs(u),a.actorId,a.projectId,JSON.stringify(d),f.toISOString()),{id:l,token:u}},authenticate(r,a,d){if(!/^[\w-]{43}$/.test(r))return;let c=o.get(xs(r),a,new Date().toISOString());if(!c)return;let f=hr.parse(c.kind);if(!(!_i(f,d)||!wr.parse(JSON.parse(String(c.actions))).includes(d)))return{id:String(c.actor_id),kind:f,credentialId:String(c.id)}},revoke(r,a){return i.run(new Date().toISOString(),_.parse(r),_.parse(a)).changes===1},canAct(r,a,d){let c=s.get(r.credentialId,r.id,a,new Date().toISOString());return!!c&&c.kind===r.kind&&_i(r.kind,d)&&wr.parse(JSON.parse(String(c.actions))).includes(d)}}}import{z as Ol}from"zod";import{Environment as wl}from"@marcbachmann/cel-js";import{z as tn}from"zod";var kr=tn.strictObject({approvalAccepted:tn.boolean(),changesRequested:tn.boolean(),verificationPassed:tn.boolean(),contextReady:tn.boolean(),contextConflicted:tn.boolean().default(!1)}),kl=new Set([...Object.keys(kr.shape),"true","false"]),As=new wl({limits:{maxAstNodes:64,maxDepth:12,maxCallArguments:0}});for(let e of Object.keys(kr.shape))As.registerVariable(e,"bool");function gi(e){if(!e.length||e.length>512||!/^[A-Za-z()&|!=\s]+$/.test(e)||(e.match(/[A-Za-z]+/g)??[]).some(o=>!kl.has(o)))throw new Error("Use only workflow flags and boolean CEL operators");let t=As.parse(e),n=t.check();if(!n.valid||n.type!=="bool")throw new Error("Workflow transition must be a valid boolean CEL expression");return o=>t(kr.parse(o))===!0}function Er(e,t){return t.issues.map(({path:n,code:o,message:i})=>({file:e,path:n.map(s=>typeof s=="symbol"?String(s):s),message:o==="unrecognized_keys"?"Unsupported configuration field":i}))}function xn(e,t,n){let o=new Set,i=[t];for(let s of i)if(!(o.has(s)||s===n)){o.add(s);for(let r of e.get(s)?.transitions??[])i.push(r.to)}return o}function Os(e,t){let n=vn.safeParse(t);if(!n.success)return{diagnostics:Er(e,n.error)};let o=n.data,i=new Map(o.steps.map(d=>[d.id,d])),s=xn(i,o.start),r=[],a=(d,c)=>r.push({file:e,path:d,message:c});return o.steps.forEach((d,c)=>{let f=["steps",c];s.has(d.id)||a([...f,"id"],"Unreachable workflow step"),[...xn(i,d.id)].some(u=>!i.get(u)?.transitions.length)||a([...f,"transitions"],"Step needs a path to a terminal state"),d.outputs&&new Set(d.outputs).size!==d.outputs.length&&a([...f,"outputs"],"Duplicate workflow output"),d.terminal&&(d.transitions.length||d.control)&&a([...f,"terminal"],"Terminal steps cannot have transitions or execution controls");let l=new Set;d.transitions.forEach((u,p)=>{let m=[...f,"transitions",p];if(l.has(u.condition)&&a(m,"Duplicate transition condition"),l.add(u.condition),u.condition===void 0){p!==d.transitions.length-1&&a(m,"Unconditional fallback must be last");return}try{gi(u.condition)}catch{a([...m,"condition"],"Invalid or unsupported boolean CEL expression")}});for(let[u,p]of(d.consumes??[]).entries()){let m=i.get(p.step);p.step===d.id||!m?.outputs?.includes(p.output)?a([...f,"consumes",u],"Unknown output of a preceding step"):xn(i,o.start,p.step).has(d.id)&&a([...f,"consumes",u],"The output must be available on every path to this step")}if(d.control?.kind==="effect"){let u=d.control.requiresApproval,p=i.get(u),m=p?.transitions.some(h=>h.condition==="approvalAccepted"),g=xn(i,o.start,u).has(d.id)||p?.transitions.some(h=>h.condition!=="approvalAccepted"&&xn(i,h.to,u).has(d.id));(!m||p?.control?.kind!=="human_review"||g)&&a([...f,"control","requiresApproval"],"Effect needs a human approval on every path")}}),r.length?{diagnostics:r}:{diagnostics:r,compiled:{definition:o,ref:{id:o.id,revision:o.revision,contentHash:O(o)}}}}import{z as te}from"zod";import{z as Ge}from"zod";var At=Ge.strictObject({minimumScore:Ge.int().min(0).max(100),maxCandidates:Ge.int().min(1).max(20)}),Ls={ref:v,ruleVersion:_,sensitivity:At,rankScore:Ge.int().min(0).max(100),subject:v,claim:v,claimStatus:ue.shape.epistemicStatus,scope:Ge.array(_),citations:ue.shape.provenance,relationshipPath:Ge.array(v)},vr=Ge.discriminatedUnion("kind",[Ge.strictObject({...Ls,kind:Ge.literal("incompatible_claim_values"),classification:Ge.enum(["intent_intent","intent_implementation","implementation_implementation"]),conflictingClaim:v,conflictingStatus:ue.shape.epistemicStatus,key:_,basis:_,value:Nt,conflictingValue:Nt}),Ge.strictObject({...Ls,kind:Ge.literal("claim_refuted_by_evidence"),classification:Ge.literal("claim_evidence"),evidence:v})]),Is=Ge.strictObject({sensitivity:At,candidates:Ge.array(vr).max(20)});var yr=te.string().trim().min(1).max(240),El=te.strictObject({id:_,path:kt,technologyProfile:_,modulePaths:te.array(te.strictObject({module:_,path:kt})).max(100).optional()}),vl=te.strictObject({id:_,languages:te.array(_).max(20),verification:te.array(hs).min(1).max(16).refine(e=>new Set(e.map(({id:t})=>t)).size===e.length,"Duplicate verification check ID").optional()}),yl=te.strictObject({id:_,artifact:te.enum(["source_ticket","agent_ticket","executable_ticket"]),initialState:_,states:te.array(_).min(1).max(40),workflow:_.optional()}),Tl=te.strictObject({id:_,file:kt.refine(e=>/^workflows\/.+\.(?:yaml|yml)$/i.test(e),"Use a YAML file under workflows/")}),Sl=te.strictObject({id:_,description:yr,ticketTypes:te.array(_).min(1).max(40),severity:te.enum(["advisory","required"])}),Nl=te.strictObject({id:_,statement:yr,rules:te.array(_).min(1).max(40),owner:_.optional(),rationale:te.string().trim().min(1).max(4e3).optional(),verificationMethod:_.optional(),waiverMaxHours:te.int().positive().optional(),knowledge:v.optional(),scope:te.strictObject({repositories:te.array(_).min(1).max(32).optional(),modules:te.array(_).min(1).max(100).optional(),technologyProfiles:te.array(_).min(1).max(32).optional(),workItems:te.array(_).min(1).max(100).optional()}).optional()}),Rl=te.strictObject({id:_,kind:te.literal("mcp"),transport:te.literal("streamable_http"),endpoint:te.url().refine(e=>{let t=new URL(e);return!t.username&&!t.password&&!t.search&&!t.hash&&(t.protocol==="https:"||t.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(t.hostname))},"Use HTTPS or a loopback HTTP endpoint without inline credentials, query, or fragment"),readOnly:te.literal(!0),credentialRef:_.optional(),scope:te.array(_).max(40)}),bl=te.strictObject({id:_,kind:te.enum(["read","execute","deliver"]),approvalRequired:te.boolean(),actions:te.array(_).min(1).max(64).optional(),repositories:te.array(_).min(1).max(32).optional(),deliveryPaths:te.array(kt).max(100).optional()}),Tr=te.strictObject({schemaVersion:te.literal(0),revision:Yt,project:te.strictObject({id:_,name:yr}),repositories:te.array(El).min(1).max(32),technologyProfiles:te.array(vl).min(1).max(32),ticketTypes:te.array(yl).min(1).max(32),workflows:te.array(Tl).min(1).max(32),rules:te.array(Sl).max(100).default([]),invariants:te.array(Nl).max(100).default([]),connectors:te.array(Rl).max(32).default([]),sourceChangeReviewer:_.optional(),conflictSensitivity:At.optional(),policy:te.strictObject({id:_,capabilities:te.array(bl).max(100)}),retrieval:te.strictObject({maxDepth:te.int().min(1).max(10),maxResults:te.int().min(1).max(500),includeInferred:te.boolean().default(!1)})}),An=te.strictObject({manifest:Tr,workflows:te.array(te.strictObject({definition:vn,ref:v})),ref:v});var js=/(?:authorization|api[-_]?key|access[-_]?token|refresh[-_]?token|client[-_]?secret|credential(?![-_]?(?:ref|id))|password|private[-_]?key|cookie)/i,xl=/(?:\b(?:sk|rk|pk)-[A-Za-z0-9_-]{8,}\b|\bsddh_[A-Za-z0-9_-]{43}\b|\bBearer\s+[A-Za-z0-9._~+/=-]+)/gi,Al=new Set;function On(e){return!e||typeof e!="object"?!1:Array.isArray(e)?e.some(On):Object.entries(e).some(([t,n])=>js.test(t)||On(n))}function Ne(e){if(Array.isArray(e))return e.map(Ne);if(typeof e=="string"){let t=e.replace(xl,"[REDACTED]");for(let n of Al)t=t.split(n).join("[REDACTED]");return t}return!e||typeof e!="object"?e:Object.fromEntries(Object.entries(e).map(([t,n])=>[t,js.test(t)?"[REDACTED]":Ne(n)]))}var hi="project.yaml";function Ds(e){let t=n=>typeof n=="string"?n!==Ne(n)||/-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_)[A-Za-z0-9_]{12,}/.test(n):!!n&&typeof n=="object"&&Object.values(n).some(t);return On(e)||t(e)}function Cs(e){if(Ds(e))return{diagnostics:[{file:hi,path:[],message:"Keep secrets in the local vault and use credential references"}]};let t=Tr.safeParse(e);return t.success?{manifest:t.data,diagnostics:[]}:{diagnostics:Er(hi,t.error)}}function Sr(e,t){let n=Cs(e),o=[...n.diagnostics],i=n.manifest;if(!i)return{diagnostics:o};let s=(y,b)=>o.push({file:hi,path:y,message:b});function r(y,b){let w=new Set;return y.forEach(({id:I},M)=>{w.has(I)&&s([b,M,"id"],"Duplicate ID"),w.add(I)}),w}let a=r(i.repositories,"repositories"),d=r(i.technologyProfiles,"technologyProfiles"),c=r(i.ticketTypes,"ticketTypes"),f=r(i.workflows,"workflows"),l=r(i.rules,"rules");r(i.invariants,"invariants"),r(i.connectors,"connectors");let u=new Map(i.policy.capabilities.map(y=>[y.id,y]));u.size!==i.policy.capabilities.length&&s(["policy","capabilities"],"Duplicate capability ID"),i.repositories.forEach((y,b)=>{d.has(y.technologyProfile)||s(["repositories",b,"technologyProfile"],"Unknown technology profile")}),i.ticketTypes.forEach((y,b)=>{y.states.includes(y.initialState)||s(["ticketTypes",b,"initialState"],"Unknown initial state"),new Set(y.states).size!==y.states.length&&s(["ticketTypes",b,"states"],"Duplicate state"),y.workflow&&!f.has(y.workflow)&&s(["ticketTypes",b,"workflow"],"Unknown workflow")}),i.rules.forEach((y,b)=>y.ticketTypes.forEach((w,I)=>{c.has(w)||s(["rules",b,"ticketTypes",I],"Unknown ticket type")})),i.invariants.forEach((y,b)=>{y.rules.forEach((w,I)=>{l.has(w)||s(["invariants",b,"rules",I],"Unknown rule")}),y.scope?.repositories?.forEach((w,I)=>{a.has(w)||s(["invariants",b,"scope","repositories",I],"Unknown repository")}),y.scope?.technologyProfiles?.forEach((w,I)=>{d.has(w)||s(["invariants",b,"scope","technologyProfiles",I],"Unknown technology profile")})}),i.policy.capabilities.forEach((y,b)=>{for(let[w,I]of(y.repositories??[]).entries())a.has(I)||s(["policy","capabilities",b,"repositories",w],"Unknown repository");y.kind!=="deliver"&&(y.deliveryPaths||y.repositories)&&s(["policy","capabilities",b],"Delivery scope is only available to delivery capabilities"),y.kind!=="read"&&!y.approvalRequired&&s(["policy","capabilities",b,"approvalRequired"],"Execution and delivery capabilities require approval")});let p=[],m=new Set;if(i.workflows.forEach(({id:y,file:b},w)=>{if(m.has(b)&&s(["workflows",w,"file"],"Duplicate workflow file"),m.add(b),!t.has(b)){s(["workflows",w,"file"],"Referenced workflow is unavailable");return}let I=t.get(b);if(Ds(I)){o.push({file:b,path:[],message:"Keep secrets in the local vault and use credential references"});return}let{compiled:M,diagnostics:$}=Os(b,I);o.push(...$),M&&(M.definition.id!==y&&s(["workflows",w,"id"],"Manifest ID must match the workflow ID"),M.definition.steps.forEach((j,W)=>{if(j.control?.kind==="effect"){let k=u.get(j.control.capability);(!k||k.kind==="read"||!k.approvalRequired)&&o.push({file:b,path:["steps",W,"control","capability"],message:"Effect requires a declared approval-gated capability"}),k?.actions&&!k.actions.includes(j.action)&&o.push({file:b,path:["steps",W,"action"],message:"Action is outside the capability executor allow-list"})}}),p.push(M))}),o.length)return{diagnostics:o};let g={manifest:i,workflows:p};return{bundle:{...g,ref:{id:i.project.id,revision:i.revision,contentHash:O(g)}},diagnostics:o}}function $s(e,t,n){e.exec(`BEGIN ${t}`);try{let o=n();return e.exec("COMMIT"),o}catch(o){throw e.exec("ROLLBACK"),o}}function ae(e,t){return $s(e,"IMMEDIATE",t)}function Re(e,t){return $s(e,"DEFERRED",t)}function nn(e,t){return e.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function ct(e){let t=Je(e),n=e.prepare(`
    SELECT content_hash, document FROM sdd_config_revisions
    WHERE project_id = ? AND revision = ?
  `),o=e.prepare("SELECT MAX(revision) AS revision FROM sdd_config_revisions WHERE project_id = ?"),i=e.prepare(`
    INSERT INTO sdd_config_revisions
      (project_id, revision, content_hash, document, actor_id, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `),s=e.prepare(`
    SELECT content_hash FROM sdd_workflow_definitions
    WHERE project_id = ? AND workflow_id = ? AND revision = ?
  `),r=e.prepare(`
    INSERT INTO sdd_workflow_definitions (project_id, workflow_id, revision, content_hash)
    VALUES (?, ?, ?, ?)
  `),a=e.prepare("UPDATE sdd_projects SET configuration = ?, policy = ? WHERE id = ?"),d=e.prepare("SELECT configuration, policy FROM sdd_projects WHERE id = ?"),c=e.prepare(`
    INSERT INTO sdd_config_activations
      (project_id, config_revision, config_hash, previous_ref, operation, actor_id, occurred_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);function f(p,m){let g=t.authorize(_.parse(p),m,"policy.configure");if(!g)throw new Error("Project configuration management requires an authorized human administrator");return g}function l(p){let m=p.manifest.policy;return{id:m.id,revision:p.ref.revision,contentHash:O(m)}}function u(p){let m=n.get(p.id,p.revision);if(m?.content_hash===p.contentHash)try{let g=An.parse(JSON.parse(String(m.document))),{ref:h,...y}=g;return nn(h,p)&&y.manifest.project.id===p.id&&y.manifest.revision===p.revision&&O(y)===p.contentHash?g:void 0}catch(g){if(g instanceof SyntaxError||g instanceof Ol.ZodError)return;throw g}}return{stage(p,m){let g=An.parse(m),h=g.manifest,y=new Map(g.workflows.map(({definition:I})=>[I.id,I])),b=new Map(h.workflows.map(({id:I,file:M})=>[M,y.get(I)])),{bundle:w}=Sr(h,b);if(!w||!nn(g.ref,w.ref)||O(g.workflows)!==O(w.workflows))throw new Error("Project configuration is invalid or its content hash does not match");return ae(e,()=>{let I=w.ref;if(f(p,I.id),n.get(I.id,I.revision)?.content_hash===I.contentHash){if(u(I))return I;throw new Error("Project configuration is invalid or its content hash does not match")}if(I.revision<=Number(o.get(I.id)?.revision??0))throw new Error("Configuration revision must advance for changed content");for(let{ref:$}of w.workflows){let j=s.get(I.id,$.id,$.revision);if(j&&j.content_hash!==$.contentHash)throw new Error("A workflow revision cannot be reused for changed content");j||r.run(I.id,$.id,$.revision,$.contentHash)}return i.run(I.id,I.revision,I.contentHash,JSON.stringify(w),p,new Date().toISOString()),I})},activate(p,m,g){let h=v.parse(m),y=v.parse(g);return ae(e,()=>{let{configuration:b,policy:w}=f(p,h.id),I=u(h);if(!I)throw new Error("Only a staged, validated configuration can be activated");let M=l(I);if(nn(h,b)&&nn(M,w))return h;if(!nn(y,b))throw new Error("Active configuration has changed");return a.run(JSON.stringify(h),JSON.stringify(M),h.id),c.run(h.id,h.revision,h.contentHash,JSON.stringify(b),h.revision<b.revision?"rollback":"activate",p,new Date().toISOString()),h})},get(p){return u(v.parse(p))},getActive(p){let m=d.get(_.parse(p));if(!m)return;let g=v.parse(JSON.parse(String(m.configuration))),h=g.id===p?u(g):void 0,y=v.safeParse(JSON.parse(String(m.policy)));return h&&y.success&&nn(y.data,l(h))?h:void 0}}}function _t(e,t){return`
    NOT EXISTS (
      SELECT 1 FROM json_each(${e}.document, '$.permissionScope') required
      WHERE required.value NOT IN (SELECT value FROM json_each(${t}))
    )
    AND NOT EXISTS (
      SELECT 1 FROM sdd_source_snapshots newer
      WHERE newer.project_id = ${e}.project_id
        AND newer.source_id = ${e}.source_id AND newer.revision > ${e}.revision
    )
    AND NOT EXISTS (
      SELECT 1 FROM sdd_source_refreshes refresh
      WHERE refresh.project_id = ${e}.project_id
        AND refresh.source_id = ${e}.source_id AND refresh.restricted = 1
    )`}function tt(e,t){return`
    NOT EXISTS (
      SELECT 1 FROM json_each(${e}.document, '$.sources') ref
      WHERE NOT EXISTS (
        SELECT 1 FROM sdd_source_snapshots source
        WHERE source.project_id = ${e}.project_id
          AND source.source_id = json_extract(ref.value, '$.id')
          AND source.revision = json_extract(ref.value, '$.revision')
          AND source.content_hash = json_extract(ref.value, '$.contentHash')
          AND ${_t("source",t)}
      )
    )`}function Nr(e){return`
    json_array_length(${e}.document, '$.permissionScope') = 0
    AND EXISTS (
      SELECT 1 FROM sdd_source_snapshots current
      WHERE current.project_id = ${e}.project_id AND current.source_id = ${e}.source_id
        AND ${_t("current","'[]'")}
    )`}var gt=`
  a.lifecycle = 'active'
  AND json_extract(a.document, '$.freshness') = 'current'
  AND json_extract(a.document, '$.epistemicStatus') <> 'rejected'
  AND ($truthDomain IS NULL OR json_extract(a.document, '$.truthDomain') = $truthDomain)
  AND coalesce(julianday(json_extract(a.document, '$.validFrom')), -1) <= julianday($now)
  AND coalesce(julianday(json_extract(a.document, '$.validUntil')), 1e10) > julianday($now)
  AND NOT EXISTS (
    SELECT 1 FROM json_each(a.document, '$.scope') required
    WHERE required.value NOT IN (SELECT value FROM json_each($scopes))
  )
  AND EXISTS (
    SELECT 1 FROM sdd_knowledge_entity_revisions entity
    WHERE entity.project_id = a.project_id AND entity.entity_id = a.subject_id
      AND entity.revision = a.subject_revision
      AND entity.revision = (
        SELECT max(newer.revision) FROM sdd_knowledge_entity_revisions newer
        WHERE newer.project_id = entity.project_id AND newer.entity_id = entity.entity_id
      )
      AND ${tt("entity","$scopes")}
  )
  AND NOT EXISTS (
    SELECT 1 FROM sdd_knowledge_citations citation
    JOIN sdd_source_snapshots source ON source.project_id = citation.project_id
      AND source.source_id = citation.source_id AND source.revision = citation.source_revision
      AND source.content_hash = citation.source_hash
    WHERE citation.project_id = a.project_id AND citation.assertion_id = a.assertion_id
      AND citation.assertion_revision = a.revision AND NOT (${_t("source","$scopes")})
  )`,Ln=`
  EXISTS (
    SELECT 1 FROM sdd_source_snapshots source
    WHERE source.project_id = evidence.project_id AND source.source_id = evidence.source_id
      AND source.revision = evidence.source_revision AND source.content_hash = evidence.source_hash
      AND ${_t("source","$scopes")}
  )
  AND json_extract(evidence.document, '$.freshness') = 'current'
  AND evidence.revision = (
    SELECT max(newer.revision) FROM sdd_knowledge_evidence_refs newer
    WHERE newer.project_id = evidence.project_id AND newer.evidence_id = evidence.evidence_id
  )`;function We(e){let t=e.prepare(`
    INSERT INTO sdd_source_snapshots
      (project_id, source_id, revision, content_hash, document)
    VALUES (?, ?, ?, ?, ?)
  `),n=e.prepare(`
    SELECT document FROM sdd_source_snapshots
    WHERE project_id = ? AND source_id = ? AND revision = ? AND content_hash = ?
  `),o=e.prepare(`
    SELECT 1 FROM sdd_source_snapshots s
    WHERE project_id = ? AND source_id = ? AND revision = ? AND content_hash = ?
      AND ${_t("s","?")}
  `),i=e.prepare(`
    SELECT 1 FROM sdd_source_snapshots historic
    WHERE historic.project_id = ? AND historic.source_id = ?
      AND historic.revision = ? AND historic.content_hash = ?
      AND ${Nr("historic")}
  `),s=e.prepare(`
    SELECT 1 FROM sdd_knowledge_assertions
    WHERE project_id = ? AND assertion_id = ? AND revision = ? AND content_hash = ?
      AND kind = 'claim'
  `),r=e.prepare(`
    INSERT INTO sdd_knowledge_evidence_refs
      (project_id, evidence_id, revision, claim_id, claim_revision, claim_hash,
       source_id, source_revision, source_hash, document)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),a=e.prepare(`
    SELECT document FROM sdd_knowledge_evidence_refs
    WHERE project_id = ? AND claim_id = ? AND claim_revision = ? AND claim_hash = ?
    ORDER BY evidence_id, revision
  `),d=e.prepare(`
    SELECT document FROM sdd_knowledge_evidence_refs
    WHERE project_id = ? AND evidence_id = ? AND revision = ?
      AND json_extract(document, '$.ref.contentHash') = ?
  `);return{addSnapshot(c,f){let l=ft.parse(f);return t.run(_.parse(c),l.ref.id,l.ref.revision,l.ref.contentHash,JSON.stringify(l)),l},getSnapshot(c,f){let l=v.parse(f),u=n.get(c,l.id,l.revision,l.contentHash);return u&&ft.parse(JSON.parse(String(u.document)))},isCurrentVisible(c,f,l=[]){return!!o.get(c,f.id,f.revision,f.contentHash,JSON.stringify(l))},isPublicHistory(c,f){return!!i.get(c,f.id,f.revision,f.contentHash)},linkEvidence(c,f){let l=_.parse(c),u=et.parse(f),p=u.claim,m=u.provenance.snapshot;return ae(e,()=>{if(!s.get(l,p.id,p.revision,p.contentHash))throw new Error("Evidence must link to an exact claim revision in this project");return r.run(l,u.ref.id,u.ref.revision,p.id,p.revision,p.contentHash,m.id,m.revision,m.contentHash,JSON.stringify(u)),u})},getEvidence(c,f){let l=d.get(c,f.id,f.revision,f.contentHash);return l&&et.parse(JSON.parse(String(l.document)))},evidenceForClaim(c,f){let l=v.parse(f);return a.all(c,l.id,l.revision,l.contentHash).map(u=>et.parse(JSON.parse(String(u.document))))}}}import{z as ce}from"zod";var rn=ce.record(_,ce.json()),wi=ce.strictObject({projectId:_,workflowId:_,workItem:v,requestId:_}),on=ce.strictObject({runId:_,step:ce.int().positive(),version:ce.int().positive()}),Ll=ce.strictObject({conflict:v,reviewedClaim:v.optional(),value:Nt.optional(),statement:ce.string().trim().min(1).max(2e4),rationale:ce.string().trim().min(1).max(4e3)}),In=ce.strictObject({checkpoint:on,requestId:_,reviewedContext:v,conflict:v,disposition:ce.enum(["confirm","dismiss"]),rationale:ce.string().trim().min(1).max(4e3)}),ki=ce.strictObject({context:v,conflict:v,configuration:v,ruleVersion:_,classification:ce.enum(["intent_intent","intent_implementation","implementation_implementation","claim_evidence"]),severity:ce.enum(["blocking","advisory"]),claim:v,conflictingClaim:v.optional(),evidence:v.optional(),sources:ce.array(v),ranking:ce.strictObject({sensitivity:At,rankScore:ce.int().min(0).max(100),scope:ce.array(_),subject:v,relationshipPath:ce.array(v)}).optional(),disposition:ce.enum(["confirm","dismiss","resolve"]),rationale:ce.string()}),Ei=ce.strictObject({checkpoint:on,requestId:_,decision:ce.enum(["approve","changes_requested","reject"]),outputs:rn.default({}),executableTicket:v.optional(),reviewedDraft:v.optional(),reviewedContext:v.optional(),rationale:ce.string().trim().min(1).max(4e3).optional(),conflictResolution:Ll.optional()}),Ms=ce.strictObject({runId:_,leaseId:_,requestId:_,result:ce.discriminatedUnion("kind",[ce.strictObject({kind:ce.literal("success"),outputs:rn.default({}),verificationEvidence:_.optional(),deliveryArtifact:v.optional(),discovery:Ie.omit({ref:!0}).optional()}),ce.strictObject({kind:ce.literal("failure"),code:ce.enum(["executor_failed","executor_timeout","executor_unavailable","effect_authorization_failed"])})])}),dt=ce.strictObject({id:_,projectId:_,actorId:_,workflow:v,configuration:v,policy:v,workItem:v,state:ce.enum(["queued","running","waiting_human","held","succeeded","failed","cancelled"]),step:_,ordinal:ce.int().positive(),version:ce.int().positive(),attempt:ce.int().nonnegative()}),Us=ce.strictObject({run:dt,events:ce.array(ce.strictObject({sequence:ce.int().positive(),ordinal:ce.int().positive(),version:ce.int().positive(),type:_,actorId:_.nullable(),occurredAt:ce.iso.datetime(),payload:ce.record(ce.string(),ce.json())})).max(100)});import{z as Fr}from"zod";import{z as B}from"zod";var Rr=B.enum(["work_item","source_ticket","source_artifact","agent_ticket","executable_ticket","requirement","decision","invariant","specification","repository","module","component","api","dependency","evidence"]),De=Vt.extend({kind:Rr,description:B.string().trim().min(1).max(2e4).optional(),sources:B.array(v).max(100).optional()}),Mt=B.enum(["derived_from","relates_to","implements","depends_on","constrained_by","supersedes","touches","child_of"]),Ae=rr.extend({predicate:Mt}),br=B.strictObject({start:_,predicates:B.array(Mt).min(1),scopes:B.array(_).default([]),depth:B.int().min(1).max(10).default(2),limit:B.int().min(1).max(500).default(100),includeInferred:B.boolean().default(!1),direction:B.enum(["outgoing","incoming","both"]).default("outgoing"),includeNodes:B.boolean().default(!1),asOf:B.iso.datetime({offset:!0}).optional()}),sn=B.strictObject({query:B.string().trim().min(1).max(240),kind:Rr.optional(),limit:B.int().min(1).max(100).default(25)}),Il=sn.extend({limit:B.string().regex(/^\d+$/).transform(Number).pipe(B.int().min(1).max(100)).optional()}),an=br.omit({scopes:!0}),xr=B.array(De.omit({description:!0,sources:!0})).max(100),Fs=B.strictObject({nodes:De.array(),relationships:Ae.array()}),Ar=B.strictObject({truncated:B.boolean(),nodes:xr.element.array().max(1001).optional(),matches:B.array(B.strictObject({relationship:Ae,path:B.array(v).min(1).max(10)})).max(500)}),Ws=B.enum(["entity","claim","source","evidence"]),jn=B.strictObject({recordType:Ws,ref:v}),Ut=sn.extend({recordType:Ws.optional(),matchMode:B.enum(["all","any","auto"]).default("all"),truthDomain:ue.shape.truthDomain.optional(),offset:B.int().nonnegative().max(1e4).default(0),graph:an.omit({asOf:!0,direction:!0,includeNodes:!0}).optional()}),Or=B.strictObject({nextOffset:B.int().nonnegative().nullable(),relaxedMatch:B.boolean().optional(),truncated:B.boolean().optional(),staleWarnings:B.array(B.strictObject({ref:v,kind:B.string().min(1).max(64),name:B.string().optional(),reason:B.string(),freshness:B.literal("stale")})).max(25).optional(),graph:Ar.optional(),blockingConflicts:Ie.shape.potentialConflicts.max(50).optional(),conflictsTruncated:B.boolean().optional(),matches:B.array(B.strictObject({rank:B.enum(["exact_id","exact_title","title_prefix","full_text","graph"]),related:B.strictObject({path:B.array(v).min(1).max(10),predicate:Mt,trust:B.enum(["confirmed","derived","inferred"]),required:B.boolean()}).optional(),snippet:B.string(),subjectId:_.optional(),record:B.discriminatedUnion("type",[B.strictObject({type:B.literal("entity"),entity:De}),B.strictObject({type:B.literal("claim"),claim:ue,evidence:B.array(et).max(100),evidenceTruncated:B.boolean()}),B.strictObject({type:B.literal("source"),source:ft}),B.strictObject({type:B.literal("evidence"),evidence:et})])})).max(100)}),Dn=B.strictObject({id:_,reviewed:v.optional(),proposal:ue.omit({ref:!0,supersedes:!0,resolutionRationale:!0,epistemicStatus:!0,lifecycle:!0,freshness:!0,scope:!0})}),Cn=B.discriminatedUnion("operation",[B.strictObject({operation:B.literal("link"),id:_,reviewed:v.optional(),subject:v,decision:v,provenance:Ae.shape.provenance.max(30)}),B.strictObject({operation:B.literal("archive"),reviewed:v})]),$n=B.strictObject({id:_.optional(),subject:v,statement:B.string().trim().min(1).max(4e3),truthDomain:ue.shape.truthDomain,comparison:ue.shape.comparison,provenance:ue.shape.provenance.max(30),ticketId:B.int().positive().optional(),commitHash:B.string().trim().min(7).max(64).optional()}),Mn=B.strictObject({id:_.optional(),subject:v,object:v,predicate:Mt,truthDomain:rr.shape.truthDomain,provenance:Ae.shape.provenance.max(30),ticketId:B.int().positive().optional(),commitHash:B.string().trim().min(7).max(64).optional()}),Lr=B.discriminatedUnion("kind",[B.strictObject({kind:B.literal("claim"),claim:ue}),B.strictObject({kind:B.literal("relationship"),relationship:Ae})]),Hs=B.strictObject({proposals:B.array(Lr).max(200)}),Un=B.strictObject({reviewed:v,decision:B.enum(["confirm","reject"])});var Ir=new Set(["repository","module","component","api"]),Ps=new Set(["requirement","decision","invariant","specification"]),jl=new Set(["source_artifact","source_ticket"]),Ks=new Set(["work_item","agent_ticket","executable_ticket"]),qs=new Set([...Ir,...Ks,"dependency"]),Dl={derived_from:(e,t)=>jl.has(t),relates_to:()=>!0,implements:(e,t)=>Ir.has(e)&&Ps.has(t),depends_on:(e,t)=>qs.has(e)&&qs.has(t),constrained_by:(e,t)=>t==="invariant"||t==="decision",supersedes:(e,t)=>e===t&&Ps.has(e),touches:(e,t)=>Ks.has(e)&&Ir.has(t),child_of:(e,t)=>e==="work_item"&&t==="work_item"};function jr(e,t,n){if(e.epistemicStatus==="confirmed"&&(t.kind!=="human"||!n))return"Confirmed knowledge requires an authorized human decision";if(e.validFrom&&e.validUntil&&Date.parse(e.validFrom)>=Date.parse(e.validUntil))return"Validity must end after it begins"}function zs(e,t){return e.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function Xs(e,t,n,o,i,s,r){let a=jr(t,i,s);if(a)return a;if(n.projectId!==e||o.projectId!==e)return"Relationship endpoints must belong to the same project";if(!zs(t.subject,n.entity.ref)||!zs(t.object,o.entity.ref))return"Relationship endpoints do not match the pinned entity revisions";if(t.subject.id===t.object.id)return"A relationship requires distinct entities";if(!Dl[t.predicate](n.entity.kind,o.entity.kind))return"Relationship predicate does not support these endpoint types";if(t.predicate==="depends_on"||t.predicate==="supersedes"||t.predicate==="child_of"){let d=new Set,c=[t.object.id];for(let f=0;f<c.length;f+=1){let l=c[f];if(l===t.subject.id)return"Relationship would introduce a cycle";if(!d.has(l)){d.add(l);for(let u of r(l))c.push(u)}}}}var Cl=De.omit({ref:!0}).extend({id:_}),$l=De.pick({name:!0});function ze(e){let t=We(e),n=e.prepare(`
    INSERT INTO sdd_knowledge_entities (project_id, entity_id, kind) VALUES (?, ?, ?)
  `),o=e.prepare(`
    INSERT INTO sdd_knowledge_entity_revisions
      (project_id, entity_id, revision, content_hash, created_at, document)
    VALUES (?, ?, ?, ?, ?, ?)
  `),i=e.prepare(`
    SELECT document FROM sdd_knowledge_entity_revisions
    WHERE project_id = ? AND entity_id = ? ORDER BY revision DESC LIMIT 1
  `),s=e.prepare(`
    SELECT document FROM sdd_knowledge_entity_revisions
    WHERE project_id = ? AND entity_id = ? AND revision = ? AND content_hash = ?
  `),r=e.prepare(`
    SELECT r.document FROM sdd_knowledge_entities e
    JOIN sdd_knowledge_entity_revisions r
      ON r.project_id = e.project_id AND r.entity_id = e.entity_id
    WHERE e.project_id = ? AND (? IS NULL OR e.kind = ?)
      AND r.revision = (
        SELECT MAX(revision) FROM sdd_knowledge_entity_revisions
        WHERE project_id = e.project_id AND entity_id = e.entity_id
      )
      AND instr(lower(json_extract(r.document, '$.name')), lower(?)) > 0
      AND ${tt("r","'[]'")}
    ORDER BY json_extract(r.document, '$.name') COLLATE NOCASE, e.entity_id
    LIMIT ?
  `);function a(c,f,l){let{schemaVersion:u,kind:p,name:m,description:g,sources:h}=l,y={schemaVersion:u,kind:p,name:m,...g!==void 0&&{description:g},...h!==void 0&&{sources:h},ref:f},b=De.parse({...y,ref:{...f,contentHash:O(y)}});return o.run(c,b.ref.id,b.ref.revision,b.ref.contentHash,new Date().toISOString(),JSON.stringify(b)),b}function d(c,f){let{id:l,...u}=Cl.parse(f),p=_.parse(c);if(u.sources?.some(m=>!t.getSnapshot(p,m)))throw new Error("Knowledge entity source revision is unavailable in this project");return n.run(p,l,u.kind),a(p,{id:l,revision:1},u)}return{createInSnapshot:d,create(c,f){return ae(e,()=>d(c,f))},revise(c,f,l){let u=_.parse(c),p=v.parse(f),m=$l.parse(l);return ae(e,()=>{let g=i.get(u,p.id);if(!g)return;let h=De.parse(JSON.parse(String(g.document)));if(!(h.ref.revision!==p.revision||h.ref.contentHash!==p.contentHash))return a(u,{id:p.id,revision:p.revision+1},{...h,...m})})},get(c,f){let l=i.get(c,f);return l&&De.parse(JSON.parse(String(l.document)))},getRevision(c,f){let{id:l,revision:u,contentHash:p}=v.parse(f),m=s.get(c,l,u,p);return m&&De.parse(JSON.parse(String(m.document)))},search(c,f){let{query:l,kind:u,limit:p}=sn.parse(f);return r.all(_.parse(c),u??null,u??null,l,p).map(({document:m})=>De.parse(JSON.parse(String(m))))}}}import{z as ye}from"zod";var Bs=ye.strictObject({kind:ye.literal("context"),runId:_,workItem:v,context:v,configuration:v.optional(),affected:v,relationshipPath:ye.array(v).max(10)}),Js=ye.discriminatedUnion("kind",[ye.strictObject({kind:ye.literal("entity"),ref:v,entityKind:ye.enum(["work_item","decision","invariant"]),assertion:v.optional(),pinnedSource:v}),Bs.extend({pinnedSource:v})]),Cr=ye.strictObject({id:_,before:v,after:v,detectedAt:ye.iso.datetime(),reviewer:_.optional(),impacts:ye.array(Js).max(100),impactsTruncated:ye.boolean()}),Fn=Cr.omit({impacts:!0}).extend({kind:ye.literal("decision"),subject:v,impacts:ye.array(Bs).max(100)}),vi=Fn.extend({kind:ye.literal("decision_link"),subject:v,decision:v,before:v.optional(),lifecycle:ye.enum(["active","superseded","archived"])}),Wn=ye.strictObject({after:v,decision:ye.enum(["reviewed","dismissed"]),rationale:ye.string().trim().min(1).max(4e3)}),Dr={canReview:ye.boolean(),resolution:Wn.extend({reviewer:_,reviewedAt:ye.iso.datetime()}).optional()},Hn=ye.union([Cr.extend(Dr),Fn.extend({...Dr,previousDecision:ue.shape.statement,replacementDecision:ue.shape.statement}),vi.extend(Dr)]),Gs=ye.strictObject({changes:ye.array(Hn).max(50),hasMore:ye.boolean()}),Ys=ye.enum(["all","reviewable","open","resolved"]),Vs=ye.strictObject({pending:ye.int().nonnegative()});var Qs="deterministic-claims-v1";function Zs(e,t){return e.prepare(`
    SELECT a.document AS claim, evidence.document AS evidence
      ${t?", CASE json_extract(a.document, '$.epistemicStatus') WHEN 'inferred' THEN 75 ELSE 60 END AS rank_score":""}
    FROM sdd_knowledge_assertions a
    JOIN sdd_knowledge_evidence_refs evidence ON evidence.project_id = a.project_id
      AND evidence.claim_id = a.assertion_id AND evidence.claim_revision = a.revision
      AND evidence.claim_hash = a.content_hash
    WHERE a.project_id = $project AND a.kind = 'claim'
      AND a.subject_id IN (SELECT value FROM json_each($subjects))
      AND a.revision = (
        SELECT max(other.revision) FROM sdd_knowledge_assertions other
        WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
      )
      AND json_extract(a.document, '$.epistemicStatus') IN (
        ${t?"'inferred', 'unverified'":"'confirmed', 'derived'"}
      )
      AND json_extract(evidence.document, '$.relation') = 'refutes'
      AND ${gt} AND ${Ln}
    ORDER BY ${t?"rank_score DESC,":""} a.assertion_id, evidence.evidence_id
    LIMIT $limit
  `)}function ea(e,t){return e.prepare(`
    WITH applicable AS MATERIALIZED (
      SELECT a.assertion_id, a.subject_id, a.document,
        json_extract(a.document, '$.truthDomain') AS domain,
        json_extract(a.document, '$.epistemicStatus') AS status,
        CASE json_extract(a.document, '$.epistemicStatus')
          WHEN 'confirmed' THEN 100 WHEN 'derived' THEN 90
          WHEN 'inferred' THEN 75 ELSE 60 END AS trust_score,
        json_extract(a.document, '$.comparison.key') AS fact_key,
        json_extract(a.document, '$.comparison.basis') AS basis,
        a.document -> '$.comparison.value' AS value
      FROM sdd_knowledge_assertions a
      WHERE a.project_id = $project AND a.kind = 'claim'
        AND a.subject_id IN (SELECT value FROM json_each($subjects))
        AND json_extract(a.document, '$.epistemicStatus') IN (
          ${t?"'confirmed', 'derived', 'inferred', 'unverified'":"'confirmed'"}
        )
        AND json_extract(a.document, '$.truthDomain') IN ('intent', 'implementation')
        AND json_type(a.document, '$.comparison') = 'object'
        AND a.revision = (
          SELECT max(newer.revision) FROM sdd_knowledge_assertions newer
          WHERE newer.project_id = a.project_id AND newer.assertion_id = a.assertion_id
        )
        AND ${gt}
    )
    SELECT first.document AS claim, second.document AS conflicting
      ${t?`, min(first.trust_score, second.trust_score) -
        CASE WHEN first.status <> 'confirmed' AND second.status <> 'confirmed' THEN 10 ELSE 0 END AS rank_score`:""}
    FROM applicable first
    JOIN applicable second ON first.subject_id = second.subject_id
      AND first.fact_key = second.fact_key AND first.basis = second.basis
      AND ((first.domain = second.domain AND first.assertion_id < second.assertion_id)
        OR (first.domain = 'implementation' AND second.domain = 'intent'))
      AND first.value <> second.value
    WHERE ${t?"(first.status <> 'confirmed' OR second.status <> 'confirmed') AND":""} NOT EXISTS (
      SELECT value FROM json_each(first.document, '$.scope')
      EXCEPT SELECT value FROM json_each(second.document, '$.scope')
    ) AND NOT EXISTS (
      SELECT value FROM json_each(second.document, '$.scope')
      EXCEPT SELECT value FROM json_each(first.document, '$.scope')
    )
    ORDER BY ${t?"rank_score DESC,":""} first.assertion_id, second.assertion_id
    LIMIT $limit
  `)}function ta(e,t){return e.truthDomain!==t.truthDomain?"intent_implementation":e.truthDomain==="intent"?"intent_intent":"implementation_implementation"}function yi(e){let t=Zs(e,!1),n=ea(e,!1);return(o,i,s,r,a=[])=>{let d={$project:o,$subjects:JSON.stringify([...i.keys()]),$now:s,$scopes:JSON.stringify(a),$truthDomain:null,$limit:r};function c(l,u,p){let m=sr.parse(l),g=O(m);return{ref:{id:`conflict-${g}`,revision:1,contentHash:g},citations:u,relationshipPath:i.get(p)??[],conflict:m}}let f=t.all(d).map(l=>{let u=ue.parse(JSON.parse(String(l.claim))),p=et.parse(JSON.parse(String(l.evidence)));return c({kind:"claim_refuted_by_evidence",severity:"blocking",status:"detected",claim:u.ref,evidence:p.ref},[...u.provenance,p.provenance],u.subject.id)});if(f.length>=r)return f;for(let l of n.all({...d,$limit:r-f.length})){let u=ue.parse(JSON.parse(String(l.claim))),p=ue.parse(JSON.parse(String(l.conflicting)));!u.comparison||!p.comparison||f.push(c({kind:"incompatible_claim_values",severity:"blocking",status:"detected",classification:ta(u,p),claim:u.ref,conflictingClaim:p.ref,key:u.comparison.key,basis:u.comparison.basis,value:u.comparison.value,conflictingValue:p.comparison.value},[...u.provenance,...p.provenance],u.subject.id))}return f}}var Ml="advisory-claims-v1";function na(e){let t=Zs(e,!0),n=ea(e,!0);return(o,i,s,r,a=[])=>{let d={$project:o,$subjects:JSON.stringify([...i.keys()]),$now:s,$scopes:JSON.stringify(a),$truthDomain:null,$limit:r.maxCandidates};function c(u,p){return{ruleVersion:Ml,sensitivity:r,rankScore:p,subject:u.subject,claim:u.ref,claimStatus:u.epistemicStatus,scope:[...u.scope].sort(),relationshipPath:i.get(u.subject.id)??[]}}function f(u){let p=O(u);return vr.parse({...u,ref:{id:`candidate-${p}`,revision:1,contentHash:p}})}let l=t.all(d).map(u=>{let p=ue.parse(JSON.parse(String(u.claim))),m=et.parse(JSON.parse(String(u.evidence)));return f({...c(p,Number(u.rank_score)),kind:"claim_refuted_by_evidence",classification:"claim_evidence",evidence:m.ref,citations:[...p.provenance,m.provenance]})});for(let u of n.all(d)){let p=ue.parse(JSON.parse(String(u.claim))),m=ue.parse(JSON.parse(String(u.conflicting)));!p.comparison||!m.comparison||l.push(f({...c(p,Number(u.rank_score)),kind:"incompatible_claim_values",classification:ta(p,m),conflictingClaim:m.ref,conflictingStatus:m.epistemicStatus,key:p.comparison.key,basis:p.comparison.basis,value:p.comparison.value,conflictingValue:m.comparison.value,citations:[...p.provenance,...m.provenance]}))}return l.filter(({rankScore:u})=>u>=r.minimumScore).sort((u,p)=>p.rankScore-u.rankScore).slice(0,r.maxCandidates)}}function vt(e){let t=e.prepare(`SELECT e.document FROM sdd_knowledge_entity_revisions e
    WHERE e.project_id = $project AND e.entity_id = $start
      AND e.revision = (
        SELECT MAX(newer.revision) FROM sdd_knowledge_entity_revisions newer
        WHERE newer.project_id = e.project_id AND newer.entity_id = e.entity_id
      )
      AND ${tt("e","$scopes")}`),n=e.prepare(`
    SELECT e.document FROM sdd_knowledge_entity_revisions e
    WHERE e.project_id = $project AND NOT EXISTS (
      SELECT 1 FROM sdd_knowledge_entity_revisions newer
      WHERE newer.project_id = e.project_id AND newer.entity_id = e.entity_id AND newer.revision > e.revision
    )
    AND ${tt("e","'[]'")}
    ORDER BY e.entity_id
  `);function o(c){return e.prepare(`
    SELECT a.document FROM sdd_knowledge_assertions a
    WHERE a.project_id = $project AND a.kind = 'relationship'
      AND (${c})
      AND a.assertion_id NOT IN (SELECT value FROM json_each($seen))
      AND a.predicate IN (SELECT value FROM json_each($predicates))
      AND a.lifecycle = 'active'
      AND json_extract(a.document, '$.freshness') = 'current'
      AND (json_extract(a.document, '$.epistemicStatus') = 'confirmed'
        OR json_extract(a.document, '$.epistemicStatus') = 'derived'
        OR ($includeInferred = 1 AND json_extract(a.document, '$.epistemicStatus') = 'inferred'))
      AND (json_extract(a.document, '$.validFrom') IS NULL
        OR julianday(json_extract(a.document, '$.validFrom')) <= julianday($time))
      AND (json_extract(a.document, '$.validUntil') IS NULL
        OR julianday(json_extract(a.document, '$.validUntil')) > julianday($time))
      AND NOT EXISTS (
        SELECT 1 FROM json_each(a.document, '$.scope') required
        WHERE required.value NOT IN (SELECT value FROM json_each($scopes))
      )
      AND a.revision = (
        SELECT MAX(b.revision) FROM sdd_knowledge_assertions b
        WHERE b.project_id = a.project_id AND b.assertion_id = a.assertion_id
      )
      AND a.subject_revision = (
        SELECT MAX(e.revision) FROM sdd_knowledge_entity_revisions e
        WHERE e.project_id = a.project_id AND e.entity_id = a.subject_id
      )
      AND a.object_revision = (
        SELECT MAX(e.revision) FROM sdd_knowledge_entity_revisions e
        WHERE e.project_id = a.project_id AND e.entity_id = a.object_id
      )
      AND NOT EXISTS (
        SELECT 1 FROM sdd_knowledge_citations c
        JOIN sdd_source_snapshots s ON s.project_id = c.project_id
          AND s.source_id = c.source_id AND s.revision = c.source_revision
          AND s.content_hash = c.source_hash
        WHERE c.project_id = a.project_id AND c.assertion_id = a.assertion_id
          AND c.assertion_revision = a.revision
          AND NOT (${_t("s","$scopes")})
      )
      AND EXISTS (
        SELECT 1 FROM sdd_knowledge_entity_revisions object
        WHERE object.project_id = a.project_id AND object.entity_id = a.object_id
          AND object.revision = a.object_revision
          AND ${tt("object","$scopes")}
      )
      AND EXISTS (
        SELECT 1 FROM sdd_knowledge_entity_revisions subject
        WHERE subject.project_id = a.project_id AND subject.entity_id = a.subject_id
          AND subject.revision = a.subject_revision
          AND ${tt("subject","$scopes")}
      )
    ORDER BY a.predicate, a.object_id, a.assertion_id
    LIMIT $limit
    `)}let i={outgoing:o("a.subject_id = $node"),incoming:o("a.object_id = $node"),both:o("a.subject_id = $node OR a.object_id = $node")},s=o("1 = 1");function r(c,f){let l=JSON.stringify(f.predicates),u=JSON.stringify(f.scopes),p=f.asOf??new Date().toISOString(),m=[];if(!t.get({$project:c,$start:f.start,$scopes:u}))return{matches:m,truncated:!1};let g=new Set,h=new Set([f.start]),y=[{entityId:f.start,path:[]}];for(let{entityId:b,path:w}of y){if(w.length>=f.depth)continue;let I=i[f.direction].iterate({$project:c,$node:b,$seen:JSON.stringify([...g]),$predicates:l,$includeInferred:Number(f.includeInferred),$time:p,$scopes:u,$limit:f.limit-m.length+1});for(let{document:M}of I){if(m.length===f.limit)return{matches:m,truncated:!0};let $=Ae.parse(JSON.parse(String(M)));g.add($.ref.id);let j=[...w,$.ref];m.push({relationship:$,path:j});let W=$.subject.id===b?$.object.id:$.subject.id;h.has(W)||(h.add(W),y.push({entityId:W,path:j}))}}return{matches:m,truncated:!1}}function a(c,f){let l=_.parse(c),u=br.parse(f),p={...u,asOf:u.asOf??new Date().toISOString()},m=r(l,{...p,includeInferred:!1});function g(w){if(!p.includeNodes)return w;let I=new Set([p.start]);for(let{relationship:$}of w.matches)I.add($.subject.id),I.add($.object.id);let M=[...I].flatMap($=>{let j=t.get({$project:l,$start:$,$scopes:JSON.stringify(p.scopes)});if(!j)return[];let{schemaVersion:W,ref:k,name:S,kind:A}=De.parse(JSON.parse(String(j.document)));return[{schemaVersion:W,ref:k,name:S,kind:A}]});return{...w,nodes:M}}if(!p.includeInferred||m.truncated)return g(m);let h=r(l,p),y=new Set(m.matches.map(({relationship:w})=>w.ref.id)),b=[...m.matches,...h.matches.filter(({relationship:w})=>!y.has(w.ref.id))];return g({matches:b.slice(0,p.limit),truncated:h.truncated||b.length>p.limit})}function d(c,f,l){let u=_.parse(c),p=JSON.stringify(l.scopes??[]),m=l.asOf??new Date().toISOString(),g=JSON.stringify(l.outgoingPredicates),h=JSON.stringify(l.incomingPredicates),y=Math.max(1,Math.min(500,l.maxNodes)),b=Math.max(1,Math.min(10,l.maxDepth)),w=[];if(!t.get({$project:u,$start:f,$scopes:p}))return{matches:w,truncated:!1};let I=new Set,M=new Set([f]),$=[{entityId:f,path:[]}],j=!1,W=(k,S,A,C)=>{if(A==="outgoing"&&!l.outgoingPredicates.length||A==="incoming"&&!l.incomingPredicates.length)return;let F=Math.max(1,y-w.length+1),P=i[A].iterate({$project:u,$node:k,$seen:JSON.stringify([...I]),$predicates:C,$includeInferred:Number(l.includeInferred),$time:m,$scopes:p,$limit:F});for(let{document:K}of P){if(w.length>=y){j=!0;return}let V=Ae.parse(JSON.parse(String(K)));if(I.has(V.ref.id))continue;I.add(V.ref.id);let se=[...S,V.ref];w.push({relationship:V,path:se,direction:A});let z=V.subject.id===k?V.object.id:V.subject.id;M.has(z)||(M.add(z),$.push({entityId:z,path:se}))}};for(let{entityId:k,path:S}of $)S.length>=b||j||(W(k,S,"outgoing",g),j||W(k,S,"incoming",h));return{matches:w,truncated:j}}return{traversePolicy:d,overview(c){let f=_.parse(c);return Re(e,()=>({nodes:n.all({$project:f}).map(({document:l})=>De.parse(JSON.parse(String(l)))),relationships:s.all({$project:f,$seen:"[]",$scopes:"[]",$predicates:JSON.stringify(Mt.options),$time:new Date().toISOString(),$includeInferred:1,$limit:-1}).map(({document:l})=>Ae.parse(JSON.parse(String(l))))}))},traverseSnapshot:a,traverse(c,f){return Re(e,()=>a(c,f))}}}var $r=64*1024,ia=["constrained_by","depends_on","touches","implements","derived_from","relates_to","child_of","supersedes"],Ul=["implements","child_of","constrained_by","supersedes"];function Mr(e,t){return e.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function cn(e){let t=ct(e),n=ze(e),o=vt(e),i=yi(e),s=na(e),r=We(e),a=e.prepare(`
    SELECT a.document, (${gt}) AS visible
    FROM sdd_knowledge_assertions a
    WHERE a.project_id = $project AND a.kind = 'claim'
      AND a.subject_id IN (SELECT value FROM json_each($decisions))
      AND a.lifecycle = 'active'
      AND a.document ->> '$.epistemicStatus' = 'confirmed'
      AND a.document ->> '$.truthDomain' = 'intent'
      AND json_array_length(a.document, '$.scope') = 0
      AND coalesce(julianday(a.document ->> '$.validFrom'), -1) <= julianday($now)
      AND coalesce(julianday(a.document ->> '$.validUntil'), 1e10) > julianday($now)
      AND a.revision = (
        SELECT max(other.revision) FROM sdd_knowledge_assertions other
        WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
      )
    ORDER BY a.assertion_id
    LIMIT $limit
  `),d=e.prepare(`
    SELECT a.document, (${gt}) AS visible
    FROM sdd_knowledge_assertions a
    WHERE a.project_id = $project AND a.kind = 'claim'
      AND a.subject_id IN (SELECT value FROM json_each($subjects))
      AND a.lifecycle = 'active'
      AND a.document ->> '$.epistemicStatus' = 'confirmed'
      AND json_array_length(a.document, '$.scope') = 0
      AND coalesce(julianday(a.document ->> '$.validFrom'), -1) <= julianday($now)
      AND coalesce(julianday(a.document ->> '$.validUntil'), 1e10) > julianday($now)
      AND a.revision = (
        SELECT max(other.revision) FROM sdd_knowledge_assertions other
        WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
      )
    ORDER BY a.assertion_id
    LIMIT $limit
  `),c=e.prepare(`
    SELECT a.assertion_id FROM sdd_knowledge_assertions a
    WHERE a.project_id = ? AND a.subject_id IN (SELECT value FROM json_each(?))
      AND a.predicate IN ('constrained_by', 'depends_on') AND a.lifecycle = 'active'
      AND a.revision = (
        SELECT MAX(b.revision) FROM sdd_knowledge_assertions b
        WHERE b.project_id = a.project_id AND b.assertion_id = a.assertion_id
      )
      AND json_extract(a.document, '$.epistemicStatus') IN ('confirmed', 'derived')
      AND (json_extract(a.document, '$.validFrom') IS NULL OR julianday(json_extract(a.document, '$.validFrom')) <= julianday(?))
      AND (json_extract(a.document, '$.validUntil') IS NULL OR julianday(json_extract(a.document, '$.validUntil')) > julianday(?))
  `);function f(l,u,p,m=new Date().toISOString(),g=h=>Ne(h)!==h){let h=t.get(p),y=n.get(l,u.id);if(!h||h.ref.id!==l||y?.kind!=="work_item"||!Mr(y.ref,u))throw new Error("Context discovery requires the pinned project configuration and current Work Item");let{maxDepth:b,maxResults:w,includeInferred:I}=h.manifest.retrieval,{matches:M,truncated:$}=o.traversePolicy(l,u.id,{asOf:m,maxDepth:b,maxNodes:Math.min(w,500),includeInferred:I,outgoingPredicates:[...ia],incomingPredicates:[...Ul]}),j={schemaVersion:0,workItem:u,configuration:p,mandatory:[],relevant:[],historical:[],suggestions:[],potentialConflicts:[],missing:[],staleWarnings:[]};y.sources?.some(z=>!r.isCurrentVisible(l,z))&&(j.missing.push("A pinned Work Item source is stale or restricted"),j.staleWarnings?.push({ref:y.ref,kind:"work_item",reason:"A pinned Work Item source is stale or restricted",freshness:"stale"}));let W=new Set,k=new Map([[u.id,[]]]),S=new Set(M.filter(({relationship:z})=>z.epistemicStatus==="inferred").map(({relationship:z})=>z.ref.id)),A=M.map(({relationship:z,path:G})=>{let re=z.predicate==="supersedes",Q=re?"historical":z.predicate==="constrained_by"?"constraint":z.predicate==="depends_on"?"dependency":"relationship",oe=re?"historical":G.some(({id:ie})=>S.has(ie))?"suggestions":Q==="relationship"?"relevant":"mandatory";return{relationship:z,path:G,reason:Q,group:oe}}).sort((z,G)=>+(G.group==="mandatory")-+(z.group==="mandatory"));for(let{relationship:z,path:G,group:re}of A)re!=="suggestions"&&re!=="historical"&&(k.has(z.object.id)||k.set(z.object.id,G),k.has(z.subject.id)||k.set(z.subject.id,G));let C={repositories:[],modules:[]},F=[],P=[];for(let z of k.keys()){let G=n.get(l,z);G?.kind==="repository"&&C.repositories.push(G.ref.id),G?.kind==="module"&&C.modules.push(G.ref.id),G?.kind==="decision"?F.push(G.ref.id):G&&["requirement","specification","module","api"].includes(G.kind)&&P.push(G.ref.id)}if(h.manifest.invariants.length){let z=fs(h.manifest,{workItem:u.id,...C});Buffer.byteLength(JSON.stringify(z))>$r/2?j.missing.push("The invariant matrix exceeds the context byte budget"):j.invariantMatrix=z;for(let G of z){if(!G.knowledge)continue;let re=n.get(l,G.knowledge.id);(re?.kind!=="invariant"||!Mr(re.ref,G.knowledge)||re.sources?.some(Q=>!r.isCurrentVisible(l,Q)))&&(delete G.knowledge,G.applicability!=="not_applicable"&&j.missing.push("A configured invariant points to unavailable knowledge"))}}let K=$r-Buffer.byteLength(JSON.stringify(j))-1024,V=i(l,k,m,w+1);for(let z of V){let G=Buffer.byteLength(JSON.stringify(z))+1;if(j.potentialConflicts.length===w||G>K||z.citations.some(({locator:re})=>g(re))){j.missing.push("Conflict evidence is restricted or exceeds the retrieval bounds");break}K-=G,j.potentialConflicts.push(z)}let se=0;for(let z of a.all({$project:l,$decisions:JSON.stringify(F),$now:m,$truthDomain:"intent",$scopes:"[]",$limit:w+1})){let G=ue.parse(JSON.parse(String(z.document))),re=n.get(l,G.subject.id),Q={ref:G.ref,citations:G.provenance,relationshipPath:k.get(G.subject.id)??[],selectionReason:"decision",summary:{kind:"decision",...re?.name&&{name:re.name},statement:G.statement,epistemicStatus:G.epistemicStatus,freshness:G.freshness}},oe=Buffer.byteLength(JSON.stringify(Q))+1;if(!z.visible||K<oe||se===w||Q.citations.some(({locator:ie})=>g(ie))){j.missing.push("A required decision is stale, restricted, or outside the retrieval bounds"),z.visible||j.staleWarnings?.push({ref:G.ref,kind:"decision",reason:"A required decision is stale or references a restricted source",freshness:"stale"});break}j.mandatory.push(Q),se++,K-=oe}for(let z of P.length?d.all({$project:l,$subjects:JSON.stringify(P),$now:m,$scopes:"[]",$limit:w}):[]){let G=ue.parse(JSON.parse(String(z.document)));if(!z.visible||G.provenance.some(({locator:ie})=>g(ie)))continue;let re=n.get(l,G.subject.id),Q={ref:G.ref,citations:G.provenance,relationshipPath:k.get(G.subject.id)??[],selectionReason:"claim",summary:{kind:re?.kind??"claim",...re?.name&&{name:re.name},statement:G.statement,epistemicStatus:G.epistemicStatus,freshness:G.freshness}},oe=Buffer.byteLength(JSON.stringify(Q))+1;if(oe>K)break;j.relevant.push(Q),K-=oe}for(let{relationship:z,path:G,reason:re,group:Q}of A){if(W.has(z.ref.id))continue;let oe=z.provenance;if(oe.some(({locator:at})=>g(at))){Q==="mandatory"&&!j.missing.includes("Required context has a restricted citation")&&j.missing.push("Required context has a restricted citation");continue}let ie=n.get(l,z.object.id),ke={ref:z.ref,citations:oe,relationshipPath:G,selectionReason:re,summary:{kind:ie?.kind??z.predicate,...ie?.name&&{name:ie.name},epistemicStatus:z.epistemicStatus,freshness:z.freshness}},qe=Buffer.byteLength(JSON.stringify(ke))+1;if(qe>K){j.missing.includes("Context exceeded the byte budget")||j.missing.push("Context exceeded the byte budget");continue}W.add(z.ref.id),j[Q]?.push(ke),K-=qe}return j.staleWarnings?.length||delete j.staleWarnings,$&&j.missing.push("Graph retrieval reached the configured result limit"),c.all(l,JSON.stringify([...k.keys()]),m,m).some(({assertion_id:z})=>!W.has(String(z)))&&j.missing.push("Required project context is stale, restricted, or outside the retrieval bounds"),j}return{inSnapshot:f,advisoryCandidates(l,u,p,m=new Date().toISOString()){let g=t.get(p),h=n.get(l,u.id);if(!g?.manifest.conflictSensitivity||g.ref.id!==l||h?.kind!=="work_item"||!Mr(h.ref,u)||h.sources?.some(j=>!r.isCurrentVisible(l,j)))return[];let{maxDepth:y,maxResults:b}=g.manifest.retrieval,{matches:w}=o.traverseSnapshot(l,{start:u.id,asOf:m,depth:y,limit:b,includeInferred:!1,predicates:ia.filter(j=>j!=="supersedes")}),I=new Map([[u.id,[]]]);for(let{relationship:j,path:W}of w)I.has(j.object.id)||I.set(j.object.id,W);let M=s(l,I,m,g.manifest.conflictSensitivity),$=$r;return M.filter(j=>{let W=JSON.stringify(j),k=Buffer.byteLength(W)+1;return k>$||Ne(W)!==W?!1:($-=k,!0)})},compile(l,u,p){return Re(e,()=>f(l,u,p))}}}var oa=`
  CREATE TABLE sdd_decision_changes (
    project_id TEXT NOT NULL,
    id TEXT NOT NULL,
    assertion_id TEXT NOT NULL,
    before_revision INTEGER NOT NULL,
    before_hash TEXT NOT NULL,
    after_revision INTEGER NOT NULL,
    after_hash TEXT NOT NULL,
    detected_at TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, id),
    UNIQUE (project_id, assertion_id, after_revision),
    FOREIGN KEY (project_id, assertion_id, before_revision, before_hash)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision, content_hash),
    FOREIGN KEY (project_id, assertion_id, after_revision, after_hash)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_decision_changes_detected
    ON sdd_decision_changes(project_id, detected_at, id);
  CREATE TABLE sdd_decision_change_reviews (
    project_id TEXT NOT NULL,
    change_id TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, change_id),
    FOREIGN KEY (project_id, change_id) REFERENCES sdd_decision_changes(project_id, id)
  ) STRICT;
`,sa=`
  CREATE TABLE sdd_decision_link_changes (
    project_id TEXT NOT NULL,
    id TEXT NOT NULL,
    assertion_id TEXT NOT NULL,
    before_revision INTEGER,
    before_hash TEXT,
    after_revision INTEGER NOT NULL,
    after_hash TEXT NOT NULL,
    detected_at TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, id),
    UNIQUE (project_id, assertion_id, after_revision),
    CHECK ((before_revision IS NULL) = (before_hash IS NULL)),
    FOREIGN KEY (project_id, assertion_id, before_revision, before_hash)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision, content_hash),
    FOREIGN KEY (project_id, assertion_id, after_revision, after_hash)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_decision_link_changes_detected
    ON sdd_decision_link_changes(project_id, detected_at, id);
  CREATE TABLE sdd_decision_link_change_reviews (
    project_id TEXT NOT NULL,
    change_id TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, change_id),
    FOREIGN KEY (project_id, change_id) REFERENCES sdd_decision_link_changes(project_id, id)
  ) STRICT;
`;function Pn(e,t){return e.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function ra(e){return[...e.mandatory,...e.relevant,...e.historical,...e.potentialConflicts]}function Ur(e){let t=ct(e),n=Je(e),o=e.prepare(`
    SELECT run.id, session.bundle
    FROM sdd_workflow_runs run
    JOIN sdd_workflow_context_sessions session ON session.run_id = run.id
    WHERE run.project_id = $project
      AND session.ordinal = (
        SELECT max(newer.ordinal) FROM sdd_workflow_context_sessions newer WHERE newer.run_id = run.id
      )
      AND EXISTS (
        SELECT 1 FROM json_tree(session.bundle) pin
        WHERE pin.key IN ('ref', 'claim', 'conflictingClaim') AND pin.type = 'object'
          AND pin.value ->> '$.id' = $id AND pin.value ->> '$.revision' = $revision
          AND pin.value ->> '$.contentHash' = $hash
      )
    ORDER BY run.updated_at DESC, run.id LIMIT 101
  `),i=e.prepare(`
    INSERT INTO sdd_decision_changes VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);function s(d){let c=t.getActive(d)?.manifest.sourceChangeReviewer;return c&&n.authorize(c,d,"knowledge.confirm")?c:void 0}function r(d,c,f,l){let u=h=>h.id===c.ref.id&&h.revision===c.ref.revision&&h.contentHash===c.ref.contentHash,p=o.all({$project:d,$id:c.ref.id,$revision:c.ref.revision,$hash:c.ref.contentHash}),m=p.slice(0,100).flatMap(h=>{let y=Ie.parse(JSON.parse(String(h.bundle))),b=[...y.mandatory,...y.relevant,...y.historical,...y.suggestions??[]].find(({ref:w})=>u(w))??y.potentialConflicts.find(({conflict:w})=>w&&(u(w.claim)||w.kind==="incompatible_claim_values"&&u(w.conflictingClaim)));return b?[{kind:"context",runId:String(h.id),workItem:y.workItem,context:y.ref,configuration:y.configuration,affected:c.ref,relationshipPath:b.relationshipPath}]:[]}),g=Fn.parse({id:`change-${O({project:d,decision:f.ref})}`,kind:"decision",subject:f.subject,before:c.ref,after:f.ref,detectedAt:l,reviewer:s(d),impacts:m,impactsTruncated:p.length>100});i.run(d,g.id,c.ref.id,c.ref.revision,c.ref.contentHash,f.ref.revision,f.ref.contentHash,l,JSON.stringify(g))}function a(d,c,f,l){let u=e.prepare(`
      SELECT run.id, session.bundle
      FROM sdd_workflow_runs run
      JOIN sdd_workflow_context_sessions session ON session.run_id = run.id
      WHERE run.project_id = $project
        AND session.ordinal = (
          SELECT max(newer.ordinal) FROM sdd_workflow_context_sessions newer WHERE newer.run_id = run.id
        )
        AND (
          session.bundle ->> '$.workItem.id' = $subject
          OR EXISTS (
            SELECT 1 FROM json_tree(session.bundle) pin
            JOIN sdd_knowledge_assertions edge ON edge.project_id = run.project_id
              AND edge.assertion_id = CASE WHEN pin.type = 'object' THEN pin.value ->> '$.id' END
              AND edge.revision = CASE WHEN pin.type = 'object' THEN pin.value ->> '$.revision' END
              AND edge.content_hash = CASE WHEN pin.type = 'object' THEN pin.value ->> '$.contentHash' END
            WHERE pin.type = 'object' AND edge.kind = 'relationship' AND edge.object_id = $subject
          )
        )
      ORDER BY run.updated_at DESC, run.id LIMIT 101
    `).all({$project:d,$subject:f.subject.id});if(!u.length)return;let p=cn(e),m=ze(e),g=u.slice(0,100).flatMap(y=>{let b=Ie.parse(JSON.parse(String(y.bundle))),{configuration:w,workItem:I}=b,M=c&&ra(b).find(k=>Pn(k.ref,c.ref)||k.relationshipPath.some(S=>Pn(S,c.ref))),$,j=m.get(d,I.id);if(!M&&w&&j&&Pn(j.ref,I)&&t.get(w)){let k=p.inSnapshot(d,I,w);$=ra(k).find(S=>Pn(S.ref,f.ref)||S.relationshipPath.some(A=>Pn(A,f.ref)))}let W=M??$;return W?[{kind:"context",runId:String(y.id),workItem:I,context:b.ref,configuration:w,affected:M&&c?c.ref:f.ref,relationshipPath:W.relationshipPath}]:[]});if(!g.length&&u.length<=100)return;let h=vi.parse({id:`change-${O({project:d,decisionLink:f.ref})}`,kind:"decision_link",subject:f.subject,decision:f.object,before:c?.ref,after:f.ref,lifecycle:f.lifecycle,detectedAt:l,reviewer:s(d),impacts:g,impactsTruncated:u.length>100});e.prepare("INSERT INTO sdd_decision_link_changes VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(d,h.id,f.ref.id,c?.ref.revision??null,c?.ref.contentHash??null,f.ref.revision,f.ref.contentHash,l,JSON.stringify(h))}return{recordClaim:r,recordLink:a}}var Fl=ue.omit({ref:!0,supersedes:!0}),Wl=Ae.omit({ref:!0,supersedes:!0}),Hl=Fr.union([Fr.strictObject({id:_,kind:Fr.literal("human")}),bt]);function Ti(e){let t=ze(e),n=We(e),o=Je(e),i=xt(e),s,r=e.prepare("SELECT kind FROM sdd_local_actors WHERE id = ? AND disabled_at IS NULL"),a=e.prepare(`
    SELECT kind, document FROM sdd_knowledge_assertions
    WHERE project_id = ? AND assertion_id = ? ORDER BY revision DESC LIMIT 1
  `),d=e.prepare(`
    SELECT kind, document FROM sdd_knowledge_assertions
    WHERE project_id = ? AND assertion_id = ? AND revision = ? AND content_hash = ?
  `),c=e.prepare(`
    SELECT object_id FROM sdd_knowledge_assertions a
    WHERE project_id = ? AND subject_id = ? AND predicate = ? AND lifecycle = 'active'
      AND assertion_id <> ? AND revision = (
        SELECT MAX(revision) FROM sdd_knowledge_assertions b
        WHERE b.project_id = a.project_id AND b.assertion_id = a.assertion_id
      )
    ORDER BY object_id
  `),f=e.prepare(`
    INSERT INTO sdd_knowledge_assertions
      (project_id, assertion_id, revision, content_hash, kind, subject_id, subject_revision,
       subject_hash, predicate, object_id, object_revision, object_hash,
       lifecycle, actor_id, created_at, document)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),l=e.prepare(`
    INSERT INTO sdd_knowledge_citations
      (project_id, assertion_id, assertion_revision, ordinal, source_id,
       source_revision, source_hash, locator)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);function u(h){let y=JSON.parse(String(h.document));return h.kind==="claim"?ue.parse(y):Ae.parse(y)}function p(h,y,b,w,I){let M=_.parse(h),$=_.parse(b),j=Hl.parse(y);if(r.get(j.id)?.kind!==j.kind)throw new Error("Knowledge writes require an active verified actor");let W=j.kind==="human"&&!!o.authorize(j.id,M,"knowledge.confirm");if(j.kind==="human"&&!W&&!o.authorize(j.id,M,"proposal.prepare"))throw new Error("Actor lacks permission to write knowledge in this project");if(j.kind!=="human"&&!i.canAct(j,M,"proposal.prepare"))throw new Error("Machine credential lacks permission to write knowledge in this project");let k=a.get(M,$),S=k&&u({kind:k.kind,document:k.document});if(S&&(!I||I.id!==$||I.revision!==S.ref.revision||I.contentHash!==S.ref.contentHash)||!S&&I)throw new Error("The assertion revision has changed");if(S?.epistemicStatus==="confirmed"&&!W)throw new Error("Revising confirmed knowledge requires an authorized human reviewer");let A={id:$,revision:(S?.ref.revision??0)+1},C={...w,ref:A,...S&&{supersedes:S.ref}},F={...A,contentHash:O(C)},P="predicate"in w?Ae.parse({...C,ref:F}):ue.parse({...C,ref:F}),K="predicate"in P?P:void 0;if(S&&(S.subject.id!==P.subject.id||("predicate"in S?S.predicate!==K?.predicate||S.object.id!==K.object.id:K)))throw new Error("A revision must retain the assertion's identity and endpoints");if("resolutionRationale"in P&&!W)throw new Error("A resolution rationale requires an authorized human reviewer");let V=jr(P,j,W);if(V)throw new Error(V);if(j.kind==="agent"&&!["inferred","unverified"].includes(P.epistemicStatus))throw new Error("Agent knowledge must be inferred or unverified");let se=t.getRevision(M,P.subject);if(!se)throw new Error("The exact subject revision is unavailable in this project");let z=K&&t.getRevision(M,K.object);if(K){if(!z)throw new Error("The exact object revision is unavailable in this project");let re=Xs(M,K,{projectId:M,entity:se},{projectId:M,entity:z},j,W,Q=>c.all(M,Q,K.predicate,K.ref.id).map(oe=>String(oe.object_id)));if(re)throw new Error(re)}let G=new Date().toISOString();return f.run(M,F.id,F.revision,F.contentHash,K?"relationship":"claim",P.subject.id,P.subject.revision,P.subject.contentHash,K?.predicate??null,K?.object.id??null,K?.object.revision??null,K?.object.contentHash??null,P.lifecycle,j.id,G,JSON.stringify(P)),P.provenance.forEach(({snapshot:re,locator:Q},oe)=>l.run(M,F.id,F.revision,oe,re.id,re.revision,re.contentHash,Q)),se.kind==="decision"&&S&&"statement"in S&&"statement"in P&&S.epistemicStatus==="confirmed"&&S.lifecycle==="active"&&S.truthDomain==="intent"&&(s??=Ur(e),s.recordClaim(M,S,P,G)),K?.predicate==="constrained_by"&&z?.kind==="decision"&&(["confirmed","derived"].includes(K.epistemicStatus)||S&&["confirmed","derived"].includes(S.epistemicStatus))&&(s??=Ur(e),s.recordLink(M,S&&"predicate"in S?S:void 0,K,G)),P}function m(h,y,b,w,I){return ue.parse(p(h,y,b,Fl.parse(w),I))}function g(h,y,b,w,I){return Ae.parse(p(h,y,b,Wl.parse(w),I))}return{confirmVisibleDecisionLink(h,y,b){let w=Cn.parse(b);return ae(e,()=>{if(!o.authorize(y,h,"knowledge.confirm"))throw new Error("Actor is not authorized to confirm a decision link");let I=w.operation==="link"?w.id:w.reviewed.id,M=a.get(h,I),$=M&&u({kind:M.kind,document:M.document});if($&&(!("predicate"in $)||$.predicate!=="constrained_by"||$.scope.length||$.provenance.some(({snapshot:F})=>!n.isPublicHistory(h,F))))throw new Error("The decision link is unavailable for review");let j=w.operation==="link"?w.subject:$?.subject,W=w.operation==="link"?w.decision:$?.object,k=j&&t.getRevision(h,j),S=W&&t.getRevision(h,W);if(!k||S?.kind!=="decision")throw new Error("The decision link endpoints are unavailable");let A=[k,S],C={id:y,kind:"human"};if(w.operation==="archive"){if(!$||$.lifecycle!=="active"||A.some(V=>V.sources?.some(se=>!n.isPublicHistory(h,se))))throw new Error("The active decision link is unavailable");let{ref:F,supersedes:P,...K}=$;return g(h,C,I,{...K,lifecycle:"archived"},w.reviewed)}if(A.some(F=>O(t.get(h,F.ref.id)?.ref??null)!==O(F.ref)||F.sources?.some(P=>!n.isCurrentVisible(h,P)))||w.provenance.some(({snapshot:F})=>!n.isCurrentVisible(h,F)))throw new Error("The current endpoints or provenance are unavailable");return g(h,C,I,{schemaVersion:0,subject:k.ref,object:S.ref,predicate:"constrained_by",truthDomain:"intent",epistemicStatus:"confirmed",lifecycle:"active",freshness:"current",origin:"explicit",scope:[],provenance:w.provenance},w.reviewed)})},confirmVisibleClaim(h,y,b){let w=Dn.parse(b);return ae(e,()=>{let I=t.get(h,w.proposal.subject.id),M=a.get(h,w.id),$=M&&u({kind:M.kind,document:M.document});if(!I||O(I.ref)!==O(w.proposal.subject)||I.sources?.some(j=>!n.isCurrentVisible(h,j))||w.proposal.provenance.some(({snapshot:j})=>!n.isCurrentVisible(h,j))||$&&("predicate"in $||$.scope.length>0||$.provenance.some(({snapshot:j})=>!n.isPublicHistory(h,j))))throw new Error("The claim subject or source is unavailable for confirmation");return m(h,{id:y,kind:"human"},w.id,{...w.proposal,epistemicStatus:"confirmed",lifecycle:"active",freshness:"current",scope:[]},w.reviewed)})},saveClaimInSnapshot:m,saveClaim(h,y,b,w,I){return ae(e,()=>m(h,y,b,w,I))},saveRelationship(h,y,b,w,I){return ae(e,()=>g(h,y,b,w,I))},saveRelationshipInSnapshot:g,proposeVisibleClaim(h,y,b){let w=$n.parse(b);return ae(e,()=>{let I=t.get(h,w.subject.id);if(!I||O(I.ref)!==O(w.subject)||I.sources?.some(k=>!n.isCurrentVisible(h,k))||w.provenance.some(({snapshot:k})=>!n.isCurrentVisible(h,k)))throw new Error("The proposal subject or provenance snapshot is unavailable");if(w.ticketId!==void 0){if(!e.prepare("SELECT id FROM tickets WHERE id = ?").get(w.ticketId))throw new Error(`Referenced workspace ticket not found: SDD-${w.ticketId}`);if(w.commitHash!==void 0&&!e.prepare("SELECT 1 FROM ticket_commits WHERE ticket_id = ? AND commit_hash LIKE ?").get(w.ticketId,`${w.commitHash}%`))throw new Error(`Referenced commit ${w.commitHash} was not recorded on SDD-${w.ticketId}`)}let M=w.statement.trim().replace(/\s+/g," ").toLowerCase(),$=O({subject:w.subject.id,statement:M,comparison:w.comparison?.key??"",basis:w.comparison?.basis??""}).slice(0,16),j=w.id??`proposal-claim-${$}`,W=a.get(h,j);if(W&&W.kind==="claim"){let k=ue.parse(JSON.parse(String(W.document)));if(k.lifecycle==="active"&&(k.epistemicStatus==="inferred"||k.epistemicStatus==="confirmed")&&k.statement.trim().replace(/\s+/g," ").toLowerCase()===M)return k}return m(h,y,j,{schemaVersion:0,subject:w.subject,statement:w.statement,truthDomain:w.truthDomain,...w.comparison&&{comparison:w.comparison},epistemicStatus:"inferred",lifecycle:"active",freshness:"current",scope:[],provenance:w.provenance},W?ue.parse(JSON.parse(String(W.document))).ref:void 0)})},proposeVisibleLink(h,y,b){let w=Mn.parse(b);return ae(e,()=>{let I=t.get(h,w.subject.id),M=t.get(h,w.object.id);if(!I||!M||O(I.ref)!==O(w.subject)||O(M.ref)!==O(w.object)||I.sources?.some(k=>!n.isCurrentVisible(h,k))||M.sources?.some(k=>!n.isCurrentVisible(h,k))||w.provenance.some(({snapshot:k})=>!n.isCurrentVisible(h,k)))throw new Error("The proposal link endpoints or provenance snapshot are unavailable");if(w.ticketId!==void 0){if(!e.prepare("SELECT id FROM tickets WHERE id = ?").get(w.ticketId))throw new Error(`Referenced workspace ticket not found: SDD-${w.ticketId}`);if(w.commitHash!==void 0&&!e.prepare("SELECT 1 FROM ticket_commits WHERE ticket_id = ? AND commit_hash LIKE ?").get(w.ticketId,`${w.commitHash}%`))throw new Error(`Referenced commit ${w.commitHash} was not recorded on SDD-${w.ticketId}`)}let $=O({subject:w.subject.id,predicate:w.predicate,object:w.object.id}).slice(0,16),j=w.id??`proposal-link-${$}`,W=a.get(h,j);if(W&&W.kind==="relationship"){let k=Ae.parse(JSON.parse(String(W.document)));if(k.lifecycle==="active"&&(k.epistemicStatus==="inferred"||k.epistemicStatus==="confirmed")&&k.predicate===w.predicate&&k.object.id===w.object.id)return k}return g(h,y,j,{schemaVersion:0,subject:w.subject,object:w.object,predicate:w.predicate,truthDomain:w.truthDomain,epistemicStatus:"inferred",lifecycle:"active",freshness:"current",origin:"ai_inferred",scope:[],provenance:w.provenance},W?Ae.parse(JSON.parse(String(W.document))).ref:void 0)})},listInferredProposals(h){return{proposals:e.prepare(`SELECT a.kind, a.document
           FROM sdd_knowledge_assertions a
           WHERE a.project_id = ?
             AND a.lifecycle = 'active'
             AND json_extract(a.document, '$.epistemicStatus') = 'inferred'
             AND a.revision = (
               SELECT MAX(other.revision) FROM sdd_knowledge_assertions other
               WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
             )
           ORDER BY a.created_at DESC, a.assertion_id ASC
           LIMIT 200`).all(h).map(b=>b.kind==="claim"?{kind:"claim",claim:ue.parse(JSON.parse(b.document))}:{kind:"relationship",relationship:Ae.parse(JSON.parse(b.document))})}},resolveInferredProposal(h,y,b){let w=Un.parse(b);return ae(e,()=>{if(!o.authorize(y,h,"knowledge.confirm"))throw new Error("Actor is not authorized to confirm or reject knowledge proposals");let I=a.get(h,w.reviewed.id);if(!I)throw new Error("Knowledge proposal not found");let M={id:y,kind:"human"};if(I.kind==="claim"){let A=ue.parse(JSON.parse(String(I.document)));if(O(A.ref)!==O(w.reviewed))throw new Error("Knowledge proposal revision is stale");let{ref:C,supersedes:F,...P}=A;return{kind:"claim",claim:m(h,M,A.ref.id,{...P,epistemicStatus:w.decision==="confirm"?"confirmed":"rejected",lifecycle:w.decision==="confirm"?"active":"archived",freshness:"current"},w.reviewed)}}let $=Ae.parse(JSON.parse(String(I.document)));if(O($.ref)!==O(w.reviewed))throw new Error("Knowledge proposal revision is stale");let{ref:j,supersedes:W,...k}=$;return{kind:"relationship",relationship:g(h,M,$.ref.id,{...k,epistemicStatus:w.decision==="confirm"?"confirmed":"rejected",lifecycle:w.decision==="confirm"?"active":"archived",freshness:"current",origin:w.decision==="confirm"?"explicit":$.origin},w.reviewed)}})},getCurrent(h,y){let b=a.get(h,y);return b&&u({kind:b.kind,document:b.document})},getRevision(h,y){let b=v.parse(y),w=d.get(h,b.id,b.revision,b.contentHash);return w&&u({kind:w.kind,document:w.document})}}}import{randomUUID as Pa}from"node:crypto";import{DatabaseSync as Yl}from"node:sqlite";import{createHash as Vl}from"node:crypto";import{z as ht}from"zod";import{z as nt}from"zod";var Pl=nt.enum(["capability_granted","lease_inactive","step_capability_mismatch","capability_not_declared","executor_action_not_allowed","context_or_approval_stale","repository_head_changed","repository_head_unavailable","repository_head_check_missing","delivery_evidence_unavailable","commit_approval_required","repository_not_allowed","tool_not_enabled","checkpoint_changed","delivery_paths_allowed","delivery_path_check_missing","protected_configuration","delivery_path_not_allowed","invalid_repository_path"]),aa=nt.strictObject({outcome:nt.enum(["allow","deny"]),reason:Pl,enforcement:nt.literal("managed")}),ca=nt.strictObject({decision:aa,policy:v,configuration:v,capability:_,action:_,context:v.optional(),approval:v.optional()}),Wr=aa.extend({changedPathsHash:Ve.optional(),sequence:nt.int().positive(),actorId:_,occurredAt:nt.iso.datetime(),phase:nt.enum(["queue","dispatch","delivery","completion","mcp"]),resource:_,step:_,ordinal:nt.int().positive(),version:nt.int().positive(),workflow:v,workItem:v,configuration:v,policy:v,context:v.optional(),approval:v.optional()}),da=nt.strictObject({decisions:nt.array(Wr).max(100),nextAfter:nt.int().positive().nullable()});var la=`
  CREATE TABLE sdd_policy_decisions (
    sequence INTEGER PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    ordinal INTEGER NOT NULL,
    actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
    occurred_at TEXT NOT NULL,
    document TEXT NOT NULL,
    FOREIGN KEY (run_id, ordinal) REFERENCES sdd_workflow_steps(run_id, ordinal)
  ) STRICT;
  CREATE INDEX sdd_policy_decisions_run ON sdd_policy_decisions(project_id, run_id, sequence);
`;function pa(e){let t=e.prepare(`
    INSERT INTO sdd_policy_decisions (project_id, run_id, ordinal, actor_id, occurred_at, document)
    VALUES (?, ?, ?, ?, ?, ?)
  `),n=e.prepare(`
    SELECT sequence, ordinal, actor_id, occurred_at, document
    FROM sdd_policy_decisions WHERE project_id = ? AND run_id = ? AND sequence > ?
    ORDER BY sequence LIMIT 101
  `);function o(i,s,r,a,d,c,f){t.run(i.projectId,i.id,i.ordinal,s,d,JSON.stringify({...a,...r,step:i.step,workflow:i.workflow,version:i.version,workItem:i.workItem,configuration:i.configuration,policy:i.policy,...c&&{context:c.bundle,approval:c.executable},...f&&{changedPathsHash:f}}))}return{record:o,list(i,s,r){let a=n.all(i,s,r),d=a.slice(0,100).map(c=>Wr.parse({...JSON.parse(String(c.document)),sequence:c.sequence,ordinal:c.ordinal,actorId:c.actor_id,occurredAt:c.occurred_at}));return{decisions:d,nextAfter:a.length>d.length?d.at(-1)?.sequence??null:null}}}}var ua=`
  CREATE TABLE sdd_artifacts (
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    artifact_id TEXT NOT NULL,
    hash TEXT NOT NULL,
    size INTEGER NOT NULL CHECK (size >= 0),
    run_id TEXT NOT NULL,
    step INTEGER NOT NULL,
    producer TEXT NOT NULL REFERENCES sdd_local_actors(id),
    document TEXT NOT NULL,
    PRIMARY KEY(project_id, artifact_id),
    FOREIGN KEY(run_id, step) REFERENCES sdd_workflow_steps(run_id, ordinal)
  ) STRICT;
  CREATE TABLE sdd_evidence (
    project_id TEXT NOT NULL,
    evidence_id TEXT NOT NULL,
    artifact_id TEXT NOT NULL,
    producer TEXT NOT NULL REFERENCES sdd_local_actors(id),
    document TEXT NOT NULL,
    PRIMARY KEY(project_id, evidence_id),
    FOREIGN KEY(project_id, artifact_id) REFERENCES sdd_artifacts(project_id, artifact_id)
  ) STRICT;
`;var fa=`
  CREATE TABLE sdd_workflow_runs (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
    request_id TEXT NOT NULL,
    request_hash TEXT NOT NULL,
    config_revision INTEGER NOT NULL,
    config_hash TEXT NOT NULL,
    policy_ref TEXT NOT NULL,
    workflow_ref TEXT NOT NULL,
    work_item_ref TEXT NOT NULL,
    state TEXT NOT NULL CHECK (state IN ('queued', 'running', 'waiting_human', 'held', 'succeeded', 'failed', 'cancelled')),
    current_step INTEGER NOT NULL,
    version INTEGER NOT NULL,
    flags TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE (project_id, actor_id, request_id),
    FOREIGN KEY (project_id, config_revision, config_hash)
      REFERENCES sdd_config_revisions(project_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_workflow_project_state ON sdd_workflow_runs(project_id, state);

  CREATE TABLE sdd_workflow_steps (
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    ordinal INTEGER NOT NULL,
    step_id TEXT NOT NULL,
    state TEXT NOT NULL CHECK (state IN ('queued', 'running', 'waiting_human', 'held', 'succeeded', 'failed', 'cancelled')),
    attempt INTEGER NOT NULL DEFAULT 0,
    available_at TEXT NOT NULL,
    lease_id TEXT UNIQUE,
    lease_actor TEXT REFERENCES sdd_local_actors(id),
    lease_credential TEXT REFERENCES sdd_machine_credentials(id),
    lease_until TEXT,
    outputs TEXT,
    PRIMARY KEY (run_id, ordinal)
  ) STRICT;

  CREATE TABLE sdd_workflow_events (
    sequence INTEGER PRIMARY KEY,
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    ordinal INTEGER NOT NULL,
    version INTEGER NOT NULL,
    type TEXT NOT NULL,
    actor_id TEXT REFERENCES sdd_local_actors(id),
    payload TEXT NOT NULL,
    occurred_at TEXT NOT NULL,
    UNIQUE (run_id, version),
    FOREIGN KEY (run_id, ordinal) REFERENCES sdd_workflow_steps(run_id, ordinal)
  ) STRICT;

  CREATE TABLE sdd_workflow_commands (
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
    request_id TEXT NOT NULL,
    request_hash TEXT NOT NULL,
    response TEXT NOT NULL,
    PRIMARY KEY (run_id, actor_id, request_id)
  ) STRICT;
`,ma=`
  CREATE TABLE sdd_workflow_context_sessions (
    id TEXT PRIMARY KEY,
    run_id TEXT NOT NULL,
    ordinal INTEGER NOT NULL,
    bundle TEXT NOT NULL,
    started_at TEXT NOT NULL,
    UNIQUE (run_id, ordinal),
    FOREIGN KEY (run_id, ordinal) REFERENCES sdd_workflow_steps(run_id, ordinal)
  ) STRICT;

  CREATE TABLE sdd_workflow_effect_approvals (
    run_id TEXT NOT NULL,
    ordinal INTEGER NOT NULL,
    session_id TEXT NOT NULL REFERENCES sdd_workflow_context_sessions(id),
    executable_id TEXT NOT NULL REFERENCES sdd_executable_tickets(id),
    executable_ref TEXT NOT NULL,
    PRIMARY KEY (run_id, ordinal),
    FOREIGN KEY (run_id, ordinal) REFERENCES sdd_workflow_steps(run_id, ordinal)
  ) STRICT;

`,_a=`
  CREATE TABLE sdd_context_replay_graphs (
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    content_hash TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, content_hash)
  ) STRICT;
`;import{z as it}from"zod";var ha=it.string().trim().min(1).max(160),wa=it.string().trim().min(1).max(240),ga=128*1024,Hr=it.string().min(1).max(ga).refine(e=>!e.includes("\0"),"Source text contains a null byte").refine(e=>Buffer.byteLength(e,"utf8")<=ga,"Source text exceeds the UTF-8 byte limit"),Pr=it.strictObject({key:ha,title:wa,text:Hr,filename:it.string().regex(/^[^/\\\u0000-\u001f]+$/u).max(255).optional()}),ql=it.strictObject({provider:_.max(100),externalKey:ha,title:wa,origin:ft.shape.origin,locator:it.string().trim().min(1).max(2048),upstreamRevision:it.string().trim().min(1).max(240).optional(),permissionScope:it.array(_.max(100)).max(100),text:Hr}),qr=it.strictObject({snapshot:ft,raw:v,trust:it.literal("source_observation")}),ka=qr.extend({changed:it.boolean()}),Ea=qr.extend({text:Hr,freshness:it.enum(["current","stale"])});var va=`
  CREATE TABLE sdd_source_changes (
    project_id TEXT NOT NULL,
    id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    before_revision INTEGER NOT NULL,
    before_hash TEXT NOT NULL,
    after_revision INTEGER NOT NULL,
    after_hash TEXT NOT NULL,
    detected_at TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, id),
    UNIQUE (project_id, source_id, after_revision),
    FOREIGN KEY (project_id, source_id, before_revision, before_hash)
      REFERENCES sdd_source_snapshots(project_id, source_id, revision, content_hash),
    FOREIGN KEY (project_id, source_id, after_revision, after_hash)
      REFERENCES sdd_source_snapshots(project_id, source_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_source_changes_detected ON sdd_source_changes(project_id, detected_at, id);
  CREATE TABLE sdd_source_change_reviews (
    project_id TEXT NOT NULL,
    change_id TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, change_id),
    FOREIGN KEY (project_id, change_id) REFERENCES sdd_source_changes(project_id, id)
  ) STRICT;
`,Lg=Hn.options[0].shape.resolution.unwrap();var Ig=JSON.stringify($t.options.filter(e=>mi(e,"knowledge.confirm")));var ya=`
  CREATE TABLE sdd_source_imports (
    project_id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    revision INTEGER NOT NULL,
    content_hash TEXT NOT NULL,
    document TEXT NOT NULL,
    source_text TEXT NOT NULL,
    PRIMARY KEY (project_id, source_id, revision),
    FOREIGN KEY (project_id, source_id, revision, content_hash)
      REFERENCES sdd_source_snapshots(project_id, source_id, revision, content_hash)
  ) STRICT;
`,Ta=`
  CREATE TABLE sdd_source_refreshes (
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    source_id TEXT NOT NULL,
    attempt INTEGER NOT NULL,
    restricted INTEGER NOT NULL DEFAULT 0 CHECK (restricted IN (0, 1)),
    outcome TEXT,
    checked_at TEXT,
    PRIMARY KEY (project_id, source_id)
  ) STRICT;
`;var Kl=[{kind:"entity",table:"sdd_knowledge_entity_revisions",id:"entity_id",title:"json_extract(row.document, '$.name')",body:"json_extract(row.document, '$.description')"},{kind:"claim",table:"sdd_knowledge_assertions",id:"assertion_id",title:"json_extract(row.document, '$.statement')",body:"json_extract(row.document, '$.truthDomain')",condition:"AND row.kind = 'claim'"},{kind:"source",table:"sdd_source_snapshots",id:"source_id",title:"json_extract(row.document, '$.locator')",body:`concat_ws(' ', json_extract(row.document, '$.origin'),
      json_extract(row.document, '$.provider'), json_extract(row.document, '$.externalKey'),
      json_extract(row.document, '$.title'))`},{kind:"evidence",table:"sdd_knowledge_evidence_refs",id:"evidence_id",title:"json_extract(row.document, '$.provenance.locator')",body:"json_extract(row.document, '$.relation')"}],Sa=`
  CREATE VIRTUAL TABLE sdd_knowledge_fts USING fts5(
    project_token, identity_token, document_id, title, body,
    project_id UNINDEXED, kind UNINDEXED, revision UNINDEXED,
    tokenize = 'unicode61 remove_diacritics 2'
  );
  ${Kl.map(({kind:e,table:t,id:n,title:o,body:i,condition:s=""})=>{let r=`
      INSERT INTO sdd_knowledge_fts
        (project_token, identity_token, document_id, title, body, project_id, kind, revision)
      SELECT lower(hex(row.project_id)), lower(hex(row.${n})), row.${n}, ${o}, ${i},
        row.project_id, '${e}', row.revision
      FROM ${t} row
      WHERE row.revision = (
        SELECT max(other.revision) FROM ${t} other
        WHERE other.project_id = row.project_id AND other.${n} = row.${n}
      ) ${s}`;return`
      ${r};
      CREATE TRIGGER sdd_index_${e}_insert AFTER INSERT ON ${t}
      BEGIN
        DELETE FROM sdd_knowledge_fts
        WHERE sdd_knowledge_fts MATCH (
          'project_token : "' || lower(hex(NEW.project_id))
          || '" AND identity_token : "' || lower(hex(NEW.${n})) || '"'
        )
          AND kind = '${e}' AND document_id = NEW.${n} AND project_id = NEW.project_id;
        ${r} AND row.project_id = NEW.project_id AND row.${n} = NEW.${n};
      END;`}).join(`
`)}
`;function Na(e){let t=!!e.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'sdd_knowledge_fts'").get(),n=!!e.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'sdd_source_imports'").get();if(!t||!n)return;e.exec(`
    CREATE TRIGGER IF NOT EXISTS sdd_index_source_import_insert AFTER INSERT ON sdd_source_imports
    BEGIN
      DELETE FROM sdd_knowledge_fts
      WHERE sdd_knowledge_fts MATCH (
        'project_token : "' || lower(hex(NEW.project_id))
        || '" AND identity_token : "' || lower(hex(NEW.source_id)) || '"'
      )
        AND kind = 'source' AND document_id = NEW.source_id AND project_id = NEW.project_id;
      INSERT INTO sdd_knowledge_fts
        (project_token, identity_token, document_id, title, body, project_id, kind, revision)
      SELECT lower(hex(row.project_id)), lower(hex(row.source_id)), row.source_id,
        json_extract(row.document, '$.locator'),
        concat_ws(' ',
          json_extract(row.document, '$.origin'),
          json_extract(row.document, '$.provider'),
          json_extract(row.document, '$.externalKey'),
          json_extract(row.document, '$.title'),
          substr(coalesce((
            SELECT imp.source_text FROM sdd_source_imports imp
            WHERE imp.project_id = row.project_id AND imp.source_id = row.source_id AND imp.revision = row.revision
            LIMIT 1
          ), ''), 1, 32768)
        ),
        row.project_id, 'source', row.revision
      FROM sdd_source_snapshots row
      WHERE row.project_id = NEW.project_id AND row.source_id = NEW.source_id AND row.revision = (
        SELECT max(other.revision) FROM sdd_source_snapshots other
        WHERE other.project_id = row.project_id AND other.source_id = row.source_id
      );
    END;
  `);let o=e.prepare(`SELECT s.project_id, s.source_id, s.revision, s.document, imp.source_text
       FROM sdd_source_snapshots s
       JOIN sdd_source_imports imp
         ON imp.project_id = s.project_id AND imp.source_id = s.source_id AND imp.revision = s.revision
       WHERE s.revision = (
         SELECT max(other.revision) FROM sdd_source_snapshots other
         WHERE other.project_id = s.project_id AND other.source_id = s.source_id
       )`).all();for(let i of o){let s=Buffer.from(i.project_id).toString("hex"),r=Buffer.from(i.source_id).toString("hex"),a=e.prepare(`SELECT body FROM sdd_knowledge_fts
         WHERE sdd_knowledge_fts MATCH ? AND kind = 'source' AND document_id = ? AND project_id = ?`).get(`project_token : "${s}" AND identity_token : "${r}"`,i.source_id,i.project_id),d=String(i.source_text||"").slice(0,32768);if(!d||a?.body&&a.body.includes(d.slice(0,Math.min(48,d.length))))continue;let c={};try{c=JSON.parse(i.document)}catch{continue}let f=[c.origin,c.provider,c.externalKey,c.title,d].filter(Boolean).join(" ");e.prepare(`DELETE FROM sdd_knowledge_fts
       WHERE sdd_knowledge_fts MATCH ? AND kind = 'source' AND document_id = ? AND project_id = ?`).run(`project_token : "${s}" AND identity_token : "${r}"`,i.source_id,i.project_id),e.prepare(`INSERT INTO sdd_knowledge_fts
         (project_token, identity_token, document_id, title, body, project_id, kind, revision)
       VALUES (?, ?, ?, ?, ?, ?, 'source', ?)`).run(s,r,i.source_id,c.locator||i.source_id,f,i.project_id,i.revision)}}var Ra=`
  CREATE TABLE sdd_source_snapshots (
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    source_id TEXT NOT NULL,
    revision INTEGER NOT NULL CHECK (revision > 0),
    content_hash TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, source_id, revision),
    UNIQUE (project_id, source_id, revision, content_hash)
  ) STRICT;

  CREATE TABLE sdd_knowledge_assertions (
    project_id TEXT NOT NULL,
    assertion_id TEXT NOT NULL,
    revision INTEGER NOT NULL CHECK (revision > 0),
    content_hash TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('claim', 'relationship')),
    subject_id TEXT NOT NULL,
    subject_revision INTEGER NOT NULL,
    subject_hash TEXT NOT NULL,
    predicate TEXT,
    object_id TEXT,
    object_revision INTEGER,
    object_hash TEXT,
    lifecycle TEXT NOT NULL,
    actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
    created_at TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, assertion_id, revision),
    UNIQUE (project_id, assertion_id, revision, content_hash),
    CHECK (
      (kind = 'claim' AND predicate IS NULL AND object_id IS NULL AND object_revision IS NULL AND object_hash IS NULL)
      OR (kind = 'relationship' AND predicate IS NOT NULL AND object_id IS NOT NULL AND object_revision IS NOT NULL AND object_hash IS NOT NULL)
    ),
    FOREIGN KEY (project_id, subject_id, subject_revision, subject_hash)
      REFERENCES sdd_knowledge_entity_revisions(project_id, entity_id, revision, content_hash),
    FOREIGN KEY (project_id, object_id, object_revision, object_hash)
      REFERENCES sdd_knowledge_entity_revisions(project_id, entity_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_graph_subject ON sdd_knowledge_assertions
    (project_id, subject_id, kind, predicate, lifecycle, assertion_id, revision);

  CREATE TABLE sdd_knowledge_citations (
    project_id TEXT NOT NULL,
    assertion_id TEXT NOT NULL,
    assertion_revision INTEGER NOT NULL,
    ordinal INTEGER NOT NULL,
    source_id TEXT NOT NULL,
    source_revision INTEGER NOT NULL,
    source_hash TEXT NOT NULL,
    locator TEXT NOT NULL,
    PRIMARY KEY (project_id, assertion_id, assertion_revision, ordinal),
    FOREIGN KEY (project_id, assertion_id, assertion_revision)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision),
    FOREIGN KEY (project_id, source_id, source_revision, source_hash)
      REFERENCES sdd_source_snapshots(project_id, source_id, revision, content_hash)
  ) STRICT;

  CREATE TABLE sdd_knowledge_evidence_refs (
    project_id TEXT NOT NULL,
    evidence_id TEXT NOT NULL,
    revision INTEGER NOT NULL CHECK (revision > 0),
    claim_id TEXT NOT NULL,
    claim_revision INTEGER NOT NULL,
    claim_hash TEXT NOT NULL,
    source_id TEXT NOT NULL,
    source_revision INTEGER NOT NULL,
    source_hash TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, evidence_id, revision),
    FOREIGN KEY (project_id, claim_id, claim_revision, claim_hash)
      REFERENCES sdd_knowledge_assertions(project_id, assertion_id, revision, content_hash),
    FOREIGN KEY (project_id, source_id, source_revision, source_hash)
      REFERENCES sdd_source_snapshots(project_id, source_id, revision, content_hash)
  ) STRICT;
  CREATE INDEX sdd_evidence_claim ON sdd_knowledge_evidence_refs
    (project_id, claim_id, claim_revision, claim_hash);
`;import{randomUUID as Bl}from"node:crypto";import{z as dn}from"zod";var Xl=dn.strictObject({requestId:_.max(100),invariant:v,repository:_,baseCommit:Be.shape.commit,rationale:dn.string().trim().min(1).max(4e3),expiresAt:dn.iso.datetime({offset:!0})}),Si=dn.strictObject({id:_,projectId:_,runId:_,configuration:v,invariant:v,binding:Be.extend({baseCommit:Be.shape.commit,executable:v}),approver:_,rationale:Xl.shape.rationale,grantedAt:dn.iso.datetime(),expiresAt:dn.iso.datetime()}),ba=Si.pick({id:!0,approver:!0,rationale:!0,expiresAt:!0});var Aa=`
  CREATE TABLE sdd_invariant_waivers (
    project_id TEXT NOT NULL REFERENCES sdd_projects(id),
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    request_id TEXT NOT NULL,
    scope_hash TEXT NOT NULL,
    invariant_id TEXT NOT NULL,
    approved_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, run_id, request_id)
  ) STRICT;
  CREATE INDEX sdd_invariant_waivers_scope
    ON sdd_invariant_waivers(project_id, run_id, scope_hash, expires_at);
`,xa=({configuration:e,binding:t})=>O({configuration:e,binding:t}),zr=e=>Si.parse(JSON.parse(String(e)));function Oa(e){let t=e.prepare(`
    SELECT document FROM sdd_invariant_waivers WHERE project_id = ? AND run_id = ? AND request_id = ?
  `),n=e.prepare(`
    INSERT INTO sdd_invariant_waivers (project_id, run_id, request_id, scope_hash, invariant_id, approved_at, expires_at, document)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `),o=e.prepare(`
    SELECT document FROM (
      SELECT document, row_number() OVER (
        PARTITION BY invariant_id ORDER BY approved_at DESC, rowid DESC
      ) AS latest
      FROM sdd_invariant_waivers WHERE project_id = ? AND run_id = ? AND scope_hash = ?
        AND approved_at <= ? AND expires_at > ?
    ) WHERE latest = 1
  `),i=e.prepare(`
    SELECT document FROM sdd_invariant_waivers WHERE project_id = ? AND run_id = ?
    ORDER BY approved_at DESC, rowid DESC LIMIT 51 OFFSET ?
  `);function s(r,a,d){let c=t.get(r,a,d);return c&&zr(c.document)}return{find:s,record(r,a,d){let c=s(a.projectId,a.runId,r);if(c){let{id:l,grantedAt:u,...p}=c;if(O(p)!==O(a))throw new Error("Waiver request already refers to a different decision");return c}let f=Si.parse({...a,id:Bl(),grantedAt:d.toISOString()});return n.run(a.projectId,a.runId,r,xa(a),a.invariant.id,f.grantedAt,f.expiresAt,JSON.stringify(f)),f},active(r,a,d,c){if(!d.binding.executable||!d.binding.baseCommit)return[];let f=c.toISOString();return o.all(r,a,xa(d),f,f).map(({document:l})=>zr(l))},history(r,a,d){let c=i.all(r,a,d);return{waivers:c.slice(0,50).map(({document:f})=>zr(f)),hasMore:c.length===51}}}}import{z as La}from"zod";var Jl=La.strictObject({repository:_}),yt=Jl.extend({projectId:_,runId:_,configuration:v,context:v,executable:v,workspaceHash:Ve,baseCommit:Be.shape.commit,branch:La.string().regex(/^sdd\/[a-f0-9]{64}$/)});var Ia=`
  CREATE TABLE sdd_execution_worktrees (
    project_id TEXT NOT NULL,
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    repository_id TEXT NOT NULL,
    branch TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, run_id, repository_id),
    UNIQUE (project_id, repository_id, branch)
  ) STRICT;
`;function ja(e){let t=e.prepare(`
    SELECT document FROM sdd_execution_worktrees
    WHERE project_id = ? AND run_id = ? AND repository_id = ?
  `),n=e.prepare(`
    SELECT run_id FROM sdd_execution_worktrees
    WHERE project_id = ? AND repository_id = ? AND branch = ?
  `),o=e.prepare(`
    SELECT document FROM sdd_execution_worktrees
    WHERE project_id = ? AND run_id = ? ORDER BY repository_id
  `),i=e.prepare("INSERT INTO sdd_execution_worktrees VALUES (?, ?, ?, ?, ?)");return{get(s,r,a){let d=t.get(s,r,a);return d&&yt.parse(JSON.parse(String(d.document)))},owner(s,r,a){return n.get(s,r,a)?.run_id},list(s,r){return o.all(s,r).map(({document:a})=>yt.parse(JSON.parse(String(a))))},record(s){let r=yt.parse(s);i.run(r.projectId,r.runId,r.repository,r.branch,JSON.stringify(r))}}}import{z as Ot}from"zod";var Gl=Ot.strictObject({repository:_,message:Ot.string().trim().min(1).max(300).refine(e=>!/[\r\n\0]/.test(e),"Use a single-line commit summary")}),Ft=Ot.strictObject({worktree:yt,message:Gl.shape.message,commit:Be.shape.commit,tree:Be.shape.commit,diffHash:Ve,paths:Ot.array(Ot.string().min(1)).min(1).max(500)}),ph=Ot.strictObject({repository:_,commit:Be.shape.commit,verificationEvidence:_}),qn=Ot.strictObject({candidate:Ft,verificationEvidence:_,approver:_,approvedAt:Ot.iso.datetime()});var Da=`
  CREATE TABLE sdd_git_commit_candidates (
    project_id TEXT NOT NULL,
    run_id TEXT NOT NULL,
    repository_id TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, run_id, repository_id),
    FOREIGN KEY (project_id, run_id, repository_id)
      REFERENCES sdd_execution_worktrees(project_id, run_id, repository_id)
  ) STRICT;
  CREATE TABLE sdd_git_commit_approvals (
    project_id TEXT NOT NULL,
    run_id TEXT NOT NULL,
    repository_id TEXT NOT NULL,
    document TEXT NOT NULL,
    PRIMARY KEY (project_id, run_id, repository_id),
    FOREIGN KEY (project_id, run_id, repository_id)
      REFERENCES sdd_git_commit_candidates(project_id, run_id, repository_id)
  ) STRICT;
`;function Ca(e){let t=e.prepare("SELECT document FROM sdd_git_commit_candidates WHERE project_id = ? AND run_id = ? AND repository_id = ?"),n=e.prepare("SELECT document FROM sdd_git_commit_approvals WHERE project_id = ? AND run_id = ? AND repository_id = ?"),o=e.prepare("INSERT INTO sdd_git_commit_candidates VALUES (?, ?, ?, ?)"),i=e.prepare("INSERT INTO sdd_git_commit_approvals VALUES (?, ?, ?, ?)");return{get(s,r,a){let d=t.get(s,r,a);return d&&Ft.parse(JSON.parse(String(d.document)))},approval(s,r,a){let d=n.get(s,r,a);return d&&qn.parse(JSON.parse(String(d.document)))},record(s){let r=Ft.parse(s),{projectId:a,runId:d,repository:c}=r.worktree;o.run(a,d,c,JSON.stringify(r))},approve(s){let r=qn.parse(s),{projectId:a,runId:d,repository:c}=r.candidate.worktree;i.run(a,d,c,JSON.stringify(r))}}}var $a=`
  CREATE TABLE sdd_workflow_notification_receipts (
    actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
    run_id TEXT NOT NULL REFERENCES sdd_workflow_runs(id),
    event_sequence INTEGER NOT NULL REFERENCES sdd_workflow_events(sequence),
    kind TEXT NOT NULL CHECK (kind IN ('approval', 'approval_expired', 'held', 'failed')),
    acknowledged_at TEXT NOT NULL,
    PRIMARY KEY (actor_id, run_id, event_sequence, kind)
  ) STRICT;
`;function Ma(e){let t=e.prepare(`
    SELECT r.id, e.sequence, e.occurred_at
    FROM sdd_workflow_runs r
    JOIN sdd_workflow_events e ON e.sequence = (
      SELECT CASE WHEN r.state = 'waiting_human' THEN min(sequence) ELSE max(sequence) END
      FROM sdd_workflow_events
      WHERE run_id = r.id AND ordinal = r.current_step
    )
    WHERE r.project_id = $project
      AND ($run IS NULL OR r.id = $run)
      AND (
        (r.state = 'waiting_human' AND ($canApprove OR $canManage OR r.actor_id = $actor))
        OR (r.state IN ('held', 'failed') AND ($canManage OR r.actor_id = $actor))
      )
    ORDER BY e.sequence DESC
  `),n=e.prepare(`
    SELECT acknowledged_at FROM sdd_workflow_notification_receipts
    WHERE actor_id = ? AND run_id = ? AND event_sequence = ? AND kind = ?
  `),o=e.prepare(`
    INSERT INTO sdd_workflow_notification_receipts
      (actor_id, run_id, event_sequence, kind, acknowledged_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (actor_id, run_id, event_sequence, kind) DO NOTHING
  `);function i(s,r){return n.get(s,r.runId,r.eventSequence,r.kind)?.acknowledged_at}return{eligible(s,r,a,d,c){return t.all({$project:s,$actor:r,$canApprove:Number(a),$canManage:Number(d),$run:c??null}).map(f=>({runId:String(f.id),eventSequence:Number(f.sequence),occurredAt:String(f.occurred_at)}))},acknowledgedAt:i,acknowledge(s,r,a){return o.run(s,r.runId,r.eventSequence,r.kind,a),i(s,r)}}}var Ua=[{name:"agent_ticket_reviews",sql:`
    CREATE TABLE IF NOT EXISTS sdd_agent_ticket_reviews (
      ticket_id TEXT NOT NULL,
      revision INTEGER NOT NULL,
      content_hash TEXT NOT NULL,
      project_id TEXT NOT NULL,
      document TEXT NOT NULL,
      PRIMARY KEY (ticket_id, revision),
      UNIQUE (ticket_id, revision, content_hash, project_id)
    ) STRICT;

    CREATE TABLE IF NOT EXISTS sdd_executable_tickets (
      id TEXT PRIMARY KEY,
      ticket_id TEXT NOT NULL,
      revision INTEGER NOT NULL,
      content_hash TEXT NOT NULL,
      project_id TEXT NOT NULL,
      document TEXT NOT NULL,
      FOREIGN KEY (ticket_id, revision, content_hash, project_id)
        REFERENCES sdd_agent_ticket_reviews (ticket_id, revision, content_hash, project_id),
      UNIQUE (ticket_id, revision)
    ) STRICT;
  `},{name:"local_project_authority",sql:`
    CREATE TABLE sdd_projects (
      id TEXT PRIMARY KEY,
      policy TEXT NOT NULL,
      configuration TEXT NOT NULL
    ) STRICT;
    CREATE TABLE sdd_local_actors (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN ('human', 'agent', 'service', 'runner')),
      disabled_at TEXT
    ) STRICT;
    CREATE TABLE sdd_project_memberships (
      project_id TEXT NOT NULL REFERENCES sdd_projects(id),
      actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
      role TEXT NOT NULL CHECK (role IN ('viewer', 'developer', 'approver', 'project_admin', 'space_admin')),
      PRIMARY KEY (project_id, actor_id, role)
    ) STRICT;
  `},{name:"local_machine_credentials",sql:`
    CREATE TABLE sdd_machine_credentials (
      id TEXT PRIMARY KEY,
      token_hash TEXT NOT NULL UNIQUE,
      actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
      project_id TEXT NOT NULL REFERENCES sdd_projects(id),
      actions TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      revoked_at TEXT
    ) STRICT;
  `},{name:"knowledge_entity_revisions",sql:`
    CREATE TABLE sdd_knowledge_entities (
      project_id TEXT NOT NULL REFERENCES sdd_projects(id),
      entity_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      PRIMARY KEY (project_id, entity_id)
    ) STRICT;
    CREATE TABLE sdd_knowledge_entity_revisions (
      project_id TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      revision INTEGER NOT NULL CHECK (revision > 0),
      content_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      document TEXT NOT NULL,
      PRIMARY KEY (project_id, entity_id, revision),
      UNIQUE (project_id, entity_id, revision, content_hash),
      FOREIGN KEY (project_id, entity_id) REFERENCES sdd_knowledge_entities (project_id, entity_id)
    ) STRICT;
  `},{name:"knowledge_assertions_and_provenance",sql:Ra},{name:"project_config_revisions",sql:`
    CREATE TABLE sdd_config_revisions (
      project_id TEXT NOT NULL REFERENCES sdd_projects(id),
      revision INTEGER NOT NULL CHECK (revision > 0),
      content_hash TEXT NOT NULL,
      document TEXT NOT NULL,
      actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
      created_at TEXT NOT NULL,
      PRIMARY KEY (project_id, revision),
      UNIQUE (project_id, revision, content_hash)
    ) STRICT;
    CREATE TABLE sdd_workflow_definitions (
      project_id TEXT NOT NULL REFERENCES sdd_projects(id),
      workflow_id TEXT NOT NULL,
      revision INTEGER NOT NULL CHECK (revision > 0),
      content_hash TEXT NOT NULL,
      PRIMARY KEY (project_id, workflow_id, revision)
    ) STRICT;
    CREATE TABLE sdd_config_activations (
      id INTEGER PRIMARY KEY,
      project_id TEXT NOT NULL,
      config_revision INTEGER NOT NULL,
      config_hash TEXT NOT NULL,
      previous_ref TEXT NOT NULL,
      operation TEXT NOT NULL CHECK (operation IN ('activate', 'rollback')),
      actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
      occurred_at TEXT NOT NULL,
      FOREIGN KEY (project_id, config_revision, config_hash)
        REFERENCES sdd_config_revisions(project_id, revision, content_hash)
    ) STRICT;
  `},{name:"durable_workflow_runs",sql:fa},{name:"workflow_context_and_effect_approvals",sql:ma},{name:"local_human_credentials",sql:`
      CREATE TABLE sdd_local_human_credentials (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES sdd_projects(id),
        actor_id TEXT NOT NULL REFERENCES sdd_local_actors(id),
        token_hash TEXT NOT NULL UNIQUE,
        expires_at TEXT NOT NULL,
        revoked_at TEXT
      ) STRICT;
    `},{name:"artifact_and_evidence_storage",sql:ua},{name:"knowledge_full_text_index",sql:Sa},{name:"source_import_history",sql:ya},{name:"managed_policy_decisions",sql:la},{name:"source_refresh_availability",sql:Ta},{name:"invariant_waiver_history",sql:Aa},{name:"source_change_reviews",sql:va},{name:"decision_change_reviews",sql:oa},{name:"decision_link_change_reviews",sql:sa},{name:"context_replay_graphs",sql:_a},{name:"execution_worktrees",sql:Ia},{name:"git_commit_approvals",sql:Da},{name:"workflow_notification_receipts",sql:$a}];function Ni(e){e.exec(`
    CREATE TABLE IF NOT EXISTS sdd_schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL
    ) STRICT;
  `);let t=e.prepare("SELECT version, name FROM sdd_schema_migrations ORDER BY version").all();for(let[o,i]of t.entries())if(i.version!==o+1||Ua[o]?.name!==i.name)throw new Error(`Unsupported SDD schema migration: ${i.version} (${i.name})`);let n=e.prepare("INSERT INTO sdd_schema_migrations (version, name, applied_at) VALUES (?, ?, ?)");for(let[o,i]of Ua.entries())o<t.length||(e.exec(i.sql),n.run(o+1,i.name,new Date().toISOString()))}var Fa=1,Kr=2*1024*1024,Br=4096,Xr=[["sdd_knowledge_entities","entity_id"],["sdd_knowledge_entity_revisions","entity_id, revision"],["sdd_source_snapshots","source_id, revision"],["sdd_source_refreshes","source_id"],["sdd_knowledge_assertions","assertion_id, revision"],["sdd_knowledge_citations","assertion_id, assertion_revision, ordinal"],["sdd_knowledge_evidence_refs","evidence_id, revision"]],Ql=ht.record(ht.string(),ht.union([ht.string(),ht.number(),ht.null()])),Zl=ht.object(Object.fromEntries(Xr.map(([e])=>[e,Ql.array().max(Br)]))).strict(),ep=ht.strictObject({tables:Zl,restrictedLocators:ht.array(ht.string().regex(/^[a-f0-9]{64}$/)).max(Br)});function Ri(e){return Vl("sha256").update(e).digest("hex")}function Wa(e,t,n,o){let i=e.prepare(`PRAGMA table_info(${t})`).all().map(({name:r})=>String(r)),s=e.prepare(`INSERT INTO ${t} (${i.join(", ")}) VALUES (${i.map(()=>"?").join(", ")})`);for(let r of n){if(r.project_id!==o||Object.keys(r).length!==i.length||i.some(a=>!Object.hasOwn(r,a)))throw new Error("Replay input does not match the project or archive format");s.run(...i.map(a=>r[a]))}}function Ha(e){let t=Xr.map(([s,r])=>[s,e.prepare(`SELECT * FROM ${s} WHERE project_id = ? ORDER BY ${r}`)]),n=e.prepare("INSERT OR IGNORE INTO sdd_context_replay_graphs VALUES (?, ?, ?)"),o=e.prepare(`
    SELECT document FROM sdd_context_replay_graphs
    WHERE project_id = ? AND content_hash = ? AND length(CAST(document AS BLOB)) <= ?
  `),i=e.prepare(`
    SELECT * FROM sdd_config_revisions WHERE project_id = ? AND revision = ? AND content_hash = ?
  `);return{capture(s,r){let a=Br,d=Kr,c={},f=new Set;function l(m){typeof m=="string"&&Ne(m)!==m&&f.add(Ri(m))}for(let[m,g]of t){let h=[];for(let y of g.iterate(s)){if(a--,d-=Buffer.byteLength(JSON.stringify(y))+1,a<0||d<0)return{state:"capture_limit"};m==="sdd_knowledge_citations"&&l(y.locator),m==="sdd_knowledge_evidence_refs"&&l(JSON.parse(String(y.document)).provenance?.locator),h.push(y)}c[m]=h}let u=JSON.stringify({tables:c,restrictedLocators:[...f].sort()});if(Buffer.byteLength(u)>Kr)return{state:"capture_limit"};let p=Ri(u);return n.run(s,p,u),{state:"archived",format:Fa,asOf:r,graphHash:p}},reanalyze(s,r,a){let{ref:d,reanalysisInputs:c,...f}=a;if(!c)return{status:"unavailable",reason:"legacy_context"};if(c.state==="capture_limit")return{status:"unavailable",reason:"capture_limit"};if(c.format!==Fa)return{status:"unavailable",reason:"unsupported_format"};let l=o.get(s,c.graphHash,Kr),u=i.get(s,r.revision,r.contentHash);if(typeof l?.document!="string"||Ri(l.document)!==c.graphHash||!u)return{status:"unavailable",reason:"archive_integrity"};let p=new Yl(":memory:",{enableForeignKeyConstraints:!1});try{let{tables:m,restrictedLocators:g}=ep.parse(JSON.parse(l.document)),h=new Set(g);Ni(p);for(let[b]of Xr)Wa(p,b,m[b],s);Wa(p,"sdd_config_revisions",[u],s);let y=cn(p).inSnapshot(s,a.workItem,r,c.asOf,b=>h.has(Ri(b)));return{status:O(f)===O(y)?"matched":"mismatch",asOf:c.asOf}}catch{return{status:"unavailable",reason:"reanalysis_failed"}}finally{p.close()}}}}function be(e,t){return e?.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function bi(e){let t=ct(e),n=cn(e),o=Ha(e),i=Ti(e),s=We(e),r=ze(e),a=e.prepare(`
    SELECT revision, content_hash, document, kind FROM sdd_knowledge_assertions
    WHERE project_id = ? AND assertion_id = ?
    ORDER BY revision DESC LIMIT 1
  `),d=e.prepare(`
    INSERT INTO sdd_workflow_context_sessions (id, run_id, ordinal, bundle, started_at)
    VALUES (?, ?, ?, ?, ?)
  `),c=e.prepare(`
    SELECT id, bundle FROM sdd_workflow_context_sessions
    WHERE run_id = ? AND ordinal < ? ORDER BY ordinal DESC LIMIT 1
  `),f=e.prepare(`
    SELECT bundle, started_at FROM sdd_workflow_context_sessions
    WHERE run_id = ? AND bundle ->> '$.ref.id' = ?
      AND bundle ->> '$.ref.revision' = ? AND bundle ->> '$.ref.contentHash' = ?
  `),l=e.prepare(`
    SELECT e.document, v.document AS draft
    FROM sdd_executable_tickets e
    JOIN sdd_agent_ticket_reviews v ON v.project_id = e.project_id AND v.ticket_id = e.ticket_id
      AND v.revision = e.revision AND v.content_hash = e.content_hash
    WHERE e.project_id = ? AND e.id = ? AND v.revision = (
      SELECT MAX(latest.revision) FROM sdd_agent_ticket_reviews latest
      WHERE latest.project_id = e.project_id AND latest.ticket_id = e.ticket_id
    )
  `),u=e.prepare(`
    INSERT INTO sdd_workflow_effect_approvals
      (run_id, ordinal, session_id, executable_id, executable_ref)
    VALUES (?, ?, ?, ?, ?)
  `),p=e.prepare(`
    SELECT a.session_id, a.executable_ref
    FROM sdd_workflow_steps s
    LEFT JOIN sdd_workflow_effect_approvals a ON a.run_id = s.run_id AND a.ordinal = s.ordinal
    WHERE s.run_id = ? AND s.step_id = ? AND s.ordinal < ? ORDER BY s.ordinal DESC LIMIT 1
  `);function m(k,S,A=!1){let C=a.get(k,S.id);if(!C)return!A&&be(r.get(k,S.id)?.ref,S);if(A&&C.kind!=="relationship"||C.revision!==S.revision||C.content_hash!==S.contentHash)return!1;let F=JSON.parse(String(C.document));return F.freshness==="current"&&F.lifecycle==="active"&&["confirmed","derived"].includes(F.epistemicStatus)}function g(k,S){if(!be(S.configuration,k.configuration)||!be(S.workItem,k.workItem)||S.missing.length||S.potentialConflicts.length||!be(r.get(k.projectId,k.workItem.id)?.ref,k.workItem)||!be(t.getActive(k.projectId)?.ref,k.configuration))return!1;let{ref:A,reanalysisInputs:C,...F}=S,P=n.inSnapshot(k.projectId,k.workItem,k.configuration);return O(F)!==O(P)?!1:[...S.mandatory,...S.relevant].every(K=>m(k.projectId,K.ref)&&K.relationshipPath.every(V=>m(k.projectId,V,!0))&&K.citations.every(({snapshot:V})=>s.isCurrentVisible(k.projectId,V)))}function h(k){let S=c.get(k.id,k.ordinal);return S&&{sessionId:String(S.id),bundle:Ie.parse(JSON.parse(String(S.bundle)))}}function y(k){let S=h(k);if(!S)return;let{bundle:A,sessionId:C}=S;return g(k,A)?{sessionId:C,bundle:A.ref,captured:A}:void 0}function b(k,S){let C=[...r.getRevision(k.projectId,S.workItem)?.sources??[],...[...S.mandatory,...S.relevant].flatMap(({citations:K})=>K.map(({snapshot:V})=>V))],F=new Map,P=new Set;for(let K of C){let V=O(K);if(P.has(V))continue;P.add(V);let se=s.getSnapshot(k.projectId,K);if(se?.provider!=="git-local"||se.origin!=="repository")continue;let z=/^git:([A-Za-z0-9][A-Za-z0-9._:-]*)@([0-9a-f]{40}|[0-9a-f]{64})$/.exec(se.locator);if(!z||se.upstreamRevision!==z[2])return;let[,G,re]=z,Q=F.get(G);if(Q&&Q!==re)return;F.set(G,re)}return F}function w(k,S){let A=l.get(k.projectId,S.id);if(!A)return;let C=Rt.parse(JSON.parse(String(A.document))),{artifact:F}=JSON.parse(String(A.draft)),P=mt.parse(F);if(!(!be(C.ref,S)||!be(P.workItem,k.workItem)||!be(C.configuration,k.configuration)||!be(C.policy,k.policy)||P.citations.some(({snapshot:K})=>!s.isCurrentVisible(k.projectId,K))))return C.ref}function I(k){let S=h({...k,ordinal:k.ordinal+1})?.bundle;return S&&[...S.mandatory,...S.relevant,...S.historical,...S.suggestions??[],...S.potentialConflicts].every(A=>A.citations.every(({snapshot:C})=>s.isCurrentVisible(k.projectId,C)))?S:void 0}function M(k,S){let A=f.get(k.id,S.id,S.revision,S.contentHash);if(!A)return;let C=Ie.parse(JSON.parse(String(A.bundle))),{ref:F,...P}=C,{contentHash:K,...V}=F;if(K!==O({...P,ref:V})||!be(C.configuration,k.configuration)||!be(C.workItem,k.workItem))return;let se=new Map;function z(ie){return s.isPublicHistory(k.projectId,ie)?(se.set(O(ie),ie),!0):!1}function G(ie){let ke=r.getRevision(k.projectId,ie);return!!ke&&(ke.sources??[]).every(z)}function re(ie){let ke=i.getRevision(k.projectId,ie),qe=i.getCurrent(k.projectId,ie.id);return!!ke&&!ke.scope.length&&!!qe&&!qe.scope.length&&qe.freshness!=="restricted"&&G(ke.subject)&&(!("object"in ke)||G(ke.object))&&ke.provenance.every(({snapshot:at})=>z(at))}if(!G(C.workItem)||!(C.invariantMatrix??[]).every(({knowledge:ie})=>!ie||G(ie)))return;let Q=[...C.mandatory,...C.relevant,...C.historical,...C.suggestions??[],...C.potentialConflicts];for(let ie of Q){if(!ie.citations.every(({snapshot:qe,locator:at})=>Ne(at)===at&&z(qe))||!ie.relationshipPath.every(re))return;let{conflict:ke}=ie;if(!ke){if(!re(ie.ref))return;continue}if(!re(ke.claim))return;if(ke.kind==="incompatible_claim_values"){if(!re(ke.conflictingClaim))return}else{let qe=s.getEvidence(k.projectId,ke.evidence);if(!qe||!be(qe.claim,ke.claim)||!z(qe.provenance.snapshot))return}}let oe=[...se.values()];return{capturedAt:String(A.started_at),context:C,sources:oe,staleSources:oe.filter(ie=>!s.isCurrentVisible(k.projectId,ie)),reanalysis:o.reanalyze(k.projectId,k.configuration,C)}}function $(k,S,A){let C=h(k)?.bundle,F=C?.potentialConflicts.find(z=>be(z.ref,S));if(!C||A&&!be(C.ref,A)||!be(t.getActive(k.projectId)?.ref,k.configuration)||!be(r.get(k.projectId,k.workItem.id)?.ref,k.workItem))throw new Error("Workflow conflict has changed");let K=n.inSnapshot(k.projectId,k.workItem,k.configuration).potentialConflicts.find(z=>be(z.ref,S));if(!F?.conflict||!K?.conflict||O(F)!==O(K))throw new Error("Workflow conflict has changed");let V=K.conflict,se={context:C.ref,conflict:K.ref,configuration:k.configuration,ruleVersion:Qs,classification:V.kind==="incompatible_claim_values"?V.classification:"claim_evidence",severity:V.severity,claim:V.claim,...V.kind==="incompatible_claim_values"?{conflictingClaim:V.conflictingClaim}:{evidence:V.evidence},sources:K.citations.map(({snapshot:z})=>z)};return{conflict:K,dispute:V,audit:se}}function j(k){let S=t.getActive(k.projectId);if(!(!S?.manifest.conflictSensitivity||!be(S.ref,k.configuration)||!I(k)))return{sensitivity:S.manifest.conflictSensitivity,candidates:n.advisoryCandidates(k.projectId,k.workItem,k.configuration)}}function W(k,S,A){let C=h(k)?.bundle;if(!C||!be(C.ref,A))throw new Error("Workflow conflict has changed");if(C.potentialConflicts.some(P=>be(P.ref,S)))return $(k,S,A).audit;let F=j(k)?.candidates.find(P=>be(P.ref,S));if(!F)throw new Error("Workflow conflict has changed");return{context:C.ref,conflict:F.ref,configuration:k.configuration,ruleVersion:F.ruleVersion,classification:F.classification,severity:"advisory",claim:F.claim,...F.kind==="incompatible_claim_values"?{conflictingClaim:F.conflictingClaim}:{evidence:F.evidence},sources:F.citations.map(({snapshot:P})=>P),ranking:{sensitivity:F.sensitivity,rankScore:F.rankScore,scope:F.scope,subject:F.subject,relationshipPath:F.relationshipPath}}}return{inspectContext:I,historicalContext:M,advisoryReview:j,reviewFeedback:W,resolveConflict(k,S,A){let{conflict:C,dispute:F,audit:P}=$(k,A.conflict),K=A.reviewedClaim??F.claim,V=be(K,F.claim),se=F.kind==="incompatible_claim_values"&&be(K,F.conflictingClaim);if(!V&&!se)throw new Error("The revised claim must reconcile the reviewed values");let z,G=i.getRevision(k.projectId,K);if(!G||"predicate"in G||A.statement===G.statement)throw new Error("Conflict resolution requires a revised claim");if(F.kind==="incompatible_claim_values"){let ke=V?F.conflictingValue:F.value;if(!G.comparison||A.value!==ke)throw new Error("The revised claim must reconcile the reviewed values");z={...G.comparison,value:ke}}else if(A.value!==void 0)throw new Error("The revised claim must reconcile the reviewed values");let{ref:re,supersedes:Q,...oe}=G,ie=i.saveClaimInSnapshot(k.projectId,{id:S,kind:"human"},re.id,{...oe,...z&&{comparison:z},epistemicStatus:"confirmed",statement:A.statement,resolutionRationale:A.rationale,provenance:C.citations},re);return{conflict:C.ref,priorClaim:re,revisedClaim:ie.ref,conflictFeedback:ki.parse({...P,disposition:"resolve",rationale:A.rationale})}},open(k,S,A){if(!be(S.workItem,k.workItem))throw new Error("Context does not belong to this Work Item revision");let C=new Date().toISOString(),F=n.inSnapshot(k.projectId,k.workItem,k.configuration,C);if(O(F)!==O(S))throw new Error("Discovery output does not match the current server Context Bundle");let P={id:Pa(),revision:1},K={...F,reanalysisInputs:o.capture(k.projectId,C)},V=Ie.parse({...K,ref:{...P,contentHash:O({...K,ref:P})}});return d.run(Pa(),k.id,k.ordinal,JSON.stringify(V),A),{bundle:V.ref,ready:g(k,V),conflicted:V.potentialConflicts.length>0}},acceptsReviewPin(k,S,A){let C=A?y(k)?.bundle:I(k)?.ref;return be(C,S)},isReady(k){return!!y(k)},verification(k,S,A){let C=h(k);if(!(!C||C.sessionId!==S||!g(k,C.bundle)||!w(k,A)))return C.bundle},approve(k,S){let A=y(k),C=w(k,S);if(!A||!C)throw new Error("An active Context Session and exact approved ExecutableTicket are required");u.run(k.id,k.ordinal,A.sessionId,C.id,JSON.stringify(C))},effect(k,S){let A=y(k);if(!A)return;let C=p.get(k.id,S,k.ordinal);if(C?.session_id!==A.sessionId)return;let F=v.parse(JSON.parse(String(C.executable_ref))),P=w(k,F);return P&&{sessionId:A.sessionId,bundle:A.bundle,executable:P,gitBaselines:b(k,A.captured)}}}}function Jr(e,t,n=()=>new Date){let o=Je(e),i=xt(e),s=ct(e),r=bi(e),a=Oa(e),d=e.prepare(`
    SELECT r.workflow_ref, r.config_revision, r.config_hash, r.current_step, r.work_item_ref, r.policy_ref,
           s.step_id, s.state, s.lease_id, s.lease_actor, s.lease_credential, s.lease_until
    FROM sdd_workflow_runs r JOIN sdd_workflow_steps s ON s.run_id = r.id
    WHERE r.project_id = ? AND r.id = ? AND s.ordinal = ?
  `),c=e.prepare(`
    SELECT bundle FROM sdd_workflow_context_sessions
    WHERE run_id = ? AND ordinal <= ? ORDER BY ordinal DESC LIMIT 1
  `),f=e.prepare(`
    INSERT INTO sdd_artifacts (project_id, artifact_id, hash, size, run_id, step, producer, document)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `),l=e.prepare(`
    INSERT INTO sdd_evidence (project_id, evidence_id, artifact_id, producer, document)
    VALUES (?, ?, ?, ?, ?)
  `),u=e.prepare("SELECT document FROM sdd_artifacts WHERE project_id = ? AND artifact_id = ?"),p=e.prepare("SELECT document FROM sdd_evidence WHERE project_id = ? AND evidence_id = ?"),m=e.prepare(`
    SELECT executable_ref, session_id FROM sdd_workflow_effect_approvals
    WHERE run_id = ? AND ordinal < ? ORDER BY ordinal DESC LIMIT 1
  `);function g(M,$,j,W){let k=m.get($.runId,$.step),S=d.get(M,$.runId,$.step);return!k||!S||O($.source??null)!==O(W)||O(JSON.parse(String(k.executable_ref)))!==O(W)?!1:!!r.verification({id:$.runId,projectId:M,ordinal:$.step,configuration:j,policy:v.parse(JSON.parse(String(S.policy_ref))),workItem:v.parse(JSON.parse(String(S.work_item_ref)))},String(k.session_id),W)}function h(M,$){let j=u.get(M,$.id),W=j&&Sn.parse(JSON.parse(String(j.document)));if(!W||W.ref.contentHash!==$.contentHash||W.ref.revision!==$.revision)throw new Error("Artifact revision is unavailable in this project");return W}function y(M){let $=t.read(M.ref.contentHash);if(en($)!==M.ref.contentHash||$.byteLength!==M.size)throw new Error("Artifact content hash or size does not match");return $}function b(M,$){let j=M.kind==="agent"?"proposal.prepare":"workflow.execute";if(!i.canAct(M,$,j))throw new Error("Artifact write is unauthorized")}function w(M,$){if(!o.authorize(M,$,"project.read"))throw new Error("Artifact read is unauthorized")}function I(M,$,j,W){let k=h(M,W);if(k.runId!==$||k.step>j)throw new Error("Artifact is unavailable for this workflow checkpoint");return k}return{inspectRunArtifact(M,$,j,W){let k=I(M,$,j,W);y(k);let{leaseId:S,...A}=k;return A},inspectRunEvidence(M,$,j,W){let k=p.get(M,W);if(!k)throw new Error("Evidence is unavailable for this workflow checkpoint");let S=Et.parse(JSON.parse(String(k.document))),A=I(M,$,j,S.artifact),C=y(A),F=S.trust==="trusted_executor"&&S.method==="local-verification"&&vs.parse(JSON.parse(Buffer.from(C).toString("utf8")));if(F&&(F.evidenceId!==S.id||F.executor!==S.producer||F.runId!==A.runId||F.step!==A.step||F.result!==S.result||O(F.binding)!==O(S.binding)||O(F.configuration)!==O(S.configuration)))throw new Error("Verification report does not match its receipt");let P=c.get($,A.step),K=P&&Ie.parse(JSON.parse(String(P.bundle))),{leaseId:V,...se}=S;return{...se,...F&&{checks:F.checks.map(z=>({...z,findings:z.findings.slice(0,10),findingCount:z.findings.length}))},...K?.invariantMatrix&&O(K.ref)===O(S.binding.contextBundle)&&{compliance:nr(K.invariantMatrix,S,a.active(M,$,S,n()))}}},publish(M,$,j,W){let k=bt.parse(M),S=_.parse($),A=lr.parse(j);if(b(k,S),!d.get(S,A.runId,A.step))throw new Error("Artifact run step is unavailable in this project");if(W.byteLength>Rn)throw new Error("Artifact exceeds the size limit");let C=en(W);if(t.put(W)!==C)throw new Error("Artifact storage returned an invalid hash");return ae(e,()=>{b(k,S);let F=d.get(S,A.runId,A.step),P=F?.state==="running"&&F.lease_actor===k.id&&F.lease_credential===k.credentialId&&String(F.lease_until)>n().toISOString()?_.parse(F.lease_id):void 0,K=u.get(S,A.id),V={id:A.id,revision:1,contentHash:C};if(K){let z=Sn.parse(JSON.parse(String(K.document))),{createdAt:G,...re}=z;if(O(re)!==O({...A,ref:V,size:W.byteLength,producer:k.id,...P&&{leaseId:P}}))throw new Error("Artifact ID already refers to different content or provenance");return z}let se={...A,ref:V,size:W.byteLength,producer:k.id,...P&&{leaseId:P},createdAt:new Date().toISOString()};return f.run(S,A.id,C,se.size,A.runId,A.step,k.id,JSON.stringify(se)),se})},read(M,$,j){w(M,$);let W=h($,v.parse(j));return{artifact:W,bytes:y(W)}},recordEvidence(M,$,j){let W=bt.parse(M),k=_.parse($),S=Tn.parse(j);if(b(W,k),S.trust==="trusted_executor"&&(W.kind!=="runner"||!i.canAct(W,k,"evidence.verify")))throw new Error("Trusted evidence requires a credentialed verifier");let A=h(k,S.artifact);return y(A),ae(e,()=>{b(W,k);let C=d.get(k,A.runId,A.step);if(!C)throw new Error("Evidence run step is unavailable");let F=v.parse({id:k,revision:C.config_revision,contentHash:C.config_hash}),P=s.get(F),K=v.parse(JSON.parse(String(C.workflow_ref))),V=P?.workflows.find(({ref:oe})=>O(oe)===O(K))?.definition,z=P?.manifest.repositories?.find(({id:oe})=>oe===S.binding.repository);if(!z)throw new Error("Evidence repository is not part of the pinned configuration");if(S.trust==="trusted_executor"){let oe=P?.manifest.technologyProfiles.find(({id:ke})=>ke===z.technologyProfile)?.verification,ie=S.binding.executable;if(oe&&!ie||ie&&!g(k,A,F,ie))throw new Error("Trusted report must pin the current approved ExecutableTicket")}let G=c.get(A.runId,A.step),re=G&&Ie.parse(JSON.parse(String(G.bundle)));if(!re||O(re.ref)!==O(S.binding.contextBundle))throw new Error("Evidence must pin the run Context Bundle");if(S.trust==="trusted_executor"&&(!S.binding.baseCommit||A.kind!=="test_report"||V?.steps.find(({id:oe})=>oe===C.step_id)?.action!=="verify-workspace"||A.producer!==W.id||!A.leaseId||A.leaseId!==C.lease_id||C.current_step!==A.step||C.state!=="running"||C.lease_actor!==W.id||C.lease_credential!==W.credentialId||String(C.lease_until)<=n().toISOString()||!i.canAct(W,k,"evidence.verify")))throw new Error("Trusted evidence requires the active verifier's report and lease");let Q=Et.parse({...S,producer:W.id,...S.trust==="trusted_executor"&&{leaseId:A.leaseId},workflow:K,configuration:{id:k,revision:C.config_revision,contentHash:C.config_hash},observedAt:n().toISOString()});return l.run(k,Q.id,A.id,W.id,JSON.stringify(Q)),Q})},verificationResult(M,$,j,W,k,S){let A=p.get(M,W);if(!A||!i.canAct(k,M,"evidence.verify"))throw new Error("A trusted receipt for the active verification lease is required");let C=Et.parse(JSON.parse(String(A.document))),F=h(M,C.artifact);if(C.trust!=="trusted_executor"||C.leaseId!==S||C.producer!==k.id||F.runId!==$||F.step!==j)throw new Error("A trusted receipt for the active verification lease is required");y(F);let P=c.get($,j),K=P&&Ie.parse(JSON.parse(String(P.bundle)));return!K||O(K.ref)!==O(C.binding.contextBundle)||C.binding.executable&&!g(M,F,C.configuration,C.binding.executable)||C.result==="passed"&&!tr(K.invariantMatrix,C,a.active(M,$,C,n()))?"failed":C.result},deliveryProof(M,$,j,W){let k=p.get(M,j);if(!k)return;let S=Et.parse(JSON.parse(String(k.document)));if(!(S.trust!=="trusted_executor"||S.result!=="passed"||!S.leaseId||O(S.binding.contextBundle)!==O(W)))try{let A=h(M,S.artifact);if(A.runId!==$)return;let C=c.get($,A.step),F=C&&Ie.parse(JSON.parse(String(C.bundle)));return!F||O(F.ref)!==O(W)||!tr(F.invariantMatrix,S,a.active(M,$,S,n()))?void 0:(y(A),S.binding)}catch{return}},deliveryResult(M,$,j,W,k,S,A){let C=h(M,S),F=pr.parse(JSON.parse(Buffer.from(y(C)).toString("utf8")));if(C.kind!=="git_delivery"||C.runId!==$||C.step!==j||C.leaseId!==k||C.producer!==W.id||W.kind!=="runner"||!i.canAct(W,M,"evidence.verify")||O(C.source??null)!==O(A.executable)||F.runId!==$||F.verificationEvidence!==A.verificationEvidence||O(F.binding)!==O(A.binding)||O(F.configuration)!==O(A.configuration)||O(F.workItem)!==O(A.workItem)||O([...F.paths].sort())!==A.changedPathsHash||A.preparedBranch!==void 0&&A.preparedBranch!==F.branch)throw new Error("Git delivery artifact does not match the approved checkpoint");return{artifact:C.ref,delivery:F}},verifyEvidence(M,$,j){w(M,$);let W=Nn.parse(j),k=p.get($,W.id);if(!k)throw new Error("Evidence is unavailable in this project");let S=Et.parse(JSON.parse(String(k.document)));if(O(S.binding)!==O(W.binding)||O(S.workflow)!==O(W.workflow)||O(S.configuration)!==O(W.configuration))throw new Error("Evidence does not match the requested repository, commit, diff, context, environment, or revisions");return y(h($,S.artifact)),S}}}import{parseArgs as Rf}from"node:util";import{z as Hd}from"zod";import{once as tp}from"node:events";import{StreamableHTTPServerTransport as np}from"@modelcontextprotocol/sdk/server/streamableHttp.js";import qa from"express";async function za(e,t,n,o){let i=qa();i.disable("x-powered-by"),i.use("/mcp",(c,f,l)=>{let u=new URL(`http://127.0.0.1:${c.socket.localPort}`),p=c.headers.origin;if(f.set("Cache-Control","no-store"),c.socket.remoteAddress!=="127.0.0.1"||c.headers.host!==u.host||p!==void 0&&p!==u.origin){f.status(403).json({error:"MCP loopback origin required"});return}let m=c.headers.authorization?.match(/^Bearer ([A-Za-z0-9_-]{43})$/);if(!m||!n(m[1])){f.set("WWW-Authenticate","Bearer"),f.status(401).json({error:"MCP credential is missing or invalid"});return}l()}),i.post("/mcp",qa.json({limit:"128kb",inflate:!1}),async(c,f)=>{if(!c.is("application/json")){f.status(415).json({error:"MCP requires JSON requests"});return}let l=t(),u=new np({sessionIdGenerator:void 0,enableJsonResponse:!0});try{await l.connect(u),await u.handleRequest(c,f,c.body)}finally{await l.close()}}),i.all("/mcp",(c,f)=>{f.set("Allow","POST"),f.status(405).end()});let s=(c,f,l,u)=>{if(l.headersSent){l.destroy();return}let p=[400,413,415].includes(c?.status)?c.status:500;l.status(p).json({error:"MCP request failed"})};i.use(s);let r=i.listen(e,"127.0.0.1");await tp(r,"listening"),r.requestTimeout=15e3,r.headersTimeout=1e4;let a=r.address();if(!a||typeof a=="string")throw new Error("Missing MCP address");let d=()=>{r.close(),r.closeIdleConnections()};process.once("SIGTERM",d),process.once("SIGINT",d),r.once("close",()=>{process.removeListener("SIGTERM",d),process.removeListener("SIGINT",d),o()}),console.error(`SDD MCP listening at http://127.0.0.1:${a.port}/mcp`)}import{StdioServerTransport as os}from"@modelcontextprotocol/sdk/server/stdio.js";function xi(e,t){let n=JSON.stringify(Ne(t.detail||{}));e.prepare("INSERT INTO workspace_audit_events(action, status, actor, remote_address, detail, created_at) VALUES (?, ?, ?, ?, ?, ?)").run(t.action,t.status,t.actor||"operator",t.remoteAddress||"",n,new Date().toISOString())}import{existsSync as Lt}from"node:fs";import{homedir as Ka}from"node:os";import{join as It,resolve as ip}from"node:path";var Gr="vibe-kanban",rp="VIBE_KANBAN_",Xa="."+Gr,op=Gr+".sqlite",Ba=".sdd-space",sp="workspace.sqlite";function Ai(e){return process.env["SDD_"+e]||process.env[rp+e]}function Ja(e){let t=It(e,Ba),n=It(e,Xa);return!Lt(t)&&Lt(n)?n:t}function Ga(e){return Lt(It(e,Ba))||Lt(It(e,Xa))}function Ya(e){let t=Ja(e),n=It(t,sp),o=It(t,op);return ip(Ai("DB")||(Lt(n)||!Lt(o)?n:o))}function Va(...e){let t=It(Ka(),".config","sdd-space",...e),n=It(Ka(),".config",Gr,...e);return!Lt(t)&&Lt(n)?n:t}import{dirname as nf,join as iN,resolve as rf}from"node:path";import{fileURLToPath as of}from"node:url";import iy from"express";import{Server as oy}from"socket.io";import{Router as Aw}from"express";import{z as Oi}from"zod";var vw=Oi.strictObject({valid:Oi.literal(!0),reference:v}),yw=Oi.strictObject({valid:Oi.literal(!1),error:li});import $w from"express";var Pw=Va("master.key");import{Router as Qw}from"express";import{isAlias as rk,LineCounter as ok,parseDocument as sk,visit as ak}from"yaml";var dk=256*1024;import{z as pp}from"zod";function xe(e,t){return{outcome:e,reason:t,enforcement:"managed"}}function Yr(e){let t=e.capability;if(e.requested!==e.declared)return xe("deny","step_capability_mismatch");if(!t||t.id!==e.declared||t.kind==="read"||!t.approvalRequired)return xe("deny","capability_not_declared");if(t.actions&&!t.actions.includes(e.action))return xe("deny","executor_action_not_allowed");if(!e.ready)return xe("deny","context_or_approval_stale");if(t.kind==="deliver"){if(!e.verifiedRepository)return xe("deny","delivery_evidence_unavailable");if(t.repositories&&!t.repositories.includes(e.verifiedRepository))return xe("deny","repository_not_allowed")}return xe("allow","capability_granted")}function Li(e,t){for(let n of e){let o=n.split("/");if(n.includes("\\")||n.includes("\0")||o.some(i=>!i||i==="."||i===".."))return xe("deny","invalid_repository_path");if(o.some(i=>i.toLowerCase()===".sdd"))return xe("deny","protected_configuration");if(t&&!t.some(i=>i==="."||i===n||n.startsWith(`${i}/`)))return xe("deny","delivery_path_not_allowed")}return xe("allow","delivery_paths_allowed")}function Qa(e,t){return t?e?xe("allow","capability_granted"):xe("deny","tool_not_enabled"):xe("deny","checkpoint_changed")}var wk=pp.string().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/);import xv,{Router as Av}from"express";import{z as Lv}from"zod";import{randomUUID as Za}from"node:crypto";function Vr(e,t){return e.id===t.id&&e.revision===t.revision&&e.contentHash===t.contentHash}function Ii(e){let{ref:t,...n}=e;return O({...n,ref:{id:t.id,revision:t.revision}})}function Wt(e,t){return{ok:!1,error:{code:e,message:t,correlationId:Za()}}}function Qr(e,t,n,o){let i=yn.safeParse(o);if(!i.success)return Wt("invalid_input","An explicit approval of an exact draft revision is required");if(n.kind!=="human"||!_.safeParse(n.id).success)return Wt("forbidden","Approval requires a verified human reviewer");let s=i.data.reviewed;return e.transaction(r=>{let a=r.currentReview(s.id),d=a&&t.resolve(n.id,a.projectId);if(!a||!d)return Wt("not_found","No review is available for this reviewer");let{artifact:c}=a;if(!Vr(s,c.ref)||Ii(c)!==s.contentHash)return Wt("conflict","The draft no longer matches the reviewed revision");if(!Vr(d.policy,a.pins.policy)||!Vr(d.configuration,a.pins.configuration))return Wt("conflict","Policy or configuration changed since review began");if(!r.sourcesAreCurrent(a))return Wt("conflict","A draft source is stale or restricted");let f=r.approvedRevision(s);if(f)return{ok:!0,ticket:f};if(a.state!=="needs_review")return Wt("conflict","The draft is not awaiting review");let l={schemaVersion:0,kind:"executable_ticket",approvedAgentTicket:s,approverId:n.id,approvedAt:new Date().toISOString(),policy:d.policy,configuration:d.configuration},u={id:Za(),revision:1},p=Rt.parse({...l,ref:{...u,contentHash:O({...l,ref:u})}});return r.saveApproval(a.projectId,p),{ok:!0,ticket:p}})}import{z as Ke}from"zod";var up=Ke.enum(["approval","approval_expired","held","failed"]),ln=Ke.strictObject({runId:_,eventSequence:Ke.int().positive(),kind:up}),Zr=ln.extend({workItem:v,title:Ke.string(),step:_,ordinal:Ke.int().positive(),occurredAt:Ke.iso.datetime(),deadline:Ke.iso.datetime().optional(),delivery:Ke.enum(["unread","acknowledged"]),acknowledgedAt:Ke.iso.datetime().optional()}),ec=Ke.strictObject({unread:Ke.int().nonnegative(),hasMore:Ke.boolean(),notifications:Ke.array(Zr).max(100)}),fp=Ke.strictObject({offset:Ke.string().regex(/^\d+$/).transform(Number).pipe(Ke.int().nonnegative()).optional()});import{z as rt}from"zod";var ji=rt.iso.datetime({offset:!0}),zn=rt.strictObject({from:ji,to:ji,offset:rt.int().nonnegative().default(0)}).refine(({from:e,to:t})=>Date.parse(e)<Date.parse(t),{path:["to"],message:"The end of the report period must follow its start"}),pn=rt.int().nonnegative(),mp=rt.strictObject({day:rt.iso.date(),configuration:v,ruleVersion:_,classification:rt.enum(["intent_intent","intent_implementation","implementation_implementation","claim_evidence"]),severity:rt.enum(["blocking","advisory"]),rankScore:rt.int().min(0).max(100).optional(),sensitivity:At.optional(),actions:pn,confirmed:pn,dismissed:pn,resolved:pn,dismissalRate:rt.number().min(0).max(1).nullable()}),Di=rt.strictObject({projectId:_,from:ji,to:ji,offset:pn,groups:rt.array(mp).max(100),hasMore:rt.boolean(),legacyUnversionedResolutions:pn});import{z as Y}from"zod";var eo="/api/sdd/v0/projects";var nc=Y.strictObject({reference:v,expected:v}),ic=or.extend({id:_,description:or.shape.description.max(2e4),sources:Y.array(v).max(100).default([])}),rc=Y.strictObject({id:_,revision:Yt,proposal:mt.omit({ref:!0})}),oc=wi.omit({projectId:!0}),sc=An,ac=Ei,cc=on,_p=Y.strictObject({runId:_,capturedAt:Y.iso.datetime(),workflow:v,policy:v,context:Ie,sources:Y.array(v),staleSources:Y.array(v),reanalysis:Y.discriminatedUnion("status",[Y.strictObject({status:Y.literal("matched"),asOf:Y.iso.datetime()}),Y.strictObject({status:Y.literal("mismatch"),asOf:Y.iso.datetime()}),Y.strictObject({status:Y.literal("unavailable"),reason:Y.enum(["legacy_context","capture_limit","unsupported_format","archive_integrity","reanalysis_failed"])})]),uncapturedInputs:Y.array(Y.string())}),dc=Y.strictObject({offset:Y.string().regex(/^\d+$/).transform(Number).pipe(Y.int().nonnegative().max(1e4)).optional()}),gp=dc.extend({filter:Ys.default("all")}),hp=Y.strictObject({after:Y.string().regex(/^\d+$/).transform(Number).pipe(Y.int().nonnegative()).optional()}),tc=Y.strictObject({reference:v}),wp=Y.strictObject({projectId:_,actorId:_,configuration:v,active:v.nullable()}),kp=Vt.extend({kind:Y.literal("work_item"),description:Y.string(),sources:Y.array(v).optional()}),lc=Y.object({assignee:_.optional(),deadline:Y.iso.datetime().optional(),expired:Y.boolean()}),Ep=Y.enum(["inbox","analyzing","needs_approval","ready","executing","review_delivery","done","blocked","failed","cancelled"]),vp=Y.object({run:dt,title:Y.string(),stage:Ep,assignment:lc.optional()}),yp=Y.object({runs:Y.array(vp).max(100),unstarted:Y.array(Y.object({ref:v,title:Y.string(),description:Y.string().optional(),sourceCount:Y.int().nonnegative()})).max(100),hasMore:Y.boolean()}),Tp=Y.object({item:Vt.extend({description:Y.string().optional(),sources:Y.array(v).optional()}),runs:Y.array(dt.pick({id:!0,state:!0}))}),Sp=Y.object({run:dt,item:Vt.extend({description:Y.string().optional(),sources:Y.array(v).optional()}),action:_,requiredRole:Y.enum(["approver","delivery_approver"]),assignment:lc.optional(),canAnswer:Y.boolean(),requiresTicket:Y.boolean(),executable:v.optional(),context:Ie.nullable(),contextReady:Y.boolean(),conflictCandidates:Is.optional(),commitApprovalPending:Y.boolean().optional(),drafts:Y.array(mt).max(20)}),Np=Y.object({current:v,prior:mt}),Rp=Et.extend({checks:Y.array(ui.extend({findingCount:Y.int().nonnegative()})).max(16).optional(),compliance:Y.array(Y.object({invariant:v,severity:Y.enum(["required","advisory"]),state:Y.enum(["passed","failed","unknown","waived","not_applicable"]),evidenceId:_.optional(),waiver:ba.optional()})).optional()}),Ht=Y.int().nonnegative(),bp=Y.strictObject({observedAt:Y.iso.datetime(),workflow:Y.strictObject({queued:Ht,running:Ht,waitingHuman:Ht,held:Ht,expiredLeases:Ht,oldestRunnableAt:Y.iso.datetime().nullable()}),capturedContext:Y.strictObject({missing:Ht,conflicted:Ht})}),Fe={diagnostics:{method:"get",path:"/:projectId/diagnostics",output:bp},importSource:{method:"post",path:"/:projectId/sources/import",body:Pr,output:ka},inspectSource:{method:"post",path:"/:projectId/sources/inspect",body:v,output:Ea},listSourceChanges:{method:"get",path:"/:projectId/changes",output:Gs},workflowNotifications:{method:"get",path:"/:projectId/notifications",output:ec},acknowledgeWorkflowNotification:{method:"post",path:"/:projectId/notifications/acknowledge",body:ln,output:Zr},conflictFeedbackReport:{method:"post",path:"/:projectId/conflict-feedback/report",body:zn,output:Di},sourceChangeAttention:{method:"get",path:"/:projectId/changes/attention",output:Vs},resolveSourceChange:{method:"post",path:"/:projectId/changes/:changeId/resolve",body:Wn,output:Hn},inspectArtifact:{method:"post",path:"/:projectId/artifacts/inspect",body:v,output:Sn},verifyEvidence:{method:"post",path:"/:projectId/evidence/verify",body:Nn,output:Et},confirmClaim:{method:"post",path:"/:projectId/knowledge/claims/confirm",body:Dn,output:ue},confirmDecisionLink:{method:"post",path:"/:projectId/knowledge/decision-links/confirm",body:Cn,output:Ae},searchKnowledge:{method:"get",path:"/:projectId/knowledge/entities",output:xr},retrieveKnowledge:{method:"post",path:"/:projectId/knowledge/retrieve",body:Ut,output:Or},lookupKnowledge:{method:"post",path:"/:projectId/knowledge/lookup",body:jn,output:Or.shape.matches.element.nullable()},proposeClaim:{method:"post",path:"/:projectId/knowledge/claims/propose",body:$n,output:ue},proposeLink:{method:"post",path:"/:projectId/knowledge/links/propose",body:Mn,output:Ae},listKnowledgeProposals:{method:"get",path:"/:projectId/knowledge/proposals",output:Hs},resolveKnowledgeProposal:{method:"post",path:"/:projectId/knowledge/proposals/resolve",body:Un,output:Lr},knowledgeOverview:{method:"get",path:"/:projectId/knowledge/overview",output:Fs},traverseKnowledge:{method:"post",path:"/:projectId/knowledge/traverse",body:an,output:Ar},status:{method:"get",path:"/:projectId",output:wp},logout:{method:"post",path:"/:projectId/session/revoke",output:Y.strictObject({revoked:Y.literal(!0)})},stageConfig:{method:"post",path:"/:projectId/config/revisions",body:sc,output:tc,large:!0},activateConfig:{method:"post",path:"/:projectId/config/activate",body:nc,output:tc},createWorkItem:{method:"post",path:"/:projectId/work-items",body:ic,output:kp},stageDraft:{method:"post",path:"/:projectId/drafts",body:rc,output:mt},approveDraft:{method:"post",path:"/:projectId/drafts/approve",body:yn,output:Rt},inspectWorkItem:{method:"post",path:"/:projectId/work-items/inspect",body:v,output:Tp},reviewInbox:{method:"get",path:"/:projectId/reviews",output:yp},inspectRunReview:{method:"get",path:"/:projectId/runs/:runId/review",output:Sp},startRun:{method:"post",path:"/:projectId/runs",body:oc,output:dt},inspectRun:{method:"get",path:"/:projectId/runs/:runId",output:Us},inspectPriorDraft:{method:"get",path:"/:projectId/runs/:runId/drafts/:draftId/prior",output:Np},inspectRunEvidence:{method:"get",path:"/:projectId/runs/:runId/evidence/:evidenceId",output:Rp},inspectPolicyAudit:{method:"get",path:"/:projectId/runs/:runId/policy/decisions",output:da},previewRunPolicy:{method:"get",path:"/:projectId/runs/:runId/policy",output:ca},inspectRunContext:{method:"get",path:"/:projectId/runs/:runId/context",output:Ie},replayRunContext:{method:"post",path:"/:projectId/runs/:runId/context/replay",body:v,output:_p},answerRun:{method:"post",path:"/:projectId/runs/:runId/answer",body:ac,output:dt},feedbackRunConflict:{method:"post",path:"/:projectId/runs/:runId/conflict-feedback",body:In,output:dt},cancelRun:{method:"post",path:"/:projectId/runs/:runId/cancel",body:cc,output:dt}};import{z as to}from"zod";var Ci=to.strictObject({projectId:_,state:to.enum(["analyzing","needs_review","refining"]),artifact:mt,pins:to.strictObject({policy:v,configuration:v})});function no(e){let t=We(e),n=ze(e),o=e.prepare(`
    SELECT document FROM sdd_agent_ticket_reviews
    WHERE ticket_id = ? ORDER BY revision DESC LIMIT 1
  `),i=e.prepare(`
    SELECT document FROM sdd_agent_ticket_reviews
    WHERE project_id = ? AND ticket_id = ? AND revision < ?
    ORDER BY revision DESC LIMIT 1
  `),s=e.prepare(`
    SELECT review.document FROM sdd_agent_ticket_reviews review
    WHERE review.project_id = ?
      AND json_extract(review.document, '$.artifact.workItem.id') = ?
      AND json_extract(review.document, '$.artifact.workItem.revision') = ?
      AND json_extract(review.document, '$.artifact.workItem.contentHash') = ?
      AND review.revision = (
        SELECT max(newer.revision) FROM sdd_agent_ticket_reviews newer
        WHERE newer.ticket_id = review.ticket_id
      )
    ORDER BY review.ticket_id LIMIT 20
  `),r=e.prepare(`
    INSERT INTO sdd_agent_ticket_reviews
      (ticket_id, revision, content_hash, project_id, document) VALUES (?, ?, ?, ?, ?)
  `),a=e.prepare(`
    SELECT document FROM sdd_executable_tickets
    WHERE ticket_id = ? AND revision = ? AND content_hash = ?
  `),d=e.prepare(`
    INSERT INTO sdd_executable_tickets
      (id, ticket_id, revision, content_hash, project_id, document)
    VALUES (?, ?, ?, ?, ?, ?)
  `),c={currentReview(l){let u=o.get(l);return u&&Ci.parse(JSON.parse(String(u.document)))},sourcesAreCurrent({projectId:l,artifact:u}){return[...n.getRevision(l,u.workItem)?.sources??[],...u.citations.map(({snapshot:m})=>m)].every(m=>t.isCurrentVisible(l,m))},approvedRevision(l){let u=a.get(l.id,l.revision,l.contentHash);return u&&Rt.parse(JSON.parse(String(u.document)))},saveApproval(l,u){let p=u.approvedAgentTicket;d.run(u.ref.id,p.id,p.revision,p.contentHash,l,JSON.stringify(u))}};return{...{transaction:l=>ae(e,()=>l(c))},inSnapshot:{transaction:l=>l(c)},previous(l,u){let p=i.get(l,u.id,u.revision);return p&&Ci.parse(JSON.parse(String(p.document)))},forItem(l,u){return s.all(l,u.id,u.revision,u.contentHash).map(p=>Ci.parse(JSON.parse(String(p.document))))},stageReview(l){let u=Ci.parse(l),{artifact:p,projectId:m}=u;if(Ii(p)!==p.ref.contentHash)throw new Error("Draft content does not match its revision hash");ae(e,()=>{let g=c.currentReview(p.ref.id);if(g&&(g.projectId!==m||g.artifact.ref.revision>=p.ref.revision))throw new Error("Draft revisions must advance within the same project");r.run(p.ref.id,p.ref.revision,p.ref.contentHash,m,JSON.stringify(u))})}}}var xp=["exact_id","exact_title","title_prefix","full_text","graph"];function Ap(e){let t=new Map(e?.matches.map(({relationship:i})=>[i.ref.id,i.epistemicStatus])),n=new Map,o={confirmed:0,derived:1,inferred:2};for(let{relationship:i,path:s}of e?.matches??[]){let r=s.some(({id:f})=>t.get(f)==="inferred")?"inferred":s.some(({id:f})=>t.get(f)==="derived")?"derived":"confirmed",a=r!=="inferred"&&["constrained_by","depends_on"].includes(i.predicate),d={path:s,predicate:i.predicate,trust:r,required:a},c=n.get(i.object.id)?.detail;(!c||a&&!c.required||a===c.required&&o[r]<o[c.trust])&&n.set(i.object.id,{revision:i.object.revision,detail:d})}return n}function io(e){let t=vt(e),n=yi(e),o=e.prepare(`
    WITH targets AS MATERIALIZED (
      SELECT key AS id,
        json_extract(value, '$.revision') AS revision,
        json_extract(value, '$.detail.required') AS required,
        json_extract(value, '$.detail.trust') AS trust,
        json_array_length(value, '$.detail.path') AS depth
      FROM json_each($related)
    ), candidates AS MATERIALIZED (
      SELECT kind, document_id, revision,
        CASE
          WHEN document_id = $query COLLATE NOCASE THEN 0
          WHEN title = $query COLLATE NOCASE THEN 1
          WHEN instr(lower(title), lower($query)) = 1 THEN 2
          ELSE 3
        END AS rank,
        CASE WHEN $any = 1 THEN (
          SELECT count(*) FROM json_each($terms) term
          WHERE instr(lower(coalesce(title, '') || ' ' || document_id || ' ' || coalesce(body, '')), term.value) > 0
        ) ELSE 0 END AS coverage,
        bm25(sdd_knowledge_fts) AS bm25_score,
        CASE WHEN instr(highlight(sdd_knowledge_fts, 3, char(1), char(2)), char(1)) > 0
          OR body IS NULL THEN snippet(sdd_knowledge_fts, 3, '', '', ' \u2026 ', 24)
          ELSE snippet(sdd_knowledge_fts, 4, '', '', ' \u2026 ', 24)
        END AS snippet
      FROM sdd_knowledge_fts
      WHERE sdd_knowledge_fts MATCH $match AND project_id = $project
        AND ($type IS NULL OR kind = $type)
        AND ($documentId IS NULL OR document_id = $documentId)
    ), visible AS (
      SELECT c.*, entity.document, entity.entity_id AS subject FROM candidates c
      CROSS JOIN sdd_knowledge_entity_revisions entity
        ON c.kind = 'entity' AND entity.project_id = $project
        AND entity.entity_id = c.document_id AND entity.revision = c.revision
      WHERE $truthDomain IS NULL AND ($entityKind IS NULL OR json_extract(entity.document, '$.kind') = $entityKind)
        AND ${tt("entity","$scopes")}
      UNION ALL
      SELECT c.*, a.document, a.subject_id AS subject FROM candidates c
      CROSS JOIN sdd_knowledge_assertions a ON c.kind = 'claim' AND a.project_id = $project
        AND a.assertion_id = c.document_id AND a.revision = c.revision
      WHERE $entityKind IS NULL AND ${gt}
      UNION ALL
      SELECT c.*, source.document, NULL AS subject FROM candidates c
      CROSS JOIN sdd_source_snapshots source ON c.kind = 'source' AND source.project_id = $project
        AND source.source_id = c.document_id AND source.revision = c.revision
      WHERE $entityKind IS NULL AND $truthDomain IS NULL AND ${_t("source","$scopes")}
      UNION ALL
      SELECT c.*, evidence.document, a.subject_id AS subject FROM candidates c
      CROSS JOIN sdd_knowledge_evidence_refs evidence ON c.kind = 'evidence' AND evidence.project_id = $project
        AND evidence.evidence_id = c.document_id AND evidence.revision = c.revision
      JOIN sdd_knowledge_assertions a ON a.project_id = evidence.project_id
        AND a.assertion_id = evidence.claim_id AND a.revision = evidence.claim_revision
        AND a.content_hash = evidence.claim_hash
      WHERE $entityKind IS NULL AND ${Ln} AND ${gt}
        AND a.revision = (
          SELECT max(newer.revision) FROM sdd_knowledge_assertions newer
          WHERE newer.project_id = a.project_id AND newer.assertion_id = a.assertion_id
        )
      UNION ALL
      SELECT 'entity', entity.entity_id, entity.revision, 4, 0, 0,
        substr(coalesce(json_extract(entity.document, '$.description'), json_extract(entity.document, '$.name')), 1, 240),
        entity.document, entity.entity_id
      FROM targets
      CROSS JOIN sdd_knowledge_entity_revisions entity ON entity.project_id = $project
        AND entity.entity_id = targets.id AND entity.revision = targets.revision
      LEFT JOIN candidates c ON c.kind = 'entity' AND c.document_id = entity.entity_id
      WHERE c.document_id IS NULL AND $documentId IS NULL AND $truthDomain IS NULL
        AND ($type IS NULL OR $type = 'entity')
        AND ($entityKind IS NULL OR json_extract(entity.document, '$.kind') = $entityKind)
        AND ${tt("entity","$scopes")}
    )
    SELECT visible.kind, rank, snippet, document, subject FROM visible
    LEFT JOIN targets ON targets.id = visible.subject
    ORDER BY CASE WHEN visible.kind = 'entity' AND targets.required = 1 THEN 0 ELSE 1 END,
      rank, coverage DESC, bm25_score ASC,
      CASE targets.trust WHEN 'confirmed' THEN 0 WHEN 'derived' THEN 1 WHEN 'inferred' THEN 2 ELSE 3 END,
      targets.depth, visible.kind, document_id
    LIMIT $limit OFFSET $offset
  `),i=e.prepare(`
    SELECT a.document FROM sdd_knowledge_assertions a
    WHERE a.project_id = $project AND a.kind = 'claim'
      AND a.lifecycle = 'active'
      AND a.revision = (
        SELECT max(other.revision) FROM sdd_knowledge_assertions other
        WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
      )
      AND NOT (${gt})
      AND json_extract(a.document, '$.freshness') = 'stale'
    ORDER BY a.assertion_id LIMIT 25
  `),s=e.prepare(`
    SELECT evidence.document FROM sdd_knowledge_evidence_refs evidence
    WHERE evidence.project_id = $project AND evidence.claim_id = $id
      AND evidence.claim_revision = $revision AND evidence.claim_hash = $hash
      AND ${Ln}
    ORDER BY evidence.evidence_id LIMIT 101
  `);function r(l,u,p=[],m){let g=_.parse(l),h=Ut.parse(u),y=[...new Set(h.query.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)??[])].slice(0,32),b=Buffer.from(g).toString("hex"),w=h.matchMode==="any",I=y.map(k=>`"${k}"*`).join(w?" OR ":" AND "),M=new Date().toISOString(),$=JSON.stringify(p),j=h.graph&&t.traverseSnapshot(g,{...h.graph,scopes:[...p],asOf:M}),W=Ap(j);return{project:g,request:h,now:M,graphResult:j,related:W,scopes:$,hasCandidates:y.length>0||W.size>0,parameters:{$project:g,$query:h.query,$match:I?`project_token : "${b}" AND {document_id title body} : (${I})`:'project_token : "none"',$related:JSON.stringify(Object.fromEntries(W)),$any:Number(w),$terms:JSON.stringify(y),$type:h.recordType??null,$documentId:m??null,$entityKind:h.kind??null,$truthDomain:h.truthDomain??null,$scopes:$,$now:M,$limit:h.limit+1,$offset:h.offset}}}function a(l,u,p=[],m){let{project:g,request:h,now:y,graphResult:b,related:w,scopes:I,hasCandidates:M,parameters:$}=r(l,u,p,m),j=M?o.all($):[],W=!1,k=h.query.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)??[];if(!m&&j.length===0&&h.matchMode==="auto"&&h.offset===0&&/\s/.test(h.query.trim())&&new Set(k).size>1){let P=r(l,{...u,matchMode:"any"},p,m);P.hasCandidates&&(j=o.all(P.parameters),j.length>0&&(W=!0))}let S=j.slice(0,h.limit).map(P=>{let K=JSON.parse(String(P.document)),V=xp[Number(P.rank)],se=String(P.snippet),z=w.get(String(P.subject))?.detail,G=z&&{related:{...z,required:P.kind==="entity"&&z.required}};switch(P.kind){case"entity":return{rank:V,snippet:se,...G,record:{type:"entity",entity:De.parse(K)}};case"source":return{rank:V,snippet:se,...G,record:{type:"source",source:ft.parse(K)}};case"evidence":return{rank:V,snippet:se,...G,subjectId:_.parse(P.subject),record:{type:"evidence",evidence:et.parse(K)}};case"claim":{let re=ue.parse(K),Q=s.all({$project:g,$id:re.ref.id,$revision:re.ref.revision,$hash:re.ref.contentHash,$scopes:I});return{rank:V,snippet:se,...G,record:{type:"claim",claim:re,evidence:Q.slice(0,100).map(oe=>et.parse(JSON.parse(String(oe.document)))),evidenceTruncated:Q.length>100}}}default:throw new Error("Unexpected knowledge index record")}}),A;if(h.graph){let P=new Map([[h.graph.start,[]]]);for(let[V,{detail:se}]of w)se.trust!=="inferred"&&P.set(V,se.path);let K=n(g,P,y,51,p);A={blockingConflicts:K.slice(0,50),conflictsTruncated:K.length>50}}let C;if(!m&&k.length>0){let P=[...new Set(k)].slice(0,8),V=i.all({$project:g,$scopes:I,$now:y,$truthDomain:h.truthDomain??null}).map(se=>ue.parse(JSON.parse(String(se.document)))).filter(se=>P.some(z=>se.statement.toLowerCase().includes(z))).slice(0,10).map(se=>({ref:se.ref,kind:"claim",name:se.subject.id,reason:`Stale claim excluded from primary results: ${se.statement.slice(0,160)}`,freshness:"stale"}));V.length&&(C=V)}let F=h.offset+h.limit;return{nextOffset:j.length>h.limit&&F<=1e4?F:null,...W&&{relaxedMatch:!0},...C&&{staleWarnings:C},matches:S,...b&&{graph:b,...A}}}function d(l,u,p=[]){return Re(e,()=>a(l,u,p))}function c(l,u){let{recordType:p,ref:m}=u,h=a(l,{query:m.id.slice(0,240),recordType:p,limit:1},[],m.id).matches[0];if(!h)return;let{record:y}=h,b=y.type==="claim"?y.claim.ref:y.type==="entity"?y.entity.ref:y.type==="source"?y.source.ref:y.evidence.ref;if(!(b.revision!==m.revision||b.contentHash!==m.contentHash))return h}function f(l,u){return Re(e,()=>{let{parameters:p}=r(l,u);return e.prepare(`EXPLAIN QUERY PLAN ${o.sourceSQL}`).all(p).map(({detail:m})=>String(m))})}return Object.assign(d,{inSnapshot:a,lookup:c,explain:f})}import{z as pc}from"zod";var uc=/^sddh_[A-Za-z0-9_-]{43}$/,bE=pc.string().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/),xE=pc.enum(["viewer","developer","approver"]);import{randomUUID as gc}from"node:crypto";import{z as hc}from"zod";var fc={approvalAccepted:!1,changesRequested:!1,verificationPassed:!1,contextReady:!1,contextConflicted:!1};function Ce(e,t){let n=e.steps.find(({id:o})=>o===t);if(!n)throw new Error("Pinned workflow step is unavailable");return n}function ro(e,t){let n=e.outputs??[];if(Object.keys(t).length!==n.length||n.some(o=>!Object.hasOwn(t,o)))throw new Error("Outputs must match the pinned workflow step");return t}function oo(e,t){if(!e.transitions.length)return{terminal:!0};let n=e.transitions.find(({condition:o})=>!o||gi(o)(t));return n?{terminal:!1,step:n.to}:{terminal:!1,step:void 0}}function mc(e,t){return e.control?.kind!=="effect"&&t<(e.retry?.attempts??1)}function _c(e){let t=Je(e),n=e.prepare(`
    WITH eligible AS (
      SELECT e.sequence, e.run_id, e.actor_id, date(e.occurred_at) AS day,
        json_extract(e.payload, '$.conflictFeedback.configuration') AS configuration,
        json_extract(e.payload, '$.conflictFeedback.ruleVersion') AS rule_version,
        json_extract(e.payload, '$.conflictFeedback.classification') AS classification,
        json_extract(e.payload, '$.conflictFeedback.severity') AS severity,
        json_extract(e.payload, '$.conflictFeedback.ranking.rankScore') AS rank_score,
        json_extract(e.payload, '$.conflictFeedback.ranking.sensitivity') AS sensitivity,
        json_extract(e.payload, '$.conflictFeedback.conflict.contentHash') AS conflict_hash,
        json_extract(e.payload, '$.conflictFeedback.disposition') AS disposition
      FROM sdd_workflow_runs r
      JOIN sdd_workflow_events e ON e.run_id = r.id
      WHERE r.project_id = $project
        AND e.type IN ('conflict.feedback', 'conflict.resolved')
        AND e.actor_id IS NOT NULL
        AND json_type(e.payload, '$.conflictFeedback') = 'object'
        AND julianday(e.occurred_at) >= julianday($from)
        AND julianday(e.occurred_at) < julianday($to)
    ), latest AS (
      SELECT *, row_number() OVER (
        PARTITION BY day, run_id, actor_id, conflict_hash,
          CASE WHEN disposition = 'resolve' THEN sequence ELSE 0 END
        ORDER BY sequence DESC
      ) AS position
      FROM eligible
    )
    SELECT day, configuration, rule_version, classification, severity,
      rank_score, sensitivity, count(*) AS actions,
      sum(CASE WHEN position = 1 AND disposition = 'confirm' THEN 1 ELSE 0 END) AS confirmed,
      sum(CASE WHEN position = 1 AND disposition = 'dismiss' THEN 1 ELSE 0 END) AS dismissed,
      sum(CASE WHEN disposition = 'resolve' THEN 1 ELSE 0 END) AS resolved
    FROM latest
    GROUP BY day, configuration, rule_version, classification, severity, rank_score, sensitivity
    ORDER BY day DESC, configuration, rule_version, classification, severity, rank_score, sensitivity
    LIMIT 101 OFFSET $offset
  `),o=e.prepare(`
    SELECT count(*) AS count
    FROM sdd_workflow_runs r
    JOIN sdd_workflow_events e ON e.run_id = r.id
    WHERE r.project_id = $project AND e.type = 'conflict.resolved'
      AND json_type(e.payload, '$.conflictFeedback') IS NULL
      AND julianday(e.occurred_at) >= julianday($from)
      AND julianday(e.occurred_at) < julianday($to)
  `);return(i,s,r)=>Re(e,()=>{if(!t.authorize(i,s,"policy.configure"))throw new Error("Actor is not authorized for this workflow operation");let a=zn.parse(r),d={$project:s,$from:a.from,$to:a.to},c=n.all({...d,$offset:a.offset});return Di.parse({projectId:s,...a,hasMore:c.length>100,legacyUnversionedResolutions:Number(o.get(d)?.count??0),groups:c.slice(0,100).map(f=>{let l=Number(f.confirmed),u=Number(f.dismissed);return{day:f.day,configuration:JSON.parse(String(f.configuration)),ruleVersion:f.rule_version,classification:f.classification,severity:f.severity,...f.rank_score!==null&&{rankScore:Number(f.rank_score)},...f.sensitivity!==null&&{sensitivity:JSON.parse(String(f.sensitivity))},actions:Number(f.actions),confirmed:l,dismissed:u,resolved:Number(f.resolved),dismissalRate:l+u?u/(l+u):null}})})})}var Op={timeoutMs:3e5},wc=e=>e.terminal??(e.control?.kind==="human_review"?"waiting_human":"queued");function so(e,t=()=>new Date,n,o,i){let s=Je(e),r=xt(e),a=ct(e),d=ze(e),c=bi(e),f=Ma(e),l=pa(e),u=l.record,p=no(e),m=We(e),g=ja(e),h=Ca(e),y=e.prepare(`
    SELECT executable_ref, session_id FROM sdd_workflow_effect_approvals
    WHERE run_id = ? AND ordinal < ? ORDER BY ordinal DESC LIMIT 1
  `),b=e.prepare(`
    SELECT json_extract(document, '$.outcome') AS outcome,
           json_extract(document, '$.reason') AS reason,
           json_extract(document, '$.changedPathsHash') AS paths_hash
    FROM sdd_policy_decisions
    WHERE project_id = ? AND run_id = ? AND ordinal = ? AND actor_id = ?
      AND json_extract(document, '$.phase') = ?
      AND json_extract(document, '$.resource') = ?
      AND json_extract(document, '$.version') = ?
    ORDER BY sequence DESC LIMIT 1
  `),w=e.prepare(`
    SELECT id FROM sdd_workflow_runs WHERE project_id = ?
    ORDER BY CASE state WHEN 'waiting_human' THEN 0 WHEN 'held' THEN 1 ELSE 2 END,
      updated_at DESC, id LIMIT 101 OFFSET ?
  `),I=e.prepare(`
    SELECT id, state FROM sdd_workflow_runs
    WHERE project_id = ?
      AND json_extract(work_item_ref, '$.id') = ?
      AND json_extract(work_item_ref, '$.revision') = ?
      AND json_extract(work_item_ref, '$.contentHash') = ?
    ORDER BY updated_at DESC, id
  `),M=e.prepare(`
    SELECT revision.document
    FROM sdd_knowledge_entities entity
    JOIN sdd_knowledge_entity_revisions revision
      ON revision.project_id = entity.project_id AND revision.entity_id = entity.entity_id
    WHERE entity.project_id = ? AND entity.kind = 'work_item'
      AND revision.revision = (
        SELECT max(newer.revision) FROM sdd_knowledge_entity_revisions newer
        WHERE newer.project_id = entity.project_id AND newer.entity_id = entity.entity_id
      )
      AND NOT EXISTS (
        SELECT 1 FROM sdd_workflow_runs run
        WHERE run.project_id = revision.project_id
          AND json_extract(run.work_item_ref, '$.id') = revision.entity_id
          AND json_extract(run.work_item_ref, '$.revision') = revision.revision
          AND json_extract(run.work_item_ref, '$.contentHash') = revision.content_hash
      )
      AND ${tt("revision","'[]'")}
    ORDER BY revision.created_at DESC, revision.entity_id LIMIT 101 OFFSET ?
  `),$=e.prepare(`
    SELECT r.*, s.step_id, s.attempt, s.available_at, s.lease_id, s.lease_actor, s.lease_credential, s.lease_until
    FROM sdd_workflow_runs r
    JOIN sdd_workflow_steps s ON s.run_id = r.id AND s.ordinal = r.current_step
    WHERE r.id = ?
  `),j=e.prepare(`
    SELECT id, request_hash FROM sdd_workflow_runs WHERE project_id = ? AND actor_id = ? AND request_id = ?
  `),W=e.prepare(`
    INSERT INTO sdd_workflow_runs
      (id, project_id, actor_id, request_id, request_hash, config_revision, config_hash,
       policy_ref, workflow_ref, work_item_ref, state, current_step, version, flags, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?)
  `),k=e.prepare(`
    INSERT INTO sdd_workflow_steps (run_id, ordinal, step_id, state, available_at)
    VALUES (?, ?, ?, ?, ?)
  `),S=e.prepare(`
    UPDATE sdd_workflow_steps SET state = ?, outputs = ?, available_at = ?,
      lease_id = NULL, lease_actor = NULL, lease_credential = NULL, lease_until = NULL
    WHERE run_id = ? AND ordinal = ?
  `),A=e.prepare(`
    UPDATE sdd_workflow_runs SET state = ?, current_step = ?, version = version + 1, flags = ?, updated_at = ?
    WHERE id = ? AND version = ?
  `),C=e.prepare(`
    INSERT INTO sdd_workflow_events (run_id, ordinal, version, type, actor_id, payload, occurred_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),F=e.prepare(`
    SELECT r.id FROM sdd_workflow_runs r JOIN sdd_workflow_steps s
      ON s.run_id = r.id AND s.ordinal = r.current_step
    WHERE r.project_id = ? AND r.state = 'queued' AND s.available_at <= ?
      AND (? IS NULL OR r.id = ?)
    ORDER BY s.available_at, r.created_at, r.id LIMIT 1
  `),P=e.prepare(`
    UPDATE sdd_workflow_steps SET state = 'running', attempt = attempt + 1, lease_id = ?,
      lease_actor = ?, lease_credential = ?, lease_until = ?
    WHERE run_id = ? AND ordinal = ?
  `),K=e.prepare(`
    SELECT r.id FROM sdd_workflow_runs r JOIN sdd_workflow_steps s
      ON s.run_id = r.id AND s.ordinal = r.current_step
    WHERE r.project_id = ? AND r.state = 'running' AND s.lease_until <= ?
    ORDER BY s.lease_until, r.id LIMIT 100
  `),V=e.prepare(`
    SELECT outputs FROM sdd_workflow_steps WHERE run_id = ? AND step_id = ?
      AND ordinal < ? AND state = 'succeeded' ORDER BY ordinal DESC LIMIT 1
  `),se=e.prepare(`
    SELECT request_hash, response FROM sdd_workflow_commands
    WHERE run_id = ? AND actor_id = ? AND request_id = ?
  `),z=e.prepare(`
    INSERT INTO sdd_workflow_commands (run_id, actor_id, request_id, request_hash, response)
    VALUES (?, ?, ?, ?, ?)
  `),G=e.prepare(`
    SELECT json_extract(payload, '$.verificationEvidence') AS evidence_id
    FROM sdd_workflow_events WHERE run_id = ? AND type = 'step.completed'
      AND json_type(payload, '$.verificationEvidence') = 'text'
    ORDER BY sequence DESC LIMIT 1
  `),re=e.prepare(`
    SELECT sequence, ordinal, version, type, actor_id, payload, occurred_at
    FROM sdd_workflow_events WHERE run_id = ? AND sequence > ? ORDER BY sequence LIMIT 100
  `);function Q(N){let R=$.get(N);if(!R)throw new Error("Workflow run is unavailable");let T=String(R.project_id),E=dt.parse({id:R.id,projectId:T,actorId:R.actor_id,workflow:JSON.parse(String(R.workflow_ref)),policy:JSON.parse(String(R.policy_ref)),workItem:JSON.parse(String(R.work_item_ref)),configuration:{id:T,revision:R.config_revision,contentHash:R.config_hash},state:R.state,step:R.step_id,ordinal:R.current_step,version:R.version,attempt:R.attempt});return{row:R,snapshot:E,flags:JSON.parse(String(R.flags))}}function oe(N){let R=a.get(N.configuration)?.workflows.find(({ref:T})=>T.id===N.workflow.id&&T.revision===N.workflow.revision&&T.contentHash===N.workflow.contentHash);if(!R)throw new Error("Pinned workflow definition is unavailable");return R.definition}function ie(N,R,T){let E=s.authorize(_.parse(N),R,T);if(!E)throw new Error("Actor is not authorized for this workflow operation");return E}function ke(N,R){let T=bt.parse(N);if(T.kind!=="runner"||!r.canAct(T,R,"workflow.execute"))throw new Error("A project-scoped runner credential is required");return T}function qe(N,R,T,E,x){if(N.state!=="running"||R.lease_id!==E||R.lease_actor!==T.id||R.lease_credential!==T.credentialId||typeof R.lease_until!="string"||R.lease_until<=x)throw new Error("Current workflow lease is unavailable or expired")}function at(N,R,T,E,x=!0){let D=R.control;if(D?.kind!=="effect")return{decision:xe("deny","step_capability_mismatch"),authorization:void 0,deliveryPaths:void 0,requiresRepositoryCheck:!1};let U=a.get(N.configuration)?.manifest,q=U?.policy.capabilities.find(({id:ne})=>ne===D.capability),H=E&&T===D.capability?c.effect(N,D.requiresApproval):void 0,J=q?.kind==="deliver"&&H?G.get(N.id)?.evidence_id:void 0,Z=typeof J=="string"&&H?n?.deliveryProof(N.projectId,N.id,J,H.bundle):void 0,de=Z&&H&&(!Z.executable||O(Z.executable)===O(H.executable))?Z:void 0,ee=Yr({requested:T,declared:D.capability,action:R.action,capability:q,ready:!!H,verifiedRepository:de?.repository});if(ee.outcome==="allow"&&q?.kind==="deliver"&&de){let ne=h.get(N.projectId,N.id,de.repository);ne&&(ne.commit!==de.commit||ne.diffHash!==de.diffHash||!Qi(ne,J))&&(ee=xe("deny","commit_approval_required"))}let fe=q?.kind==="execute"?H?.gitBaselines:new Map,me=q?.kind==="execute"?g.list(N.projectId,N.id):[];if(ee.outcome==="allow"&&x){(!fe||me.some(ne=>fe.get(ne.repository)!==ne.baseCommit||O(ne.context)!==O(H?.bundle??null)||O(ne.executable)!==O(H?.executable??null)))&&(ee=xe("deny","repository_head_unavailable"));for(let[ne,le]of fe??[]){if(ee.outcome==="deny")break;let we=U?.repositories.find(({id:pe})=>pe===ne)?.path;try{let pe=we&&o?.(we,me.find(Se=>Se.repository===ne));if(pe===le)continue;ee=xe("deny",pe?"repository_head_changed":"repository_head_unavailable")}catch{ee=xe("deny","repository_head_unavailable")}break}}return{decision:ee,requiresRepositoryCheck:q?.kind==="execute"&&(!fe||fe.size>0||me.length>0),...ee.outcome==="allow"&&H&&{authorization:{sessionId:H.sessionId,bundle:H.bundle,executable:H.executable,...de&&typeof J=="string"&&{verificationEvidence:J,verificationBinding:de}},deliveryPaths:q?.deliveryPaths}}}function ss(N,R,T,E,x){C.run(N.id,N.ordinal,N.version,R,T,JSON.stringify(E),x)}function Ye(N,R,T,E,x,D,U,q){if(A.run(R,T,JSON.stringify(E),q,N.id,N.version).changes!==1)throw new Error("Workflow checkpoint has changed");let{snapshot:J}=Q(N.id);return ss(J,x,D,U,q),J}function as(N,R,T,E,x,D,U,q={}){let H=oo(R,E);if(S.run("succeeded",JSON.stringify(T),U,N.id,N.ordinal),H.terminal)return Ye(N,"succeeded",N.ordinal,E,D,x,q,U);if(!H.step)return Ye(N,"held",N.ordinal,E,D,x,{...q,reason:"no_matching_transition"},U);let J=Ce(oe(N),H.step),Z=wc(J);return k.run(N.id,N.ordinal+1,H.step,Z,U),Ye(N,Z,N.ordinal+1,E,D,x,{...q,completedStep:N.ordinal},U)}function Yi(N,R,T,E,x,D){let U=x!=="repository_head_changed"&&x!=="repository_head_unavailable"&&x!=="repository_head_check_missing"&&mc(R,N.attempt),q=U?"queued":R.control?.kind==="effect"?"held":"failed",H=U?new Date(Date.parse(D)+(R.retry?.delayMs??0)).toISOString():D;return S.run(q,null,H,N.id,N.ordinal),Ye(N,q,N.ordinal,T,"step.failed",E,{reason:x,retry:U},D)}function Vi(N,R,T,E,x){let D=se.get(N.id,R,T);if(D){if(D.request_hash!==E)throw new Error("Workflow request key was reused with different input");return dt.parse(JSON.parse(String(D.response)))}let U=x();return z.run(N.id,R,T,E,JSON.stringify(U)),U}function wn(N,R){let T=new Set(oe(N).steps.flatMap(E=>E.control?.kind==="effect"&&E.control.requiresApproval===R.id?[E.control.capability]:[]));return{gatesEffect:T.size>0,delivery:a.get(N.configuration)?.manifest.policy.capabilities.some(E=>E.kind==="deliver"&&T.has(E.id))??!1}}function cs(N,R,T){ie(N,R,"project.read");let E=!!s.authorize(N,R,"ticket.approve"),x=!!s.authorize(N,R,"policy.configure"),D=[];for(let U of f.eligible(R,N,E,x,T)){let{snapshot:q,row:H}=Q(U.runId),J,Z,de=U.occurredAt;if(q.state==="waiting_human"){let ne=Ce(oe(q),q.step);if(ne.control?.kind!=="human_review")continue;let le=Gt(ne,String(H.available_at)),we=E&&(!le?.assignee||le.assignee===N)&&(!wn(q,ne).delivery||!!s.authorize(N,R,"delivery.approve"));if(Z=le?.deadline,le?.expired&&Z){if(!we&&!x&&q.actorId!==N)continue;J="approval_expired",de=Z}else{if(!we)continue;J="approval"}}else if(q.state==="held"||q.state==="failed")J=q.state;else continue;let ee={runId:q.id,eventSequence:U.eventSequence,kind:J},fe=f.acknowledgedAt(N,ee),me=d.getRevision(R,q.workItem);D.push({...ee,workItem:q.workItem,title:me&&kn(R,me)?me.name:q.workItem.id,step:q.step,ordinal:q.ordinal,occurredAt:de,deadline:Z,delivery:fe?"acknowledged":"unread",acknowledgedAt:fe})}return D.sort((U,q)=>q.occurredAt.localeCompare(U.occurredAt)||q.eventSequence-U.eventSequence)}function Pd(N,R){switch(N.state){case"succeeded":return"done";case"held":return"blocked";case"failed":return"failed";case"cancelled":return"cancelled"}if(R.action==="verify-workspace"||R.control?.kind==="human_review"&&wn(N,R).delivery)return"review_delivery";if(R.control?.kind==="effect"){let{capability:T}=R.control;return a.get(N.configuration)?.manifest.policy.capabilities.find(({id:x})=>x===T)?.kind==="deliver"?"review_delivery":N.state==="queued"?"ready":"executing"}return N.state==="waiting_human"?"needs_approval":N.state==="queued"&&N.ordinal===1&&N.attempt===0&&R.action==="parse-intent"?"inbox":"analyzing"}function Gt(N,R){if(N.control?.kind!=="human_review")return;let{assignee:T,deadlineMs:E}=N.control;if(!T&&!E)return;let x=E?new Date(Date.parse(R)+E).toISOString():void 0;return{assignee:T,deadline:x,expired:x!==void 0&&t().toISOString()>=x}}function ds(N){let R=y.get(N.id,N.ordinal);return R&&v.parse(JSON.parse(String(R.executable_ref)))}function ls(N){let R=G.get(N.id)?.evidence_id;return g.list(N.projectId,N.id).some(({repository:T})=>{let E=h.get(N.projectId,N.id,T);return!!E&&!Qi(E,R)})}function Qi(N,R){let{projectId:T,runId:E,repository:x}=N.worktree,D=h.approval(T,E,x);return!!D&&D.verificationEvidence===R&&O(D.candidate)===O(N)}function di(N){let R=y.get(N.id,N.ordinal),T=R&&v.parse(JSON.parse(String(R.executable_ref))),E=R&&T&&c.verification(N,String(R.session_id),T);if(!E||!T)throw new Error("Verification requires the current Context Session and approved ExecutableTicket");return{context:E,executable:T}}function kn(N,R){return(R.sources??[]).every(T=>m.isPublicHistory(N,T))}function Zi(N,R){let T=d.getRevision(N.projectId,N.workItem);return O(R.workItem)===O(N.workItem)&&!!T&&kn(N.projectId,T)&&R.citations.every(({snapshot:E})=>m.isCurrentVisible(N.projectId,E))}function ps(N,R,T,E){let x=bt.parse(N);if(!r.canAct(x,R,"project.read"))throw new Error("Workflow query is unauthorized");let{snapshot:D,row:U}=Q(_.parse(T));if(D.projectId!==R)throw new Error("Workflow run is unavailable");let q=Ce(oe(D),D.step),H=!!E&&x.kind==="runner"&&r.canAct(x,R,"workflow.execute")&&D.state==="running"&&U.lease_id===E&&U.lease_actor===x.id&&U.lease_credential===x.credentialId&&String(U.lease_until)>t().toISOString(),J=H&&q.control?.kind!=="effect"&&!["discover-context","verify-workspace"].includes(q.action);return{...D,canSubmit:J,knowledgeTools:H?q.knowledgeTools??[]:[]}}return{start(N,R){let T=wi.parse(R);return ae(e,()=>{let E=ie(N,T.projectId,"workflow.start"),x=O(T),D=j.get(T.projectId,N,T.requestId);if(D){if(D.request_hash!==x)throw new Error("Workflow request key was reused with different input");return Q(String(D.id)).snapshot}let U=a.get(E.configuration),q=U?.ref.id===T.projectId&&U.workflows.find(({ref:fe})=>fe.id===T.workflowId),H=d.getRevision(T.projectId,T.workItem);if(!q||H?.kind!=="work_item")throw new Error("An active workflow and exact Work Item revision are required");let J=gc(),Z=t().toISOString(),de=wc(Ce(q.definition,q.definition.start));W.run(J,T.projectId,N,T.requestId,x,U.ref.revision,U.ref.contentHash,JSON.stringify(E.policy),JSON.stringify(q.ref),JSON.stringify(T.workItem),de,JSON.stringify(fc),Z,Z),k.run(J,1,q.definition.start,de,Z);let{snapshot:ee}=Q(J);return ss(ee,"run.started",N,{},Z),ee})},inspect(N,R,T=0,E){return Re(e,()=>{let{snapshot:x}=Q(_.parse(R));if(E!==void 0&&x.projectId!==E)throw new Error("Workflow run is unavailable");return ie(N,x.projectId,"project.read"),{run:x,events:re.all(R,hc.int().nonnegative().parse(T)).map(D=>({sequence:Number(D.sequence),ordinal:Number(D.ordinal),version:Number(D.version),type:String(D.type),actorId:D.actor_id===null?null:String(D.actor_id),occurredAt:String(D.occurred_at),payload:JSON.parse(String(D.payload))}))}})},inspectWorkItem(N,R,T){return Re(e,()=>{ie(N,R,"project.read");let E=d.getRevision(R,T);return E?.kind!=="work_item"||!kn(R,E)?null:{item:E,runs:I.all(R,T.id,T.revision,T.contentHash)}})},reviewInbox(N,R,T=0){return Re(e,()=>{ie(N,R,"project.read");let E=w.all(R,T),x=M.all(R,T);return{hasMore:(E.length>100||x.length>100)&&T<1e4,unstarted:x.slice(0,100).map(({document:D})=>{let U=De.parse(JSON.parse(String(D)));return{ref:U.ref,title:U.name,description:U.description,sourceCount:U.sources?.length??0}}),runs:E.slice(0,100).map(({id:D})=>{let{snapshot:U,row:q}=Q(String(D)),H=Ce(oe(U),U.step),J=d.getRevision(R,U.workItem);return{run:U,stage:Pd(U,H),assignment:U.state==="waiting_human"?Gt(H,String(q.available_at)):void 0,title:J&&kn(R,J)?J.name:U.workItem.id}})}})},inspectReview(N,R,T){return Re(e,()=>{let{snapshot:E,row:x}=Q(T);if(E.projectId!==R)throw new Error("Workflow run is unavailable");ie(N,R,"project.read");let D=d.getRevision(R,E.workItem);if(!D)throw new Error("Workflow run is unavailable");let U=Ce(oe(E),E.step),{gatesEffect:q,delivery:H}=wn(E,U),J=Gt(U,String(x.available_at)),Z=E.state==="waiting_human"&&!J?.expired&&(!J?.assignee||J.assignee===N)&&U.control?.kind==="human_review"&&!!s.authorize(N,R,"ticket.approve")&&(!H||!!s.authorize(N,R,"delivery.approve")),de=kn(R,D),ee=c.inspectContext(E);return{run:E,item:de?{...D,sources:D.sources?.filter(fe=>m.isCurrentVisible(R,fe))}:{schemaVersion:D.schemaVersion,ref:D.ref,kind:D.kind,name:"Restricted Work Item",description:void 0,sources:void 0},action:U.action,requiredRole:H?"delivery_approver":"approver",canAnswer:Z,assignment:J,requiresTicket:q,executable:H?ds(E):void 0,context:ee??null,contextReady:!!ee&&c.isReady(E),conflictCandidates:de&&ee?c.advisoryReview(E):void 0,...H&&ls(E)&&{commitApprovalPending:!0},drafts:p.forItem(R,E.workItem).map(fe=>fe.artifact).filter(fe=>Zi(E,fe))}})},inspectPriorDraft(N,R,T,E){return Re(e,()=>{let{snapshot:x}=Q(T);if(x.projectId!==R)throw new Error("Workflow run is unavailable");ie(N,R,"project.read");let D=p.inSnapshot.transaction(q=>q.currentReview(E));if(!D||D.projectId!==R||!Zi(x,D.artifact))return;let U=p.previous(R,D.artifact.ref)?.artifact;return U?.workItem.id===x.workItem.id&&U.citations.every(({snapshot:q})=>m.isCurrentVisible(R,q))?{current:D.artifact.ref,prior:U}:void 0})},inspectContext(N,R,T){return Re(e,()=>{let{snapshot:E}=Q(_.parse(T));if(E.projectId!==R)throw new Error("Workflow run is unavailable");return ie(N,R,"project.read"),c.inspectContext(E)})},replayContext(N,R,T,E){return Re(e,()=>{let{snapshot:x}=Q(_.parse(T));if(x.projectId!==R)throw new Error("Workflow run is unavailable");ie(N,R,"project.read");let D=a.get(x.configuration);if(!D?.workflows.some(q=>O(q.ref)===O(x.workflow))||O(x.policy)!==O({id:D.manifest.policy.id,revision:D.ref.revision,contentHash:O(D.manifest.policy)}))return;let U=c.historicalContext(x,E);return U&&{runId:x.id,workflow:x.workflow,policy:x.policy,...U,uncapturedInputs:[...U.reanalysis.status==="unavailable"?["A usable archive of the discovery graph"]:[],"Raw external source content and unobserved upstream revisions","Live provider responses, network state, and the execution environment"]}})},inspectMachine(N,R,T,E){return Re(e,()=>ps(N,R,T,E))},readKnowledge(N,R,T,E,x){let D=ae(e,()=>{let{canSubmit:U,knowledgeTools:q,...H}=ps(N,R.projectId,R.runId,R.leaseId),J=Qa(q.includes(E),H.ordinal===T.ordinal&&H.version===T.version);if(u(H,N.id,{phase:"mcp",resource:E},J,t().toISOString()),J.outcome==="deny")return{allowed:!1};let Z=a.get(H.configuration);if(!Z)throw new Error("Pinned workflow configuration is unavailable");return{allowed:!0,data:x({project:H.projectId,runId:H.id,ordinal:H.ordinal,context:E==="space_brief"||E==="space_rules_for"?c.inspectContext(H):void 0,limits:Z.manifest.retrieval})}});if(!D.allowed)throw new Error("Knowledge tool is unauthorized at this checkpoint");return D.data},claim(N,R,T){let E=_.parse(R);return ae(e,()=>{let x=ke(N,E),D=t().toISOString();for(let{id:pe}of K.all(E,D)){let{snapshot:Se,flags:Ze}=Q(String(pe));Yi(Se,Ce(oe(Se),Se.step),Ze,null,"lease_expired",D)}let U=T?_.parse(T.runId):null,q=F.get(E,D,U,U);if(!q)return;let{snapshot:H,flags:J}=Q(String(q.id)),Z=Ce(oe(H),H.step);if(T&&Z.action!==T.action)return;let de=Z.control?.kind==="effect"?Z.control:void 0,ee=de&&at(H,Z,de.capability,J.contextReady),fe=ee?.authorization;if(de&&ee&&u(H,x.id,{phase:"queue",resource:de.capability},ee.decision,D,fe),de&&!fe){let pe=ee?.decision.reason;S.run("held",null,D,H.id,H.ordinal),Ye(H,"held",H.ordinal,J,"effect.held",x.id,{reason:pe==="repository_head_changed"||pe==="repository_head_unavailable"?pe:"context_approval_or_evidence_unavailable",policyReason:pe},D);return}let me=gc(),ne=new Date(Date.parse(D)+(Z.timeoutMs??Op.timeoutMs)).toISOString(),le={};for(let{step:pe,output:Se}of Z.consumes??[]){let Ze=V.get(H.id,pe,H.ordinal),Ue=Ze&&rn.parse(JSON.parse(String(Ze.outputs)));if(!Ue||!Object.hasOwn(Ue,Se)){S.run("held",null,D,H.id,H.ordinal),Ye(H,"held",H.ordinal,J,"step.held",x.id,{reason:"pinned_input_unavailable"},D);return}le[`${pe}.${Se}`]=Ue[Se]}P.run(me,x.id,x.credentialId,ne,H.id,H.ordinal);let we=Ye(H,"running",H.ordinal,J,"step.leased",x.id,{leaseId:me},D);return{run:we,leaseId:me,leaseUntil:ne,action:Z.action,inputs:Z.inputs??{},consumed:le,...de&&fe&&{effect:{...fe,capability:de.capability,idempotencyKey:`${we.id}:${we.ordinal}:${de.idempotencyKey}`}}}})},verificationContext(N,R,T){return Re(e,()=>{let{snapshot:E,row:x}=Q(_.parse(R)),D=ke(N,E.projectId);if(qe(E,x,D,_.parse(T),t().toISOString()),!r.canAct(D,E.projectId,"evidence.verify")||Ce(oe(E),E.step).action!=="verify-workspace")throw new Error("An active verifier lease is required");return di(E)})},waiverTarget(N,R,T){let{snapshot:E}=Q(_.parse(T));if(E.projectId!==R)throw new Error("Workflow run is unavailable");if(ie(N,R,"invariant.waive"),!["queued","running"].includes(E.state)||Ce(oe(E),E.step).action!=="verify-workspace")throw new Error("The run must be at its verification checkpoint");return{run:E,...di(E)}},conflictFeedbackReport:_c(e),workflowNotificationPage(N,R,T=0){return Re(e,()=>{let E=hc.int().nonnegative().parse(T),x=cs(N,R);return{unread:x.filter(({delivery:D})=>D==="unread").length,hasMore:x.length>E+100,notifications:x.slice(E,E+100)}})},acknowledgeWorkflowNotification(N,R,T){let E=ln.parse(T);return ae(e,()=>{let x=cs(N,R,E.runId).find(U=>U.eventSequence===E.eventSequence&&U.kind===E.kind);if(!x)throw new Error("Workflow notification is unavailable");let D=f.acknowledge(N,E,t().toISOString());return{...x,delivery:"acknowledged",acknowledgedAt:D}})},policyAudit(N,R,T,E=0){return Re(e,()=>{let{snapshot:x}=Q(_.parse(T));if(x.projectId!==R)throw new Error("Workflow run is unavailable");if(!s.authorize(N,R,"policy.configure"))throw new Error("Actor is not authorized for this workflow operation");return l.list(R,T,E)})},prepareWorktree(N,R,T,E,x,D){return ae(e,()=>{if(!s.authorize(N,R,"proposal.prepare"))throw new Error("Git worktree preparation requires a current project developer session");let{snapshot:U,flags:q}=Q(_.parse(T));if(U.projectId!==R)throw new Error("Workflow run is unavailable");let H=a.get(U.configuration),J=H?.manifest.repositories.find(({id:pe})=>pe===E);if(!J)throw new Error("Repository is unavailable in the pinned workflow configuration");let Z=g.get(R,T,E);if(Z)return{...Z,path:D(J.path,Z,!0).path};let de=Ce(oe(U),U.step),ee=de.control,fe=ee?.kind==="effect"&&H?.manifest.policy.capabilities.find(({id:pe})=>pe===ee.capability);if(U.state!=="queued"||ee?.kind!=="effect"||!fe||fe.kind!=="execute")throw new Error("This run is not queued for an approved execution");let me=q.contextReady&&c.effect(U,ee.requiresApproval),ne=me&&me.gitBaselines?.get(E);if(!me||!ne||Yr({requested:ee.capability,declared:ee.capability,action:de.action,capability:fe,ready:!0}).outcome!=="allow")throw new Error("Approved context must pin a verified Git observation for this repository");let le=yt.parse({projectId:R,runId:T,repository:E,configuration:U.configuration,context:me.bundle,executable:me.executable,workspaceHash:x,baseCommit:ne,branch:`sdd/${O({project:R,repository:E,executable:me.executable})}`});if(g.owner(R,E,le.branch))throw new Error("The approved executable has a worktree reserved by another run");let we=D(J.path,le,!1);return g.record(le),Ye(U,U.state,U.ordinal,q,"git.worktree.prepared",N,le,t().toISOString()),{...le,path:we.path}})},prepareCommit(N,R,T,E,x,D){return ae(e,()=>{let{snapshot:U,row:q,flags:H}=Q(_.parse(T));if(U.projectId!==R)throw new Error("Workflow run is unavailable");if(!s.authorize(N,R,"proposal.prepare"))throw new Error("Commit preparation requires a current project developer");let J=g.get(R,T,E),de=a.get(U.configuration)?.manifest.repositories.find(({id:le})=>le===E);if(!de||!J)throw new Error("Commit preparation requires an approved Git worktree");let ee=h.get(R,T,E);if(ee){if(ee.message!==x)throw new Error("The run already has a different commit candidate");return D(de.path,J,U.workItem,String(q.available_at),ee)}if(U.state!=="queued"||Ce(oe(U),U.step).action!=="verify-workspace")throw new Error("Commit preparation requires the queued verification checkpoint");let{context:fe,executable:me}=di(U);if(O(fe.ref)!==O(J.context)||O(me)!==O(J.executable))throw new Error("The prepared worktree does not match current execution approval");let ne=Ft.parse(D(de.path,J,U.workItem,String(q.available_at)));if(O(ne.worktree)!==O(J)||ne.message!==x)throw new Error("The prepared commit does not match its approved worktree");return h.record(ne),Ye(U,U.state,U.ordinal,H,"git.commit.prepared",N,{repository:E,branch:J.branch,commit:ne.commit,diffHash:ne.diffHash},t().toISOString()),ne})},approveCommit(N,R,T,E,x){return ae(e,()=>{let{snapshot:D,row:U,flags:q}=Q(_.parse(T));if(D.projectId!==R)throw new Error("Workflow run is unavailable");ie(N,R,"delivery.approve");let H=h.get(R,T,E.repository),J=a.get(D.configuration),Z=J?.manifest.repositories.find(({id:Ue})=>Ue===E.repository);if(!H||!Z||H.commit!==E.commit)throw new Error("The exact prepared commit candidate is required");let de=h.approval(R,T,E.repository);if(de){if(!Qi(H,E.verificationEvidence))throw new Error("The commit was approved against a different verification receipt");return de}let ee=Ce(oe(D),D.step);if(D.state==="waiting_human"&&ee.action==="review-delivery"){let Ue=Gt(ee,String(U.available_at));if(Ue?.expired||Ue?.assignee&&Ue.assignee!==N)throw new Error("The delivery review is no longer available to this approver")}else if(D.state!=="queued"||ee.action!=="deliver-approved-work")throw new Error("Commit approval requires the verified delivery checkpoint");let{context:fe,executable:me}=di(D),ne=G.get(T)?.evidence_id,le=typeof ne=="string"&&n?.deliveryProof(R,T,ne,fe.ref);if(!le||ne!==E.verificationEvidence||le.repository!==E.repository||le.commit!==H.commit||le.baseCommit!==H.worktree.baseCommit||le.diffHash!==H.diffHash||O(le.executable??null)!==O(me)||O(H.worktree.executable)!==O(me)||O(H.worktree.context)!==O(fe.ref))throw new Error("Commit approval requires a passing verification receipt for the exact candidate");let pe=oe(D).steps.find(({action:Ue})=>Ue==="deliver-approved-work")?.control,Se=pe?.kind==="effect"&&J?.manifest.policy.capabilities.find(({id:Ue})=>Ue===pe.capability);if(!Se||Se.kind!=="deliver"||Se.repositories&&!Se.repositories.includes(E.repository)||Li(H.paths,Se.deliveryPaths).outcome!=="allow")throw new Error("The candidate paths are not authorized by delivery policy");x(Z.path,H);let Ze=qn.parse({candidate:H,verificationEvidence:ne,approver:N,approvedAt:t().toISOString()});return h.approve(Ze),Ye(D,D.state,D.ordinal,q,"git.commit.approved",N,{repository:E.repository,branch:H.worktree.branch,commit:H.commit,diffHash:H.diffHash,verificationEvidence:ne},Ze.approvedAt),Ze})},deliveryTarget(N,R,T){let{snapshot:E,flags:x}=Q(_.parse(T));if(E.projectId!==R)throw new Error("Workflow run is unavailable");ie(N,R,"delivery.approve");let D=Ce(oe(E),E.step);if(E.state!=="queued"||D.action!=="deliver-approved-work"||D.control?.kind!=="effect")throw new Error("The run is not queued for approved Git delivery");let{authorization:U}=at(E,D,D.control.capability,x.contextReady);if(!U?.verificationBinding||!U.verificationEvidence)throw new Error("Approved delivery requires a current verification receipt");return{proof:U.verificationBinding,evidenceId:U.verificationEvidence}},previewEffect(N,R,T){return Re(e,()=>{let{snapshot:E,flags:x}=Q(_.parse(T));if(E.projectId!==R)throw new Error("Workflow run is unavailable");if(!s.authorize(N,R,"policy.configure"))throw new Error("Actor is not authorized for this workflow operation");let D=Ce(oe(E),E.step);if(D.control?.kind!=="effect")return;let U=D.control.capability,{decision:q,authorization:H}=at(E,D,U,x.contextReady);return{decision:q,capability:U,action:D.action,configuration:E.configuration,policy:E.policy,context:H?.bundle,approval:H?.executable}})},authorizeEffect(N,R,T,E,x){let D=ae(e,()=>{let{snapshot:U,row:q,flags:H}=Q(_.parse(R)),J=ke(N,U.projectId),Z=t().toISOString(),de={phase:x?"delivery":"dispatch",resource:_.parse(E)};try{qe(U,q,J,_.parse(T),Z)}catch{return u(U,J.id,de,xe("deny","lease_inactive"),Z),{error:"Current workflow lease is unavailable or expired"}}let ee=Ce(oe(U),U.step),{decision:fe,authorization:me,deliveryPaths:ne}=at(U,ee,E,H.contextReady),le=fe;if(me&&x&&(le=me.verificationBinding?Li(x.changedPaths,ne):xe("deny","delivery_evidence_unavailable")),u(U,J.id,de,le,Z,me,x&&O([...x.changedPaths].sort())),le.outcome!=="allow"||!me||ee.control?.kind!=="effect")return{error:le.reason==="step_capability_mismatch"?"Workflow lease does not grant this capability":le.reason==="context_or_approval_stale"?"Context Session or approval has become stale":le.reason==="delivery_evidence_unavailable"?"Delivery verification evidence is unavailable or stale":`Workflow policy denied this operation (${le.reason})`};let we=g.list(U.projectId,U.id);return{authorization:{...me,capability:ee.control.capability,idempotencyKey:`${U.id}:${U.ordinal}:${ee.control.idempotencyKey}`,...we.length&&{gitWorktrees:we}}}});if(!D.authorization)throw new Error(D.error);return D.authorization},complete(N,R,T){let E=Ms.parse(R);return ae(e,()=>{let{snapshot:x,row:D,flags:U}=Q(E.runId);if(T&&T.projectId!==x.projectId)throw new Error("Workflow run is unavailable");let q=ke(N,x.projectId);return Vi(x,q.id,E.requestId,O({command:"complete",request:E,...T&&{delegated:T}}),()=>{let H=t().toISOString();qe(x,D,q,E.leaseId,H);let J=Ce(oe(x),x.step);if(T&&(T.ordinal!==x.ordinal||T.version!==x.version||J.control?.kind==="effect"||["discover-context","verify-workspace"].includes(J.action)))throw new Error("Delegated workflow checkpoint cannot be submitted");if(E.result.kind==="failure"){let we=J.control?.kind==="effect"&&E.result.code==="effect_authorization_failed"?b.get(x.projectId,x.id,x.ordinal,q.id,"dispatch",J.control.capability,x.version)?.reason:void 0;return Yi(x,J,U,q.id,we==="repository_head_changed"||we==="repository_head_unavailable"?we:E.result.code,H)}let Z;if(E.result.deliveryArtifact&&J.action!=="deliver-approved-work")throw new Error("Only Git delivery can record a delivery artifact");if(J.control?.kind==="effect"){let we=J.control.capability,pe=at(x,J,we,U.contextReady,!1),Se=pe.decision;pe.authorization&&pe.requiresRepositoryCheck&&b.get(x.projectId,x.id,x.ordinal,q.id,"dispatch",we,x.version)?.outcome!=="allow"&&(Se=xe("deny","repository_head_check_missing"));let Ze=pe.authorization?.verificationBinding&&b.get(x.projectId,x.id,x.ordinal,q.id,"delivery",we,x.version);if(pe.authorization?.verificationBinding&&(!Ze||Ze.outcome!=="allow")&&(Se=xe("deny","delivery_path_check_missing")),u(x,q.id,{phase:"completion",resource:we},Se,H,pe.authorization),Se.outcome!=="allow")return Yi(x,J,U,q.id,Se.reason==="repository_head_check_missing"?Se.reason:"effect_authorization_failed",H);let Ue=pe.authorization?.verificationBinding;if(J.action==="deliver-approved-work"&&E.result.deliveryArtifact){let us=pe.authorization?.verificationEvidence;if(!Ue||!us||!pe.authorization||!n)throw new Error("Approved delivery requires a current verification receipt");Z=n.deliveryResult(x.projectId,x.id,x.ordinal,q,E.leaseId,E.result.deliveryArtifact,{binding:Ue,verificationEvidence:us,configuration:x.configuration,workItem:x.workItem,executable:pe.authorization.executable,changedPathsHash:Ze?String(Ze.paths_hash):"",preparedBranch:g.get(x.projectId,x.id,Ue.repository)?.branch})}if(J.action==="deliver-approved-work"&&Ue&&g.get(x.projectId,x.id,Ue.repository)&&!Z)throw new Error("Prepared Git delivery requires a trusted delivery artifact")}let{discovery:de,verificationEvidence:ee,outputs:fe}=E.result;if(J.action==="verify-workspace"!=!!ee||ee&&!n)throw new Error("The verification step requires a stored trusted receipt");let me=ee&&n?.verificationResult(x.projectId,x.id,x.ordinal,ee,q,E.leaseId);if(J.action==="discover-context"!=!!de)throw new Error("Only the discovery step can produce a Context Session");if(de&&Object.hasOwn(fe,"contextBundle"))throw new Error("The runtime assigns the Context Bundle reference");let ne=de&&c.open(x,de,H),le={...U,approvalAccepted:!1,changesRequested:me==="failed",verificationPassed:me==="passed",contextReady:ne?ne.ready:U.contextReady,contextConflicted:ne?ne.conflicted:U.contextConflicted};if(me&&me!=="passed"){let we=oo(J,le),pe=we.step&&Ce(oe(x),we.step);if(!pe||pe.action!=="discover-context"&&pe.terminal!=="held")return S.run("held",null,H,x.id,x.ordinal),Ye(x,"held",x.ordinal,le,"verification.held",q.id,{verificationEvidence:ee,verificationResult:me},H)}return Z&&i&&(Z={...Z,graph:i(Z)}),as(x,J,ro(J,ne?{...fe,contextBundle:ne.bundle}:fe),le,q.id,"step.completed",H,{...ee&&{verificationEvidence:ee},...Z&&{localDelivery:Z}})})})},feedback(N,R){let T=In.parse(R);return ae(e,()=>{let{snapshot:E,flags:x,row:D}=Q(T.checkpoint.runId);return ie(N,E.projectId,"ticket.approve"),Vi(E,N,T.requestId,O({command:"conflict-feedback",request:T}),()=>{let U=Ce(oe(E),E.step);if(E.state!=="waiting_human"||E.ordinal!==T.checkpoint.step||E.version!==T.checkpoint.version||U.control?.kind!=="human_review")throw new Error("Workflow approval checkpoint has changed");let q=Gt(U,String(D.available_at));if(q?.assignee&&q.assignee!==N)throw new Error("Review is assigned to another actor");if(q?.expired)throw new Error("The review deadline has expired");if(wn(E,U).delivery&&ie(N,E.projectId,"delivery.approve"),Ne(T.rationale)!==T.rationale)throw new Error("Conflict feedback contains a restricted value");let H=c.reviewFeedback(E,T.conflict,T.reviewedContext);return Ye(E,E.state,E.ordinal,x,"conflict.feedback",N,{rationale:T.rationale,conflictFeedback:ki.parse({...H,disposition:T.disposition,rationale:T.rationale})},t().toISOString())})})},answer(N,R){let T=Ei.parse(R);return ae(e,()=>{let{snapshot:E,flags:x,row:D}=Q(T.checkpoint.runId),q=oe(E).steps.find(H=>H.id===E.step);return ie(N,E.projectId,"ticket.approve"),Vi(E,N,T.requestId,O({command:"answer",request:T}),()=>{if(E.state!=="waiting_human"||E.ordinal!==T.checkpoint.step||E.version!==T.checkpoint.version||q?.control?.kind!=="human_review")throw new Error("Workflow approval checkpoint has changed");let H=Gt(q,String(D.available_at));if(H?.assignee&&H.assignee!==N)throw new Error("Review is assigned to another actor");if(H?.expired)throw new Error("The review deadline has expired");let{gatesEffect:J,delivery:Z}=wn(E,q);if(Z&&ie(N,E.projectId,"delivery.approve"),T.reviewedContext&&!c.acceptsReviewPin(E,T.reviewedContext,J&&T.decision==="approve"))throw new Error("The Context Bundle changed since review began");if(T.reviewedDraft&&(T.decision!=="approve"||!J||!T.reviewedContext||T.executableTicket))throw new Error("Draft promotion requires approval of the reviewed Context Bundle");if(T.conflictResolution&&(q.action!=="clarify-context"||T.decision!=="approve"))throw new Error("Conflict resolution requires approval at the clarification checkpoint");let de=T.conflictResolution?c.resolveConflict(E,N,T.conflictResolution):void 0,ee={...T.rationale&&{rationale:T.rationale},...T.reviewedContext&&{context:T.reviewedContext},...T.reviewedDraft&&{draft:T.reviewedDraft}},fe=t().toISOString();if(T.decision==="reject")return S.run("held",null,fe,E.id,E.ordinal),Ye(E,"held",E.ordinal,x,"approval.rejected",N,ee,fe);let me={...T.outputs},ne=T.executableTicket;if(T.reviewedDraft){let le=p.inSnapshot.transaction(pe=>pe.currentReview(T.reviewedDraft.id));if(!le||le.projectId!==E.projectId||!Zi(E,le.artifact))throw new Error("The draft no longer matches the reviewed revision");let we=Qr(p.inSnapshot,{resolve:(pe,Se)=>Se===E.projectId?s.approvalAuthority.resolve(pe,Se):void 0},{id:N,kind:"human"},{decision:"approve",reviewed:T.reviewedDraft});if(!we.ok)throw new Error(we.error.message);ne=we.ticket.ref}if(T.decision==="approve"&&J){if(Z&&ls(E))throw new Error("The verified Git commit must be approved before delivery review");let le=Z?ds(E):void 0;if(le&&(!ne||O(le)!==O(ne)))throw new Error("Delivery approval requires the ExecutableTicket used for this run");if(!ne||!x.contextReady)throw new Error("Effect approval requires an active Context Session and approved ExecutableTicket");if(c.approve(E,ne),q.outputs?.includes("executableTicket")){if(Object.hasOwn(me,"executableTicket"))throw new Error("The runtime assigns the ExecutableTicket output");me.executableTicket=ne}}return as(E,q,T.decision==="approve"?ro(q,me):{},{...x,approvalAccepted:T.decision==="approve",changesRequested:T.decision==="changes_requested",verificationPassed:!1,contextReady:T.decision==="approve"&&x.contextReady},N,de?"conflict.resolved":`approval.${T.decision}`,fe,{...ee,...de})})})},cancel(N,R){let T=on.parse(R);return ae(e,()=>{let{snapshot:E,flags:x}=Q(T.runId);if(ie(N,E.projectId,"workflow.start"),E.actorId!==N)throw new Error("Only the workflow initiator can cancel this run");if(E.state==="cancelled")return E;if(E.ordinal!==T.step||E.version!==T.version||E.state==="succeeded"||E.state==="failed")throw new Error("Workflow cancellation checkpoint has changed");let D=t().toISOString();return S.run("cancelled",null,D,E.id,E.ordinal),Ye(E,"cancelled",E.ordinal,x,"run.cancelled",N,{},D)})}}}import{existsSync as Ip,readdirSync as jp,statSync as Dp}from"node:fs";import{dirname as Cp,join as Pt,relative as $p,resolve as ao,sep as Mp}from"node:path";function kc(e,t){let n=ao(e);for(;;){if(t(n))return n;let o=Cp(n);if(o===n)return null;n=o}}function Up(e=process.cwd()){return kc(e,Ga)||kc(e,t=>Ip(Pt(t,".git")))||ao(e)}var Ec=Ai("WORKSPACE"),He=Ec?ao(Ec):Up(),Kn=Pt(He,".agents"),ot=Pt(Kn,"skills"),vc=Pt(Kn,"templates","plugin-skill"),un=Pt(Kn,"workflows"),Fp=Pt(Kn,"workflow.json");function st(e){return e.split(Mp).join("/")}function Xn(e,t=e){let n=[];for(let o of jp(e,{withFileTypes:!0}).sort((i,s)=>i.name.localeCompare(s.name))){if(o.name.startsWith("."))continue;let i=Pt(e,o.name),s;try{s=Dp(i)}catch{continue}if(s.isDirectory()){n.push(...Xn(i,t));continue}s.isFile()&&n.push({path:st($p(t,i)),full:i,size:s.size,mtime:s.mtimeMs})}return n}import{existsSync as fo,mkdirSync as Ry,readdirSync as Xp,readFileSync as Bp,rmSync as by,writeFileSync as xy}from"node:fs";import{extname as Jp,join as mo,relative as _o}from"node:path";var qt=class extends Error{constructor(t,n=2){super(t),this.name="SddError",this.code=n}};function X(e,t=2){throw new qt(e,t)}import{createHash as Wp}from"node:crypto";var pt=/^[a-z0-9][a-z0-9-]{0,63}$/,Jn=["none","approval","local_review","ask_user"],Pe="end",Hp=/^[a-z0-9][a-z0-9-]{0,63}$/,Sc=["base_branch","implementation_scope"],Pp=e=>`Start at \`${e}\` and follow each stage's \`next\`. A branch chooses the next stage from its conditions; \`${Pe}\` finishes the task.`,qp=e=>e.next&&e.next!==Pe?`Run the \`${e.workflow}\` workflow (\`pnpm sdd workflow ${e.workflow}\`) with this ticket, then come back and continue at \`${e.next}\`.`:`Hand the ticket to the \`${e.workflow}\` workflow (\`pnpm sdd workflow ${e.workflow}\`) and follow it from its start stage. This workflow ends here.`,yc={approval:"Gate: stop until the user approves the execution plan; `start` refuses an unapproved task.",local_review:"Gate: request the local review and stop until the user confirms; `add-commit` and `pr` refuse the task otherwise.",ask_user:"Gate: stop and ask the user before continuing past this stage."};function Tc(e){return String(e).replace(/^(["'])(.*)\1$/,"$2")}function co(e){let t=String(e||""),n=t.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);if(!n)return{data:{},body:t,present:!1};let o={},i=null;for(let s of n[1].split(/\r?\n/)){let r=s.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);if(r){let d=r[2].trim();d===""?(i=r[1],o[i]={}):(i=null,o[r[1]]=Tc(d));continue}let a=i?s.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/):null;a&&(o[i][a[1]]=Tc(a[2].trim()))}return{data:o,body:t.slice(n[0].length),present:!0}}function Bn(e){let t=String(e);return/[:#'"\n\\]|^[\s\-?&*!|>%@`{}[\],]|\s$/.test(t)?JSON.stringify(t):t}function $i(e){return Wp("sha1").update(e).digest("hex").slice(0,10)}function Gn(e){let t=String(e||"").trim();return Hp.test(t)||X(`invalid workflow name: ${e||"(empty)"}. Use lowercase letters, digits, and dashes`),t}function zp(e){let t=String(e||"").trim();return/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t)||X(`invalid stage key: ${e||"(empty)"}. Use lowercase letters, digits, dashes, or underscores`),t===Pe&&X(`"${Pe}" is reserved for the end of the workflow`),t}function lo(e){return String(e).split("-").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}function Kp(e){let t=String(e||"").match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);return t?{x:Number(t[1]),y:Number(t[2])}:null}function Mi(e,t){let{data:n,body:o}=co(e),i=o.split(/\r?\n/),s=n.layout&&typeof n.layout=="object"?n.layout:{},r=[],a="",d=[],c=null,f=[],l=!1,u=()=>{if(!c)return;let p={},m=[];for(let y of f){let b=y.match(/^[-*]\s+(?:\*\*(.+?)\*\*|(.+?))\s*(?:→|->)\s*`([^`]+)`\s*$/);if(b){m.push({label:(b[1]||b[2]||"").trim(),next:b[3].trim()});continue}for(let w of y.matchAll(/([A-Za-z_]+):\s*`([^`]*)`/g))p[w[1].toLowerCase()]=w[2].trim()}let g=p.key||c.slug,h=m.length||p.type==="branch"?"branch":p.type==="workflow"?"workflow":"stage";r.push({key:g,title:c.title,type:h,gate:h==="stage"&&Jn.includes(p.gate)?p.gate:"none",next:h==="branch"?null:p.next||Pe,branches:h==="branch"?m:[],workflow:h==="workflow"?String(p.workflow||"").trim():null,skills:String(p.skills||"").split(",").map(y=>y.trim()).filter(Boolean),...p.capabilities&&{capabilities:Nc(p.capabilities)},instructions:c.lines.join(`
`).trim(),position:Kp(s[g])}),c=null,f=[],l=!1};for(let p of i){let m=p.match(/^##\s+(.+?)\s*$/);if(m){u();let g=m[1].trim();c={title:g,slug:g.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,60)||`stage_${r.length+1}`,lines:[]},l=!0;continue}if(!c){let g=p.match(/^#\s+(.+?)\s*$/);g&&!a?a=g[1].trim():a&&!p.startsWith(">")&&d.push(p);continue}if(l&&p.startsWith(">")){f.push(p.replace(/^>\s?/,"").trim());continue}l&&!p.trim()&&!f.length||(l=!1,c.lines.push(p))}return u(),{name:t,title:a||lo(t),description:typeof n.description=="string"?n.description:"",intro:d.join(`
`).trim(),default:String(n.default||"")==="true",settings:{base_branch:String(n.base_branch||"").trim(),implementation_scope:String(n.implementation_scope||"").trim()},start:String(n.start||r[0]?.key||""),nodes:r}}function Nc(e){return[...new Set((Array.isArray(e)?e:String(e??"").split(",")).map(t=>String(t??"").trim()).filter(Boolean))]}function Rc(e){let t=e.nodes.filter(i=>i.position),n=["---",`name: ${Bn(e.name)}`,`description: ${Bn(e.description||"")}`,`default: ${e.default?"true":"false"}`];for(let i of Sc)e.settings[i]&&n.push(`${i}: ${Bn(e.settings[i])}`);if(n.push(`start: ${Bn(e.start)}`),t.length){n.push("layout:");for(let i of t)n.push(`  ${i.key}: ${Math.round(i.position.x)},${Math.round(i.position.y)}`)}n.push("---","");let o=[...n,`# ${e.title}`,"",`> ${Pp(e.start)}`,""];e.intro&&o.push(e.intro,"");for(let i of po(e)){o.push(`## ${i.title}`,"");let s=["skills","capabilities"].filter(r=>i[r]?.length).map(r=>` \xB7 ${r}: \`${i[r].join(", ")}\``).join("");if(i.type==="branch"){o.push(`> key: \`${i.key}\` \xB7 type: \`branch\`${s}`);for(let r of i.branches)o.push(`> - **${r.label}** \u2192 \`${r.next}\``);o.push("")}else i.type==="workflow"?(o.push(`> key: \`${i.key}\` \xB7 type: \`workflow\` \xB7 workflow: \`${i.workflow}\` \xB7 next: \`${i.next||Pe}\`${s}`),o.push(`> ${qp(i)}`),o.push("")):(o.push(`> key: \`${i.key}\` \xB7 gate: \`${i.gate}\` \xB7 next: \`${i.next||Pe}\`${s}`),yc[i.gate]&&o.push(`> ${yc[i.gate]}`),o.push(""));i.instructions&&o.push(i.instructions,"")}return`${o.join(`
`).trimEnd()}
`}function po(e){let t=new Map(e.nodes.map(s=>[s.key,s])),n=[],o=new Set,i=[e.start].filter(s=>t.has(s));for(;i.length;){let s=i.shift();if(o.has(s))continue;o.add(s);let r=t.get(s);if(r){n.push(r);for(let a of Yn(r))t.has(a)&&!o.has(a)&&i.push(a)}}for(let s of e.nodes)o.has(s.key)||n.push(s);return n}function Yn(e){return e.type==="branch"?e.branches.map(t=>t.next):[e.next].filter(Boolean)}function bc(e,t){(!e||typeof e!="object"||Array.isArray(e))&&X("workflow must be an object with `name`, `settings`, and `nodes`");let n=Gn(e.name||t),o=Object.fromEntries(Sc.map(c=>[c,String(e.settings?.[c]??"").trim()])),i=Array.isArray(e.nodes)?e.nodes:[];i.length||X("a workflow needs at least one stage");let s=new Set,r=i.map((c,f)=>{(!c||typeof c!="object")&&X(`stage ${f+1} must be an object`);let l=zp(c.key);s.has(l)&&X(`duplicate stage key: ${l}`),s.add(l);let u=c.type==="branch"?"branch":c.type==="workflow"?"workflow":"stage",p=String(c.title||"").trim();p||X(`stage ${l} needs a title`);let m=c.position&&Number.isFinite(Number(c.position.x))&&Number.isFinite(Number(c.position.y))?{x:Number(c.position.x),y:Number(c.position.y)}:null,g=(Array.isArray(c.skills)?c.skills:String(c.skills||"").split(",")).map(w=>String(w||"").trim()).filter(Boolean);for(let w of g)pt.test(w)||X(`stage ${l} names an invalid skill: ${w}`);let h=Nc(c.capabilities);for(let w of h)pt.test(w)||X(`stage ${l} names an invalid capability: ${w}`);let y=h.length?{capabilities:h}:{};if(u==="branch"){let w=(Array.isArray(c.branches)?c.branches:[]).map((I,M)=>{let $=String(I?.label||"").trim(),j=String(I?.next||"").trim();return $||X(`branch ${M+1} of ${l} needs a condition label`),j||X(`branch "${$}" of ${l} needs a target stage`),{label:$,next:j}});return w.length<2&&X(`branch ${l} needs at least two conditions`),{key:l,title:p,type:u,gate:"none",next:null,branches:w,skills:g,...y,workflow:null,instructions:String(c.instructions||"").replace(/\r\n/g,`
`).trim(),position:m}}if(u==="workflow"){let w=String(c.workflow||"").trim();return w||X(`stage ${l} runs another workflow but does not say which one`),Gn(w),w===n&&X(`stage ${l} runs the workflow it belongs to, which would never finish`),{key:l,title:p,type:u,gate:"none",next:String(c.next||Pe).trim()||Pe,branches:[],skills:g,...y,workflow:w,instructions:String(c.instructions||"").replace(/\r\n/g,`
`).trim(),position:m}}let b=c.gate===void 0||c.gate===null||c.gate===""?"none":String(c.gate);return Jn.includes(b)||X(`invalid gate for stage ${l}: ${b}. Expected one of: ${Jn.join(", ")}`),{key:l,title:p,type:u,gate:b,next:String(c.next||Pe).trim()||Pe,branches:[],skills:g,...y,workflow:null,instructions:String(c.instructions||"").replace(/\r\n/g,`
`).trim(),position:m}}),a=new Set(r.map(c=>c.key));for(let c of r)for(let f of Yn(c))f!==Pe&&!a.has(f)&&X(`stage ${c.key} points at "${f}", which is not a stage in this workflow`);let d=String(e.start||r[0].key).trim();return a.has(d)||X(`start stage "${d}" is not one of this workflow's stages`),{name:n,title:String(e.title||"").trim()||lo(n),description:String(e.description||"").trim(),intro:String(e.intro||"").replace(/\r\n/g,`
`).trim(),default:!!e.default,settings:o,start:d,nodes:r}}function xc(e){return $i(JSON.stringify({settings:e.settings,start:e.start,nodes:e.nodes.map(({key:t,title:n,type:o,gate:i,next:s,branches:r,skills:a,capabilities:d,workflow:c,instructions:f})=>({key:t,title:n,type:o,gate:i,next:s,branches:r,skills:a,...d?.length&&{capabilities:d},workflow:c,instructions:f})).sort((t,n)=>t.key.localeCompare(n.key))}))}var fn="implementation",uo={name:fn,title:"Implementation",description:"Default workflow for turning an approved SDD Space task into a reviewed pull request.",default:!0,settings:{base_branch:"develop",implementation_scope:"source/**"},start:"intake",nodes:[{key:"intake",title:"Read the ticket and its source context",type:"stage",gate:"none",next:"explore",capabilities:["requirement-source"],instructions:"Read the task with `get <id> --json` and its parent feature and group. For an external ticket, resolve `requirement-source` with `pnpm sdd skills --capability requirement-source --source-type <type> --project <path> --json`. Check provider readiness, then store the captured source snapshot and evidence on the work ticket. Ask for the source if access fails and its contents were not supplied."},{key:"explore",title:"Explore the codebase",type:"stage",gate:"none",next:"plan",capabilities:["project-knowledge","project-memory","code-exploration"],instructions:"Resolve project knowledge, available project memory, and code exploration using `pnpm sdd skills --capability <category> --project <path> --json`. Compare their findings with the source requirement. Cite evidence, use targeted reads when permitted if exploration tooling is unavailable, and use `smart-search` for related tickets and likely parents."},{key:"plan",title:"Specification and execution plan",type:"stage",gate:"approval",next:"blocked",instructions:"Rewrite the requirement into the specification and write the execution plan as top-level Markdown checklist steps grouped by the real projects inside the implementation scope. Stop for user approval."},{key:"blocked",title:"Blocked on a decision only a human can make?",type:"branch",branches:[{label:"Yes: intent, scope, UX, data contract, integration, or risk is unresolved",next:"clarify"},{label:"No",next:"branch"}]},{key:"clarify",title:"Blocking questions",type:"stage",gate:"ask_user",next:"plan",instructions:"Run the `clarification` workflow with this ticket id and the situation: classified questions go on the ticket, the ticket moves to `hold`, and nothing is coded until they are answered. Update the specification or plan with the answers, which sends the plan back for approval."},{key:"branch",title:"Create the working branch",type:"stage",gate:"none",next:"implement",instructions:"Use the prepare-git-worktrees skill for the repository and implementation scope. For a source project, create or reuse the ticket worktree with `pnpm sdd:worktree --ticket SDD-<id> --branch <branch> --source-branch <base> <source/project>`. For the workspace repository, follow the general worktree procedure. Record the worktree path, branch, and base commit on the ticket, then log the checkout step."},{key:"implement",title:"Implement the approved plan",type:"stage",gate:"none",next:"verify",instructions:"Run `start`, then execute the checklist steps in order. Mark each step `in_progress` before starting it and `completed` after verifying it with `progress-log --step`."},{key:"verify",title:"Focused verification",type:"stage",gate:"none",next:"local_review",instructions:"Run the project's checks for the changed scope (type check, lint, focused tests, build) and record the commands and results on the verification step."},{key:"local_review",title:"Local user review",type:"stage",gate:"local_review",next:"reviewed",instructions:"Review the diff, then request the local review with the changed files, verification results, and how to try the change. Stop until the user answers."},{key:"reviewed",title:"What did the local review say?",type:"branch",branches:[{label:"Confirmed",next:"commit"},{label:"Changes requested",next:"implement"}]},{key:"commit",title:"Commit",type:"stage",gate:"none",next:"pr",instructions:"Stage only the task's files, commit with a ticket-aware conventional message, and record every commit with `add-commit`."},{key:"pr",title:"Pull request",type:"stage",gate:"none",next:"close",instructions:"Resolve the project's delivery capability and verify its repository and credentials. Use its authorized tools to push and create the PR, record the PR, pipeline, and external actions on the ticket, and move the task to `in_review`."},{key:"close",title:"Close",type:"stage",gate:"none",next:Pe,instructions:"Close the task only when the PR is merged or the user explicitly accepts the implementation."}]};function mn(){return fo(un)?Xn(un).filter(e=>Jp(e.path).toLowerCase()===".md").map(e=>({...e,name:e.path.replace(/\.md$/i,"").split("/").pop()})):[]}function Ac(e){return mn().find(t=>t.name===e)||null}function Oc(e){return Ac(e)?.full||mo(un,`${e}.md`)}function Lc(e,t={}){let n=new Set(e.nodes.map(l=>l.key)),o=new Set,i=n.has(e.start)?[e.start]:[];for(;i.length;){let l=i.shift();if(o.has(l))continue;o.add(l);let u=e.nodes.find(p=>p.key===l);if(u)for(let p of Yn(u))p!==Pe&&n.has(p)&&!o.has(p)&&i.push(p)}let s=[],r=(()=>{try{return new Set(fo(ot)?Xp(ot).filter(l=>fo(mo(ot,l,"SKILL.md"))):[])}catch{return null}})();n.has(e.start)||s.push(`start stage "${e.start}" does not exist; the workflow cannot run`);let a=new Set(mn().map(l=>l.name));a.size||a.add(fn);for(let l of e.nodes){l.type==="workflow"&&(l.workflow?l.workflow===e.name?s.push(`stage ${l.key} runs the workflow it belongs to, which would never finish`):a.has(l.workflow)||s.push(`stage ${l.key} runs the workflow "${l.workflow}", which does not exist`):s.push(`stage ${l.key} runs another workflow but does not say which one`));for(let u of l.skills||[])r&&r.size&&!r.has(u)&&s.push(`stage ${l.key} needs the skill "${u}", which is not installed`);for(let u of Yn(l))u!==Pe&&!n.has(u)&&s.push(`stage ${l.key} points at "${u}", which does not exist`);l.type==="branch"&&l.branches.length<2&&s.push(`branch ${l.key} has fewer than two conditions`),o.has(l.key)||s.push(`stage ${l.key} is never reached from ${e.start}`)}let d=po(e).map((l,u)=>({...l,position:l.position,order:u+1,reachable:o.has(l.key)})),c={approval:d.some(l=>l.reachable&&l.gate==="approval"),local_review:d.some(l=>l.reachable&&l.gate==="local_review")},f={...e,nodes:d,version:xc(e),calls:[...new Set(d.filter(l=>l.type==="workflow"&&l.workflow).map(l=>l.workflow))],gates:c,warnings:s,gate_options:Jn,end_key:Pe,...t};return f.rendered=Rc(f),f}function go(){return Lc(bc({...uo,nodes:uo.nodes.map(e=>({...e}))}),{source:"default",path:st(_o(He,mo(un,`${uo.name}.md`))),updated_at:null})}function Gp(e){let t=Mi(Bp(e.full,"utf8"),e.name);return Lc(t,{source:"file",path:st(_o(He,e.full)),updated_at:new Date(e.mtime).toISOString()})}function jt(){let t=mn().map(Gp).sort((s,r)=>s.name.localeCompare(r.name)),n=t.length?t:[go()],o=n.find(s=>s.default)||n.find(s=>s.name===fn)||n[0],i={root:st(_o(He,un)),source:t.length?"file":"default",default_workflow:o?.name||fn,workflows:n.map(s=>({...s,default:s.name===o?.name}))};for(let s of i.workflows)s.effective_gates=Yp(s.name,i);return i}function ho(e,t){let n=[],o=new Set,i=s=>{if(!s||o.has(s))return;o.add(s);let r=t.workflows.find(a=>a.name===s);if(r){n.push(r);for(let a of r.nodes)a.type==="workflow"&&a.workflow&&i(a.workflow)}};return i(e),n}function Yp(e,t){return ho(e,t).reduce((n,o)=>({approval:n.approval||o.gates.approval,local_review:n.local_review||o.gates.local_review}),{approval:!1,local_review:!1})}function Dt(e){let t=jt(),n=e?Gn(e):t.default_workflow,o=t.workflows.find(i=>i.name===n);return o||(e&&X(`workflow not found: ${e}. Available: ${t.workflows.map(i=>i.name).join(", ")}`),go())}function _n(e){let t=jt(),n=e?.workflow_name;return t.workflows.find(o=>o.name===n)||t.workflows.find(o=>o.name===t.default_workflow)||go()}import{copyFileSync as Xy,cpSync as By,existsSync as gn,lstatSync as uu,mkdirSync as Jy,readdirSync as fu,readFileSync as Ui,rmSync as Gy,symlinkSync as Yy,unlinkSync as Vy,writeFileSync as Qy}from"node:fs";import{createHash as mu}from"node:crypto";import{dirname as Dc,extname as _u,isAbsolute as tT,join as Ct,relative as vo,resolve as nT,sep as iT}from"node:path";import{existsSync as Vp,readFileSync as Qp,realpathSync as wo,statSync as Zp}from"node:fs";import{dirname as eu,isAbsolute as tu,join as nu,relative as ko,resolve as iu,sep as ru}from"node:path";import{parseDocument as ou}from"yaml";function Eo(e){return[...new Set(String(e??"").split(",").map(t=>t.trim()).filter(Boolean))]}function zt(e,t){if(typeof e!="string"||!pt.test(e))throw new Error(`Invalid ${t}: ${e}`);return e}function Ic(e,t){let n=ko(e,t);return!tu(n)&&n!==".."&&!n.startsWith(`..${ru}`)}function su(e,t="."){if(typeof t!="string")throw new Error("Project must be a single directory path");let n=wo(e),o=wo(iu(n,t));if(!Ic(n,o)||!Zp(o).isDirectory())throw new Error("Project must be a directory inside the workspace");let i=[];for(let a=o;i.unshift(a),a!==n;a=eu(a));let s=new Map,r=[];for(let a of i){let d=nu(a,"PROJECTS.md");if(!Vp(d))continue;if(!Ic(n,wo(d)))throw new Error(`Project instructions are outside the workspace: ${d}`);let c=[...Qp(d,"utf8").matchAll(/^```ya?ml[ \t]*\r?\n([\s\S]*?)^```[ \t]*$/gm)].map(u=>u[1]).filter(u=>/^capability-bindings\s*:/m.test(u));if(c.length>1)throw new Error(`Multiple capability-bindings blocks in ${d}`);if(!c.length)continue;let f=ou(c[0]);if(f.errors.length)throw new Error(`Invalid capability bindings in ${d}: ${f.errors[0].message}`);let l=f.toJS({maxAliasCount:0})?.["capability-bindings"];if(!l||typeof l!="object"||Array.isArray(l))throw new Error(`Invalid capability-bindings in ${d}`);for(let[u,p]of Object.entries(l))if(zt(u,"capability"),typeof p=="string")s.set(u,zt(p,"provider"));else if(p&&typeof p=="object"&&!Array.isArray(p)){let m=s.get(u),g=new Map(m instanceof Map?m:[]);for(let[h,y]of Object.entries(p))g.set(zt(h,"source type"),zt(y,"provider"));s.set(u,g)}else throw new Error(`Invalid binding for ${u} in ${d}`);r.push(ko(n,d))}return{project:ko(n,o)||".",bindings:s,sources:r}}function jc(e,t,n){let o=zt(n.capability,"capability"),i=n.source_type?zt(n.source_type,"source type"):null,s=n.provider?zt(n.provider,"provider"):null,r=su(t,n.project||"."),a=r.bindings.get(o),d=i||(!s&&a instanceof Map&&a.size===1?[...a.keys()][0]:null),c=typeof a=="string"?a:a?.get(d),f=e.filter(h=>h.capabilities.includes(o)&&(!d||h.source_types.includes(d)));if(!s&&!d&&a instanceof Map&&a.size>1)return{capability:o,source_type:null,project:r.project,binding_sources:r.sources,status:"ambiguous",reason:"source-type-required",requested_provider:null,selected:null,candidates:f.map(({name:h,path:y,description:b,capabilities:w,source_types:I})=>({name:h,path:y,description:b,capabilities:w,source_types:I})),readiness:"unchecked"};let l=s||c,u=null,p="unavailable",m;l?(u=f.find(h=>h.name===l)||null,p=u?"selected":"unavailable",m=u?s?"explicit-provider":"project-binding":"requested-provider-unavailable-or-incompatible"):f.length===1?(u=f[0],p="selected",m="sole-candidate"):f.length>1?(p="ambiguous",m="multiple-candidates"):m="no-compatible-provider";let g=({name:h,path:y,description:b,capabilities:w,source_types:I})=>({name:h,path:y,description:b,capabilities:w,source_types:I});return{capability:o,source_type:d,project:r.project,binding_sources:r.sources,status:p,reason:m,requested_provider:l||null,selected:u?g(u):null,candidates:f.map(g),readiness:"unchecked"}}import{readFileSync as au}from"node:fs";import{resolve as cu}from"node:path";function Oe(){return new Date().toISOString()}var Vn=class{constructor(t){this.text=t}};function je(e){return e?e instanceof Vn?e.text:e.startsWith("@")?au(cu(process.cwd(),e.slice(1)),"utf8"):e:""}var yo={claude:Ct(He,".claude","skills"),codex:Ct(He,".codex","skills")},gu=new Set([".md",".markdown",".yaml",".yml",".json",".txt",".sh",".mjs",".cjs",".js",".ts"]),Cc=256*1024;function $c(){let e=new Set,t=new Set;for(let n of mn()){e.add(n.name);try{let o=Ui(n.full,"utf8");for(let i of Mi(o,n.name).nodes)for(let s of i.skills)t.add(s);for(let i of o.matchAll(/\.\.\/skills\/([a-z0-9-]+)\//g))t.add(i[1])}catch(o){console.error(`[sdd-space] cannot read ${st(vo(He,n.full))}: ${o.message}`)}}return e.size||e.add(fn),{workflows:e,required:t}}function hu(e){let t=String(e||"").trim();return pt.test(t)||X(`invalid skill name: ${e||"(empty)"}. Use lowercase letters, digits, and dashes`),t}function Mc(e){return Ct(ot,hu(e))}function wu(e){let t={};for(let[n,o]of Object.entries(yo))try{let i=uu(Ct(o,e));t[n]=i.isSymbolicLink()||i.isDirectory()}catch{t[n]=!1}return t}function To(e,t=null){let n=Mc(e),o=Ct(n,"SKILL.md");gn(o)||X(`skill not found: ${e}`);let i=Xn(n),s=Ui(o,"utf8"),{data:r,present:a}=co(s),d=[];a||d.push("SKILL.md has no frontmatter; agents need `name` and `description` to consider this skill"),a&&!r.name&&d.push("frontmatter is missing `name`"),a&&!r.description&&d.push("frontmatter is missing `description`"),r.name&&r.name!==e&&d.push(`frontmatter name "${r.name}" differs from the directory name "${e}"`);let c=typeof r.workflow=="string"&&r.workflow.trim()?r.workflow.trim():null,f=Eo(r.metadata?.capabilities),l=Eo(r.metadata?.["source-types"]);for(let p of[...f,...l])pt.test(p)||d.push(`invalid capability or source type: ${p}`);c&&t&&!t.workflows.has(c)&&d.push(`names the workflow "${c}", which does not exist; pick another one or clear it`);let u=mu("sha1");for(let p of i)u.update(`${p.path}
`),p.size<=Cc*4?u.update(Ui(p.full)):u.update(`${p.size}:${Math.round(p.mtime)}`);return{name:e,path:st(vo(He,n)),title:(s.match(/^#\s+(.+)$/m)||[])[1]?.trim()||(typeof r.name=="string"?r.name:e),description:typeof r.description=="string"?r.description:"",workflow:c,metadata:r.metadata&&typeof r.metadata=="object"?r.metadata:{},capabilities:f.filter(p=>pt.test(p)),source_types:l.filter(p=>pt.test(p)),role:t&&(t.required.has(e)||c&&t.workflows.has(c))?"core":"plugin",files:i.map(p=>({path:p.path,size:p.size,updated_at:new Date(p.mtime).toISOString()})),links:wu(e),updated_at:new Date(Math.max(...i.map(p=>p.mtime))).toISOString(),hash:u.digest("hex").slice(0,10),warnings:d}}var pT=2*1024*1024;function So(e={}){let t=[],n=$c();if(gn(ot))for(let i of fu(ot).sort())!pt.test(i)||!gn(Ct(ot,i,"SKILL.md"))||t.push(To(i,n));if(e.capability)return jc(t,He,e);let o=Object.fromEntries(t.map(i=>[i.name,i.hash]));return{root:st(vo(He,ot)),targets:Object.fromEntries(Object.entries(yo).map(([i,s])=>[i,gn(Dc(s))])),template:gn(Ct(vc,"SKILL.md")),fingerprint:$i(JSON.stringify(o)),snapshot:o,skills:t}}function No(e){let t=To(e,$c()),n=Mc(e),o=t.files.filter(i=>gu.has(_u(i.path))&&i.size<=Cc).map(i=>({path:i.path,content:Ui(Ct(n,i.path),"utf8")}));return{...t,content:o.find(i=>i.path==="SKILL.md")?.content||"",documents:o,targets:Object.fromEntries(Object.entries(yo).map(([i,s])=>[i,gn(Dc(s))]))}}function Uc(e,t){let n=t.specification!==void 0&&t.specification!==e.specification,o=t.execution_plan!==void 0&&t.execution_plan!==e.execution_plan,i=n||o;return{specChanged:n,planChanged:o,invalidatesApproval:i,auditInvalidation:i&&e.user_reviewed,resetLocalReview:i&&!["closed","cancelled"].includes(e.status)&&e.local_review!=="pending"}}function Fi(e){return String(e||"").split(`
`).map(t=>t.match(/^-\s*\[([ xX])\]\s+(.+?)\s*$/)).filter(t=>t!==null).map((t,n)=>({position:n+1,title:t[2],status:t[1].toLowerCase()==="x"?"completed":"pending"}))}function Fc(e,t){let n=[];return Fi(t).length||n.push("the execution plan has no top-level checklist item (`- [ ]` at column 0), so `approve` will reject it"),String(e.specification||"").trim()||n.push("this task has no specification; the plan stage asks you to rewrite the requirement before planning against it"),n}function ku(e){return String(e||"").toLowerCase().split(/[^a-z0-9_]+/u).filter(t=>t.length>=2)}function Eu(e){return[...new Set(ku(e))]}var Wc=[["title",8],["source_id",7],["source_url",4],["source_type",3],["specification",3],["raw_requirement",3],["source_snapshot",3],["source_evidence",3],["open_questions",3],["revision_reasons",4],["user_comments",2],["execution_plan",2],["commits",2],["action_items",1],["branch",1]];function vu(e,t,n,o,i){let s=String(e||"").toLowerCase();if(!s)return{score:0,matched:!1};let r=n&&s.includes(n)?o*4:0,a=r>0;for(let d of t)s.includes(d)&&(r+=o*(i[d]||1),a=!0);return{score:r,matched:a}}function yu(e){return Wc.map(([t])=>String(e[t]||"")).join(`
`).toLowerCase()}function Tu(e,t){let n=e.map(yu),o=n.length||1;return Object.fromEntries(t.map(i=>{let s=n.filter(r=>r.includes(i)).length;return[i,Math.log((o+1)/(s+1))+1]}))}function Hc(e,t){if(!t||!e.length)return null;let[n,o]=e,i=o?n.score/o.score:1/0,s=["title","source_id","id","children"].some(d=>n.matched_fields.includes(d)),r=i>=1.6&&s?"high":i>1?"medium":"low",a=[`matched ${n.matched_fields.join(", ")}`];return n.related_children.length&&a.push(`existing child tickets match: ${n.related_children.map(d=>`#${d.ticket_id}`).join(", ")}`),o&&a.push(`score ${n.score} vs next ${o.score}`),n.ticket.type==="feature"&&a.push("feature parents are preferred for tasks"),{ticket_id:n.ticket.id,type:n.ticket.type,title:n.ticket.title,confidence:r,reason:a.join("; "),candidates:e.slice(0,3).map(d=>({ticket_id:d.ticket.id,type:d.ticket.type,title:d.ticket.title,score:d.score})),next_step:r==="high"?"State the suggested parent to the user and link it unless the user objects.":"Ask the user to confirm the parent from the candidates before linking."}}function Pc(e,{query:t,limit:n,parentFor:o,isEligible:i}){let s=t.toLowerCase(),r=Eu(t),a=Tu(e,r),d=l=>{let u=0,p=[];for(let[h,y]of Wc){let b=vu(l[h],r,s,y,a);u+=b.score,b.matched&&p.push(h)}(String(l.id)===t||[`sdd-${l.id}`,`vk-${l.id}`].includes(s))&&(u+=100,p.push("id"));let m=String(l.title||"").toLowerCase();return(r.length?r.filter(h=>m.includes(h)).length/r.length:0)===1&&r.length>1&&(u+=8),{score:u,matched_fields:p}},c=new Map(e.map(l=>[l.id,d(l)])),f=e.filter(i).map(l=>({ticket:l,...c.get(l.id),related_children:[]}));if(o){let l=new Map(f.map(u=>[u.ticket.id,u]));for(let u of e){if(l.has(u.id)||!u.parent_id)continue;let p=c.get(u.id),m=l.get(u.parent_id);!m||!p||p.score<=0||(m.score+=p.score*.6,m.related_children.push({ticket_id:u.id,type:u.type,title:u.title,score:Math.round(p.score)}),m.matched_fields.includes("children")||m.matched_fields.push("children"))}}return f.map(l=>{let{score:u}=l;return o==="task"&&l.ticket.type==="feature"&&(u*=1.15),l.ticket.status==="cancelled"&&(u*=.5),{...l,score:Math.round(u)}}).filter(l=>l.score>0).sort((l,u)=>u.score-l.score||new Date(u.ticket.updated_at)-new Date(l.ticket.updated_at)||u.ticket.id-l.ticket.id).slice(0,n)}function $e(e,t,n,o={},i="agent",s=new Date().toISOString()){e.prepare("INSERT INTO ticket_events(ticket_id, type, actor, payload, created_at) VALUES (?, ?, ?, ?, ?)").run(t,n,i,JSON.stringify(o),s)}function Qn(e,t,n,o,i=null,s=new Date().toISOString()){let r=e.prepare("INSERT INTO ticket_revisions(ticket_id, version_id, kind, content, created_at) VALUES (?, ?, ?, ?, ?)").run(t,i,n,o,s);return Number(r.lastInsertRowid)}function qc(e,t,n,o,i,s){e.prepare("UPDATE tickets SET status = ?, updated_at = ? WHERE id = ?").run(n,s,t),$e(e,t,o,i,"agent",s)}var Zn=["ticket.user_commented","ticket.plan_changes_requested","ticket.question_answered","ticket.local_review_changes_requested"],Su=new Set(Zn);function Ro(e){if(e&&typeof e=="object")return e;try{let t=JSON.parse(String(e||"{}"));return t&&typeof t=="object"?t:{}}catch{return{}}}function zc(e){return Su.has(e.type)?e.type==="ticket.user_commented"?e.actor!=="agent":!0:!1}function bo(e){let t=e.payload||{};if(e.type==="ticket.user_commented")return String(t.comment||"").trim();if(e.type==="ticket.plan_changes_requested")return String(t.comment||t.description||"").trim();if(e.type==="ticket.question_answered"){let n=String(t.question||"").trim(),o=String(t.answer||"").trim();return n?`Q: ${n} -> A: ${o}`:o}return e.type==="ticket.local_review_changes_requested"?String(t.description||"Changes requested during local review").trim():String(t.comment||t.description||t.answer||t.reason||e.type).trim()}function wt(e,t=160){let n=String(e||"").replace(/\s+/g," ").trim();return n?n.length<=t?n:`${n.slice(0,t-1).trimEnd()}\u2026`:null}function Kc(e){let t=e.prepare(`
      SELECT id, ticket_id, kind, created_at
      FROM ticket_revisions
      WHERE version_id IS NULL
      ORDER BY ticket_id ASC, id ASC
    `).all();if(!t.length)return;let n=e.prepare(`
    INSERT INTO ticket_versions(ticket_id, version, actor, rationale, created_at)
    VALUES (?, ?, 'unknown', '', ?)
  `),o=e.prepare("UPDATE ticket_revisions SET version_id = ? WHERE id = ?"),i=e.prepare("SELECT COALESCE(MAX(version), 0) AS max_version FROM ticket_versions WHERE ticket_id = ?"),s=null,r=0,a=null,d=()=>{if(s===null||!a)return;r+=1;let c=n.run(s,r,a.createdAt),f=Number(c.lastInsertRowid);for(let l of a.revisionIds)o.run(f,l);a=null};for(let c of t){if(c.ticket_id!==s&&(d(),s=c.ticket_id,r=Number(i.get(s)?.max_version||0)),a&&!a.kinds.has(c.kind)&&(c.created_at===a.createdAt||Math.abs(Date.parse(c.created_at)-Date.parse(a.createdAt))<=1e3)){a.kinds.add(c.kind),a.revisionIds.push(c.id);continue}d(),a={createdAt:c.created_at,kinds:new Set([c.kind]),revisionIds:[c.id]}}d()}function ei(e,t){let n=Zn.map(()=>"?").join(", ");return e.prepare(`
      SELECT id, type, actor, payload, created_at
      FROM ticket_events
      WHERE ticket_id = ?
        AND type IN (${n})
        AND NOT EXISTS (SELECT 1 FROM ticket_version_reasons r WHERE r.event_id = ticket_events.id)
      ORDER BY id ASC
    `).all(t,...Zn).filter(i=>zc(i)).map(i=>({event_id:i.id,type:i.type,actor:i.actor,text:bo({type:i.type,payload:Ro(i.payload)}),created_at:i.created_at}))}function xo(e,t){let n=e.prepare("SELECT COALESCE(MAX(version), 0) AS max_version FROM ticket_versions WHERE ticket_id = ?").get(t);return Number(n?.max_version||0)}function Ao(e,t){let n=xo(e,t.ticketId)+1,o=e.prepare(`
      INSERT INTO ticket_versions(ticket_id, version, actor, rationale, created_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(t.ticketId,n,t.actor,t.rationale,t.createdAt),i=Number(o.lastInsertRowid),s=e.prepare(`
    INSERT INTO ticket_version_reasons(version_id, event_id, reason_type, actor, excerpt, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);for(let r of t.feedbackEvents){let a=r.text!==void 0?r.text.trim():bo({type:r.type,payload:Ro(r.payload)});s.run(i,r.id,r.type,r.actor,a,r.created_at)}return{id:i,version:n}}function Oo(e,t,n){let o=e.prepare(`
      SELECT id, version, actor, rationale, created_at
      FROM ticket_versions
      WHERE ticket_id = ?
      ORDER BY version ASC
    `).all(t);if(!o.length)return[];let i=e.prepare(`
      SELECT id, kind, version_id
      FROM ticket_revisions
      WHERE ticket_id = ? AND version_id IS NOT NULL
      ORDER BY id ASC
    `).all(t),s=e.prepare(`
      SELECT r.version_id, r.event_id, r.reason_type, r.actor, r.excerpt, r.created_at
      FROM ticket_version_reasons r
      INNER JOIN ticket_versions v ON v.id = r.version_id
      WHERE v.ticket_id = ?
      ORDER BY r.id ASC
    `).all(t),r=new Map;for(let d of i){let c=r.get(d.version_id)||[];c.push({id:d.id,kind:d.kind}),r.set(d.version_id,c)}let a=new Map;for(let d of s){let c=a.get(d.version_id)||[];c.push(d),a.set(d.version_id,c)}return o.map(d=>{let c=r.get(d.id)||[],f=[];for(let g of c)f.includes(g.kind)||f.push(g.kind);let l=c.map(g=>g.id),u=a.get(d.id)||[],p=String(d.rationale||"").trim()||null,m=[...u.map(g=>({kind:"feedback",event_id:g.event_id,type:g.reason_type,actor:g.actor,text:g.excerpt,created_at:g.created_at})),...p?[{kind:"rationale",event_id:null,type:"agent.rationale",actor:d.actor,text:p,created_at:d.created_at}]:[]];return{id:d.id,version:d.version,actor:d.actor,created_at:d.created_at,kinds:f,revision_ids:l,approved:!!(n.user_reviewed&&n.approved_revision_id!=null&&l.includes(n.approved_revision_id)),rationale:p,reasons:m,legacy_untracked:d.version>1&&u.length===0&&!p}})}function Wi(e){let t=new Map,n=a=>{let d=t.get(a);return d||(d={plan_version:0,pending_feedback_count:0,latest_revision_reason:null,latest_pending_feedback:null},t.set(a,d)),d},o=e.prepare(`
      SELECT v.id, v.ticket_id, v.version, v.rationale
      FROM ticket_versions v
      INNER JOIN (
        SELECT ticket_id, MAX(version) AS max_version
        FROM ticket_versions
        GROUP BY ticket_id
      ) latest ON latest.ticket_id = v.ticket_id AND latest.max_version = v.version
    `).all(),i=new Map;for(let a of o){let d=n(a.ticket_id);d.plan_version=Number(a.version),d.latest_revision_reason=wt(a.rationale),i.set(a.id,{ticketId:a.ticket_id,rationale:a.rationale})}if(i.size>0){let a=e.prepare(`
        SELECT r.version_id, r.excerpt
        FROM ticket_version_reasons r
        INNER JOIN (
          SELECT v.id AS version_id
          FROM ticket_versions v
          INNER JOIN (
            SELECT ticket_id, MAX(version) AS max_version
            FROM ticket_versions
            GROUP BY ticket_id
          ) latest ON latest.ticket_id = v.ticket_id AND latest.max_version = v.version
        ) lv ON lv.version_id = r.version_id
        ORDER BY r.id ASC
      `).all();for(let d of a){let c=i.get(d.version_id);if(!c)continue;let f=wt(d.excerpt);f&&(n(c.ticketId).latest_revision_reason=f)}}let s=Zn.map(()=>"?").join(", "),r=e.prepare(`
      SELECT ticket_id, type, actor, payload
      FROM ticket_events
      WHERE type IN (${s})
        AND NOT EXISTS (SELECT 1 FROM ticket_version_reasons r WHERE r.event_id = ticket_events.id)
      ORDER BY id ASC
    `).all(...Zn);for(let a of r){if(!zc(a))continue;let d=n(a.ticket_id);d.pending_feedback_count+=1;let c=wt(bo({type:a.type,payload:Ro(a.payload)}));c&&(d.latest_pending_feedback=c)}return t}function Kt(e){if(!e)return e;let t=[];try{t=JSON.parse(e.source_evidence||"[]")}catch{t=[]}return{...e,user_reviewed:!!e.user_reviewed,kind:e.kind||null,raw_requirement:e.raw_requirement||"",specification:e.specification||"",execution_plan:e.execution_plan||"",source_snapshot:e.source_snapshot||"",source_evidence:Array.isArray(t)?t:[],user_comments:e.user_comments||"",open_questions:e.open_questions||"",local_review:e.local_review||"pending",local_review_note:e.local_review_note||"",action_items:e.action_items||"",workflow_name:e.workflow_name||null,workflow_version:e.workflow_version||null,workspace_revision:e.workspace_revision??null}}function Xc(e,t){let n=e.prepare("SELECT * FROM tickets WHERE id = ?").get(Number(t));if(!n)return null;let o=Kt(n);o.parent=o.parent_id?Kt(e.prepare("SELECT id, parent_id, title, type, kind, status, user_reviewed FROM tickets WHERE id = ?").get(o.parent_id)):null,o.children=e.prepare("SELECT id, parent_id, title, type, kind, status, user_reviewed FROM tickets WHERE parent_id = ? ORDER BY type, id").all(o.id).map(Kt),o.revisions=e.prepare(`
      SELECT r.*, v.version
      FROM ticket_revisions r
      LEFT JOIN ticket_versions v ON v.id = r.version_id
      WHERE r.ticket_id = ?
      ORDER BY r.id
    `).all(o.id),o.commits=e.prepare("SELECT * FROM ticket_commits WHERE ticket_id = ? ORDER BY id").all(o.id),o.plan_steps=e.prepare("SELECT id, position, title, status, detail, updated_at FROM ticket_plan_steps WHERE ticket_id = ? ORDER BY position").all(o.id),o.events=e.prepare("SELECT * FROM ticket_events WHERE ticket_id = ? ORDER BY id").all(o.id).map(a=>({...a,payload:JSON.parse(a.payload||"{}")})),o.plan_history=Oo(e,o.id,o),o.pending_feedback=ei(e,o.id);let i=o.plan_history.at(-1),s=i?.reasons.at(-1),r=o.pending_feedback.at(-1);return o.plan_version=i?.version??0,o.pending_feedback_count=o.pending_feedback.length,o.latest_revision_reason=wt(s?.text),o.latest_pending_feedback=wt(r?.text),o}function ti(e){let t=Wi(e);return e.prepare("SELECT * FROM tickets ORDER BY updated_at DESC, id DESC").all().map(n=>{let o=Kt(n),i=t.get(o.id);return{...o,plan_version:i?.plan_version??0,pending_feedback_count:i?.pending_feedback_count??0,latest_revision_reason:i?.latest_revision_reason??null,latest_pending_feedback:i?.latest_pending_feedback??null}})}function Bc(e){let t=new Map,n=r=>{let a=t.get(r);return a||(a={revision_reasons:[],commits:[]},t.set(r,a)),a},o=e.prepare(`SELECT v.ticket_id, r.excerpt, v.rationale
       FROM ticket_versions v
       LEFT JOIN ticket_version_reasons r ON r.version_id = v.id
       ORDER BY v.ticket_id, v.version, r.id`).all();for(let r of o){let a=n(r.ticket_id);r.excerpt&&a.revision_reasons.push(r.excerpt),r.rationale&&a.revision_reasons.push(r.rationale)}let i=e.prepare("SELECT ticket_id, commit_hash, branch, message FROM ticket_commits ORDER BY id").all();for(let r of i)n(r.ticket_id).commits.push([r.commit_hash,r.branch,r.message].filter(Boolean).join(" "));let s=new Map;for(let[r,a]of t)s.set(r,{revision_reasons:[...new Set(a.revision_reasons)].join(`
`),commits:a.commits.join(`
`)});return s}function Hi(e){return e?Kt({id:e.id,parent_id:e.parent_id,title:e.title,type:e.type,kind:e.kind,status:e.status,user_reviewed:e.user_reviewed,source_type:e.source_type,source_id:e.source_id,source_url:e.source_url,updated_at:e.updated_at}):null}function Jc(e,t){let n=t.parent_id?e.prepare("SELECT * FROM tickets WHERE id = ?").get(t.parent_id):null,o=e.prepare("SELECT id, parent_id, title, type, kind, status, user_reviewed, source_type, source_id, source_url, updated_at FROM tickets WHERE parent_id = ? ORDER BY type, id").all(t.id);return{ticket:Hi(t),parent:Hi(n),children:o.map(Hi)}}function Gc(e,t){let n=[...new Set(t)].slice(0,200);if(!n.length)return{tickets:[],events:[]};let o=n.map(()=>"?").join(", "),i=e.prepare(`SELECT * FROM tickets WHERE id IN (${o}) ORDER BY created_at ASC, id ASC`).all(...n),s=new Map,r=i.map(f=>{let l=Kt(f),u=Oo(e,l.id,l),p=ei(e,l.id),m=e.prepare("SELECT id, ticket_id, version_id, kind, content, created_at FROM ticket_revisions WHERE ticket_id = ? ORDER BY id ASC").all(l.id),g=u.at(-1),h={id:l.id,parent_id:l.parent_id,title:l.title,type:l.type,kind:l.kind,status:l.status,user_reviewed:l.user_reviewed,plan_version:g?.version??0,pending_feedback_count:p.length,created_at:l.created_at,updated_at:l.updated_at,plan_history:u,pending_feedback:p,revisions:m};return s.set(h.id,h),h});if(!s.size)return{tickets:[],events:[]};let a=[...s.keys()],d=a.map(()=>"?").join(", "),c=e.prepare(`SELECT * FROM ticket_events WHERE ticket_id IN (${d}) ORDER BY created_at ASC, id ASC`).all(...a).map(f=>{let l=s.get(f.ticket_id),u={};try{u=JSON.parse(f.payload||"{}")}catch{u={}}return{id:f.id,ticket_id:f.ticket_id,ticket_title:l?.title??`SDD-${f.ticket_id}`,ticket_type:l?.type??"task",type:f.type,actor:f.actor,payload:u,created_at:f.created_at}});return{tickets:r,events:c}}function Xt(e){return Buffer.byteLength(JSON.stringify(e),"utf8")}function Xe(e,t){let n=String(e??"").trim();return n.length<=t?n:t<=1?n.slice(0,t):`${n.slice(0,t-1).trimEnd()}\u2026`}function Nu(e){return e===void 0||!Number.isFinite(e)?24576:Math.max(4096,Math.min(65536,Math.floor(e)))}function Yc(e){let t=Nu(e.maxBytes),n=[],o=new Set,i=!1,s=g=>{n.push(g),o.add(g.next_call)},r={...e.gates,workflow_reason:Xe(e.gates.workflow_reason,280),pending_feedback:e.gates.pending_feedback.map(g=>({...g,text:Xe(g.text,280)})),unanswered_questions:e.gates.unanswered_questions.map(g=>({...g,text:Xe(g.text,280)}))},a={...e.currentTask,specification:"",execution_plan:"",plan_steps:[],plan_history_deltas:[],commits:[]},d={...e.branchContext,ancestors:[],siblings:[],children:[],source_evidence:[]},c={...e.knowledge,confirmed:[],stale_warnings:[],inferred:[],candidate_links:[]},f={max_bytes:t,used_bytes:0,truncated:!1,l1_compacted:!1,omitted:n,next_calls:[]},l=()=>(f.truncated=n.length>0,f.l1_compacted=i,f.next_calls=[...o],f.used_bytes=0,Xt({gates:r,current_task:a,branch_context:d,knowledge:c,manifest:f})+8),u=()=>l()<=t;if(!u()){i=!0;let g=r.pending_feedback.length,h=r.unanswered_questions.length;r.workflow_reason=Xe(r.workflow_reason,120),r.pending_feedback=r.pending_feedback.slice(-5).map(y=>({...y,text:Xe(y.text,100)})),r.unanswered_questions=r.unanswered_questions.slice(0,5).map(y=>({...y,text:Xe(y.text,100)})),(g>5||h>5)&&s({layer:"L1",kind:"gates",id:e.ticketId,reason:"l1_compacted",next_call:`ticket_get({ id: ${e.ticketId}, include_full_revisions: false })`})}for(let g of e.currentTask.plan_steps)if(a.plan_steps.push(g),!u()){a.plan_steps.pop(),s({layer:"L2",kind:"plan_steps",id:e.ticketId,reason:"budget",next_call:`ticket_get({ id: ${e.ticketId} })`});break}if(e.currentTask.execution_plan&&(a.execution_plan=e.currentTask.execution_plan,!u())){let g=Math.max(0,t-l()+Xt(a.execution_plan)-64);g>=120?a.execution_plan=Xe(e.currentTask.execution_plan,Math.floor(g*.8)):a.execution_plan="",s({layer:"L2",kind:"execution_plan",id:e.ticketId,reason:"budget",next_call:`ticket_get({ id: ${e.ticketId} })`})}if(e.currentTask.specification&&(a.specification=e.currentTask.specification,!u())){let g=Math.max(0,t-l()+Xt(a.specification)-64);g>=120?a.specification=Xe(e.currentTask.specification,Math.floor(g*.8)):a.specification="",s({layer:"L2",kind:"specification",id:e.ticketId,reason:"budget",next_call:`ticket_get({ id: ${e.ticketId} })`})}for(let g of[...e.currentTask.plan_history_deltas].sort((h,y)=>y.version-h.version))a.plan_history_deltas.push(g),u()||(a.plan_history_deltas.pop(),s({layer:"L2",kind:"plan_version",id:`v${g.version}`,reason:"budget",next_call:`ticket_branch_history({ id: ${e.ticketId}, filter: "versions" })`}));for(let g of[...e.currentTask.commits].reverse())a.commits.push(g),u()||(a.commits.pop(),s({layer:"L2",kind:"commit",id:g.commit_hash.slice(0,12),reason:"budget",next_call:`ticket_get({ id: ${e.ticketId} })`}));for(let g of e.branchContext.ancestors)d.ancestors.push(g),u()||(d.ancestors.pop(),s({layer:"L3",kind:"ancestor",id:g.id,reason:"budget",next_call:`ticket_get({ id: ${g.id} })`}));for(let g of e.branchContext.children)d.children.push(g),u()||(d.children.pop(),s({layer:"L3",kind:"child",id:g.id,reason:"budget",next_call:`ticket_branch_history({ id: ${e.ticketId} })`}));for(let g of e.branchContext.siblings)d.siblings.push(g),u()||(d.siblings.pop(),s({layer:"L3",kind:"sibling",id:g.id,reason:"budget",next_call:`ticket_get({ id: ${g.id} })`}));for(let g of e.branchContext.source_evidence)d.source_evidence.push(g),u()||(d.source_evidence.pop(),s({layer:"L3",kind:"source_evidence",id:g.url,reason:"budget",next_call:`ticket_get({ id: ${e.ticketId} })`}));for(let g of e.knowledge.confirmed)c.confirmed.push(g),u()||(c.confirmed.pop(),s({layer:"L4",kind:"confirmed_knowledge",id:g.ref.id,reason:"budget",next_call:`space_get({ recordType: "entity", ref: ${JSON.stringify(g.ref)} })`}));for(let g of e.knowledge.stale_warnings)c.stale_warnings.push(g),u()||(c.stale_warnings.pop(),s({layer:"L4",kind:"stale_warning",id:g.ref.id,reason:"budget",next_call:`space_search({ query: ${JSON.stringify(g.ref.id)} })`}));for(let g of e.knowledge.inferred)c.inferred.push(g),u()||(c.inferred.pop(),s({layer:"L4",kind:"inferred_knowledge",id:g.ref.id,reason:"budget",next_call:`space_search({ query: ${JSON.stringify(g.ref.id)} })`}));for(let g of e.knowledge.candidate_links)c.candidate_links.push(g),u()||(c.candidate_links.pop(),s({layer:"L4",kind:"candidate_link",id:g.entity_id,reason:"budget",next_call:`space_entities({ query: ${JSON.stringify(g.entity_id)} })`}));let p=()=>{f.truncated=n.length>0,f.l1_compacted=i,f.next_calls=[...o],f.used_bytes=0;let g={gates:r,current_task:a,branch_context:d,knowledge:c,manifest:f},h=Xt(g);return f.used_bytes=h+String(h).length-1,Xt(g)};for(;p()>t&&c.candidate_links.length;)c.candidate_links.pop();for(;p()>t&&c.inferred.length;)c.inferred.pop();for(;p()>t&&c.stale_warnings.length;)c.stale_warnings.pop();for(;p()>t&&c.confirmed.length;)c.confirmed.pop();for(;p()>t&&d.source_evidence.length;)d.source_evidence.pop();for(;p()>t&&d.siblings.length;)d.siblings.pop();for(;p()>t&&d.children.length;)d.children.pop();for(;p()>t&&d.ancestors.length;)d.ancestors.pop();for(;p()>t&&a.commits.length;)a.commits.pop();for(;p()>t&&a.plan_history_deltas.length;)a.plan_history_deltas.pop();for(p()>t&&a.specification&&(a.specification=""),p()>t&&a.execution_plan&&(a.execution_plan="");p()>t&&n.length>1;)n.pop();if(p()>t&&o.size>1){let g=[...o][0];o.clear(),o.add(g)}f.truncated=n.length>0,f.l1_compacted=i,f.next_calls=[...o],f.used_bytes=0;let m={gates:r,current_task:a,branch_context:d,knowledge:c,manifest:f};return f.used_bytes=Xt(m),f.used_bytes=Xt(m),m}var Qe={requirement:{label:"Requirement",audience:"BA / Product Owner",code:"forbidden",about:"business behavior, scope, acceptance criteria, priority, business rules"},design:{label:"Design",audience:"Designer / UX",code:"forbidden",about:"flows, layout, states, copy, interaction, visual direction"},technical:{label:"Technical",audience:"Tech Lead / Developers",code:"required",about:"architecture, data contracts, integrations, migrations, code-level tradeoffs"},operations:{label:"Operations",audience:"DevOps / Admin / PM",code:"allowed",about:"environments, access, credentials ownership, releases, deadlines"}},Ru=[[/`[^`]+`/,"inline code"],[/\b[\w@./-]+\.(?:tsx?|jsx?|mjs|cjs|py|java|kt|go|rs|rb|php|cs|sql|css|scss|json|ya?ml|toml|env|sh)\b/i,"file path"],[/\b(?:src|lib|app|apps|packages|components|services|modules|controllers|migrations|node_modules)\/[\w./-]+/,"source path"],[/\b\w+\.\w+\([^)]*\)/,"method call"],[/\b\w+_\w+\(/,"function call"],[/\bat\s+\S+\s+\([^)]*:\d+:\d+\)/,"stack trace"],[/\b(?:TypeError|ReferenceError|NullPointerException|Exception|Traceback)\b/,"exception"],[/\b(?:SELECT|INSERT INTO|UPDATE\s+\w+\s+SET|DELETE FROM|ALTER TABLE|CREATE TABLE)\b/,"SQL"],[/\b(?:GET|POST|PUT|PATCH|DELETE)\s+\/\S+/,"HTTP endpoint"],[/#L\d+/,"line reference"],[/\b[0-9a-f]{7,40}\b(?=.*\b(?:commit|sha|hash)\b)/i,"commit hash"],[/\b(?:useState|useEffect|props|middleware|repository|controller|resolver|DTO|ORM|API key|env var|environment variable)\b/,"implementation term"]],Lo=[[/\b(?:password|passwd|secret|token|api[_-]?key)\s*[:=]\s*\S+/i,"credential value"],[/\b(?:ghp|gho|ghu|ghs|github_pat)_[A-Za-z0-9_]{20,}/,"GitHub token"],[/\bAKIA[0-9A-Z]{16}\b/,"AWS access key"],[/-----BEGIN [A-Z ]*PRIVATE KEY-----/,"private key"],[/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/,"JWT"]];function Pi(e){return String(e||"").split(`
`).map((t,n)=>({line:t.trim(),indented:/^\s+\S/.test(t),index:n+1})).filter(t=>t.line)}function Vc(e,t){let n=Qe[e],o=[],i=[],s=Pi(t);s.length||o.push("no question text");for(let{line:d,index:c}of s)for(let[f,l]of Lo)f.test(d)&&o.push(`line ${c}: contains a ${l}; never put secrets in a question`);let r=[];for(let{line:d,index:c}of s)for(let[f,l]of Ru){let u=d.match(f);u&&!r.some(p=>p.index===c&&p.snippet===u[0].slice(0,60))&&r.push({index:c,label:l,snippet:u[0].slice(0,60)})}if(n.code==="forbidden"&&r.length)for(let d of r)o.push(`line ${d.index}: ${d.label} "${d.snippet}" does not belong in a ${e} question for ${n.audience}; rewrite it in product language or move it to a technical question`);n.code==="required"&&!r.length&&i.push(`technical questions should cite evidence (file path, symbol, log, endpoint, or data shape) so ${n.audience} can answer without re-investigating`);let a=s.filter(d=>!d.indented&&/^[-*]\s+|^\d+[.)]\s+/.test(d.line));for(let{line:d,index:c}of a)/\?\s*$/.test(d)||i.push(`line ${c}: does not end with a question mark; state the decision you need as a question`);return!a.length&&s.length&&i.push("write each question as its own list item so answers can be matched to questions"),{errors:o,warnings:i}}function qi(e){let t={},n=null,o=[];for(let i of String(e||"").split(`
`)){let s=i.match(/^## (\w+)/),r=s?s[1].toLowerCase():null;if(r&&Qe[r]){n=r,t[n]=[];continue}n?t[n].push(i):i.trim()&&o.push(i)}for(let i of Object.keys(t))t[i]=t[i].join(`
`).trim();return{sections:t,unclassified:o.join(`
`).trim()}}function zi(e,t=""){let n=[];for(let o of Object.keys(Qe)){if(!e[o])continue;let i=Qe[o];n.push(`## ${i.label} \u2014 for ${i.audience}

${e[o]}`)}return t&&n.push(`## Unclassified \u2014 reclassify with --category

${t}`),n.join(`

`)}function Qc(e){if(!Array.isArray(e)||!e.length)return"";let t=[];for(let n of e){let o=String((typeof n=="string"?n:n?.question)||"").replace(/[\r\n]+/g," ").trim();if(!o)continue;t.push(`- ${o}`);let i=Array.isArray(n?.options)?n.options:[];for(let s of i.slice(0,6)){let r=String(typeof s=="string"?s:s?.label||s?.value||"").replace(/[\r\n]+/g," ").trim();r&&t.push(`  - ${r}`)}}return t.join(`
`)}function ni(e){let t=String(e||"").split(`
`),n=[];for(let o=0;o<t.length;o+=1){let i=t[o].match(/^([-*]|\d+[.)])\s+(.+?)\s*$/);if(!i)continue;let s=i[2].replace(/^\[[ xX]\]\s+/,"").trim(),r=t.slice(o+1).findIndex(c=>/^([-*]|\d+[.)])\s+/.test(c)),a=r===-1?t.length:o+1+r,d=t.slice(o+1,a).some(c=>/^\s+>\s+\*\*Answer(?: \([^)]*\))?:\*\*/i.test(c));n.push({index:o,end:a,text:s,answered:d})}return{lines:t,items:n}}function Zc(e){return String(e??"").split(/\r?\n/).map(t=>t.trim()).filter(Boolean)}function ed(e,t,n=6){let o=Zc(t),i=Zc(e);if(!i.length)return{added:o.slice(0,n),removed:[]};let s=new Map;for(let c of i)s.set(c,(s.get(c)??0)+1);let r=new Map;for(let c of o)r.set(c,(r.get(c)??0)+1);let a=[];for(let c of o){let f=s.get(c)??0;f>0?s.set(c,f-1):a.length<n&&a.push(c)}let d=[];for(let c of i){let f=r.get(c)??0;f>0?r.set(c,f-1):d.length<n&&d.push(c)}return{added:a,removed:d}}function td(e){let t=qi(e.open_questions||""),n=[];for(let[o,i]of Object.entries(t.sections)){let{items:s}=ni(i);s.forEach((r,a)=>{r.answered||n.push({category:o,index:a+1,text:r.text})})}return{status:e.status,user_reviewed:!!e.user_reviewed,local_review:e.local_review||"pending",workflow_name:e.workflow?.name??null,workflow_stage:e.workflow?.stage?.key??null,workflow_gate:e.workflow?.stage?.gate??null,workflow_reason:e.workflow?.reason||"",pending_feedback:e.pending_feedback??[],unanswered_questions:n,workspace_drift:e.workspace_drift??null}}function nd(e){let t=e.plan_history??[],n=e.revisions??[],o=new Map;for(let r of n){if(r.version_id==null)continue;let a=o.get(r.version_id)??[];a.push({kind:r.kind,content:r.content}),o.set(r.version_id,a)}let i=new Map,s=t.map(r=>{let a=o.get(r.id)??[],d=[];for(let c of a){let f=ed(i.get(c.kind),c.content,6);(f.added.length||f.removed.length)&&d.push({kind:c.kind,...f}),i.set(c.kind,c.content)}return{id:r.id,version:r.version,actor:r.actor,created_at:r.created_at,kinds:r.kinds,approved:r.approved,reasons:r.reasons.map(c=>({kind:c.kind,type:c.type,actor:c.actor,text:Xe(c.text,240)})),diffs:d,legacy_untracked:r.legacy_untracked}});return{id:e.id,title:e.title,type:e.type,kind:e.kind,branch:e.branch,base_commit:e.base_commit,head_commit:e.head_commit,plan_version:e.plan_version??t.at(-1)?.version??0,specification:e.specification||"",execution_plan:e.execution_plan||"",plan_steps:(e.plan_steps??[]).map(r=>({position:r.position,title:r.title,status:r.status,detail:Xe(r.detail,180)})),plan_history_deltas:s,commits:(e.commits??[]).map(r=>({commit_hash:r.commit_hash.slice(0,12),branch:r.branch,message:r.message?Xe(r.message,140):null,author:r.author,created_at:r.created_at}))}}function bu(e,t){let n=new Map;if(!t.length)return n;let o=t.map(()=>"?").join(", "),i=e.prepare(`SELECT ticket_id, payload FROM ticket_events
       WHERE ticket_id IN (${o}) AND type = 'ticket.question_answered'
       ORDER BY id DESC`).all(...t);for(let s of i){let r=n.get(s.ticket_id)??[];if(!(r.length>=3))try{let a=JSON.parse(s.payload||"{}");r.push({question:Xe(a.question||"",120),answer:Xe(a.answer||"",160)}),n.set(s.ticket_id,r)}catch{}}return n}function xu(e,t){let n=new Map;if(!t.length)return n;let o=t.map(()=>"?").join(", "),i=e.prepare(`SELECT ticket_id, commit_hash, message FROM ticket_commits
       WHERE ticket_id IN (${o}) ORDER BY id DESC`).all(...t);for(let s of i){let r=n.get(s.ticket_id);r?r.count+=1:n.set(s.ticket_id,{count:1,latest:{hash:s.commit_hash.slice(0,12),message:s.message?Xe(s.message,100):null}})}return n}function id(e,t,n={}){let o=n.includeSiblings??!0,i=n.maxAncestors??6,s=n.maxSiblings??12,r=Wi(e),a=[],d=new Set([t.id]),c=t.parent_id;for(;c&&!d.has(c)&&a.length<i;){d.add(c);let p=e.prepare("SELECT id, parent_id, title, type, status, specification FROM tickets WHERE id = ?").get(c);if(!p)break;let m=r.get(p.id);a.push({id:p.id,title:p.title,type:p.type,status:p.status,plan_version:m?.plan_version??0,pending_feedback_count:m?.pending_feedback_count??0,latest_revision_reason:m?.latest_revision_reason??null,specification_excerpt:wt(p.specification,320)}),c=p.parent_id}let l=e.prepare("SELECT id, title, type, status, user_reviewed FROM tickets WHERE parent_id = ? ORDER BY type, id LIMIT 20").all(t.id).map(p=>{let m=r.get(p.id);return{id:p.id,title:p.title,type:p.type,status:p.status,user_reviewed:!!p.user_reviewed,plan_version:m?.plan_version??0,pending_feedback_count:m?.pending_feedback_count??0,latest_revision_reason:m?.latest_revision_reason??null}}),u=[];if(o&&t.parent_id){let p=e.prepare(`SELECT id, title, type, status, user_reviewed, branch
         FROM tickets WHERE parent_id = ? AND id != ?
         ORDER BY updated_at DESC, id DESC LIMIT ?`).all(t.parent_id,t.id,s),m=p.map(y=>y.id),g=bu(e,m),h=xu(e,m);u=p.map(y=>{let b=r.get(y.id),w=h.get(y.id);return{id:y.id,title:y.title,type:y.type,status:y.status,user_reviewed:!!y.user_reviewed,plan_version:b?.plan_version??0,pending_feedback_count:b?.pending_feedback_count??0,latest_revision_reason:b?.latest_revision_reason??null,branch:y.branch,commits_count:w?.count??0,latest_commit:w?.latest??null,answered_questions:g.get(y.id)??[]}}).sort((y,b)=>b.pending_feedback_count-y.pending_feedback_count||+(b.plan_version>1)-+(y.plan_version>1)||b.commits_count-y.commits_count||y.id-b.id)}return{ancestors:a,children:l,siblings:u,source_evidence:(t.source_evidence??[]).map(p=>({type:p.type,url:p.url,label:p.label||"",description:Xe(p.description||"",160)}))}}var Au={linked_projects:[],confirmed:[],inferred:[],stale_warnings:[],candidate_links:[]};function rd(e,t,n={}){let o=td(t),i=nd(t),s=id(e,t,{includeSiblings:n.include_siblings??!0}),r=n.include_kg!==!1&&n.knowledgeCollector?n.knowledgeCollector(e,t,s.ancestors.map(a=>a.id)):Au;return Yc({ticketId:t.id,maxBytes:n.max_bytes,gates:o,currentTask:i,branchContext:s,knowledge:r})}var od=["work_item","constrained_by","implements","relates_to"],sd=["explicit","candidate"],Ou=new Set(od),Lu=new Set(sd);function hn(e,t){return!!e.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?").get(t)}function ad(e,t){if(!t.length||!hn(e,"ticket_knowledge_links"))return[];let n=t.map(()=>"?").join(", ");return e.prepare(`SELECT id, ticket_id, project_id, entity_id, entity_kind, link_type, link_status, actor, created_at
       FROM ticket_knowledge_links
       WHERE ticket_id IN (${n}) AND link_status = 'explicit'
       ORDER BY id ASC`).all(...t)}function cd(e,t){let n=t.linkType||"relates_to",o=t.linkStatus||"explicit";if(!Ou.has(n))throw new Error(`invalid knowledge link type: ${n}. Expected one of: ${od.join(", ")}`);if(!Lu.has(o))throw new Error(`invalid knowledge link status: ${o}. Expected one of: ${sd.join(", ")}`);if(!e.prepare("SELECT id FROM tickets WHERE id = ?").get(t.ticketId))throw new Error(`ticket not found: ${t.ticketId}`);let s="";if(hn(e,"sdd_knowledge_entities")){let d=e.prepare("SELECT kind FROM sdd_knowledge_entities WHERE project_id = ? AND entity_id = ?").get(t.projectId,t.entityId);if(!d)throw new Error(`knowledge entity not found in project ${t.projectId}: ${t.entityId}`);s=d.kind}let r=t.createdAt||new Date().toISOString(),a=t.actor||"agent";return e.prepare(`INSERT INTO ticket_knowledge_links
       (ticket_id, project_id, entity_id, entity_kind, link_type, link_status, actor, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(ticket_id, project_id, entity_id, link_type)
     DO UPDATE SET link_status = excluded.link_status, entity_kind = excluded.entity_kind, actor = excluded.actor`).run(t.ticketId,t.projectId,t.entityId,s,n,o,a,r),e.prepare(`SELECT id, ticket_id, project_id, entity_id, entity_kind, link_type, link_status, actor, created_at
       FROM ticket_knowledge_links
       WHERE ticket_id = ? AND project_id = ? AND entity_id = ? AND link_type = ?`).get(t.ticketId,t.projectId,t.entityId,n)}function dd(e,t){if(!hn(e,"ticket_knowledge_links"))return{removed:0};let n=t.linkType?e.prepare("DELETE FROM ticket_knowledge_links WHERE ticket_id = ? AND project_id = ? AND entity_id = ? AND link_type = ?").run(t.ticketId,t.projectId,t.entityId,t.linkType):e.prepare("DELETE FROM ticket_knowledge_links WHERE ticket_id = ? AND project_id = ? AND entity_id = ?").run(t.ticketId,t.projectId,t.entityId);return{removed:Number(n.changes||0)}}function ld(e,t){if(!hn(e,"sdd_source_snapshots")||!hn(e,"sdd_knowledge_entity_revisions")||!t.source_url&&!(t.source_type&&t.source_id))return[];let n=e.prepare(`SELECT project_id, source_id, revision, content_hash, document
       FROM sdd_source_snapshots s
       WHERE s.revision = (
         SELECT MAX(n.revision) FROM sdd_source_snapshots n
         WHERE n.project_id = s.project_id AND n.source_id = s.source_id
       )
       AND (
         (? IS NOT NULL AND ? IS NOT NULL
           AND json_extract(s.document, '$.provider') = ?
           AND json_extract(s.document, '$.externalKey') = ?)
         OR (? IS NOT NULL AND json_extract(s.document, '$.locator') = ?)
       )`).all(t.source_type??null,t.source_id??null,t.source_type??null,t.source_id??null,t.source_url??null,t.source_url??null);if(!n.length)return[];let o=new Set(n.map(a=>`${a.project_id}:${a.source_id}`)),i=[],s=new Set,r=e.prepare(`SELECT e.project_id, e.entity_id, e.document
       FROM sdd_knowledge_entity_revisions e
       WHERE e.revision = (
         SELECT MAX(n.revision) FROM sdd_knowledge_entity_revisions n
         WHERE n.project_id = e.project_id AND n.entity_id = e.entity_id
       )`).all();for(let a of r)try{let d=JSON.parse(a.document);if(d.sources?.some(c=>o.has(`${a.project_id}:${c.id}`))){let c=`${a.project_id}:${a.entity_id}`;s.has(c)||(s.add(c),i.push({project_id:a.project_id,entity_id:a.entity_id,entity_kind:d.kind||"",match_reason:"source_snapshot_match"}))}}catch{}return i}function pd(e,t,n,o=5){if(!hn(e,"sdd_knowledge_entity_revisions"))return[];let i=[...new Set(String(t.title||"").toLowerCase().split(/[^a-z0-9]+/u).filter(a=>a.length>=4))].slice(0,8);if(!i.length)return[];let s=e.prepare(`SELECT e.project_id, e.entity_id, e.document
       FROM sdd_knowledge_entity_revisions e
       WHERE e.revision = (
         SELECT MAX(n.revision) FROM sdd_knowledge_entity_revisions n
         WHERE n.project_id = e.project_id AND n.entity_id = e.entity_id
       )`).all(),r=[];for(let a of s){let d=`${a.project_id}:${a.entity_id}`;if(!n.has(d))try{let c=JSON.parse(a.document),f=`${c.name||""} ${c.description||""}`.toLowerCase(),l=i.filter(u=>f.includes(u));if(!l.length)continue;r.push({score:l.length,project_id:a.project_id,entity_id:a.entity_id,kind:c.kind||"entity",name:c.name||a.entity_id,match_reason:`title_keyword_match:${l.slice(0,3).join(",")}`,link_status:"candidate"})}catch{}}return r.sort((a,d)=>d.score-a.score||a.name.localeCompare(d.name)).slice(0,o).map(({score:a,...d})=>d)}function Io(e,t){return!!e.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?").get(t)}function ud(e,t,n){let o={linked_projects:[],confirmed:[],inferred:[],stale_warnings:[],candidate_links:[]};if(!Io(e,"sdd_knowledge_entities")||!Io(e,"sdd_knowledge_entity_revisions"))return o;let i=ze(e),s=vt(e),r=We(e),a=ad(e,[t.id,...n]),d=ld(e,t),c=new Map;for(let w of a){let I=`${w.project_id}:${w.entity_id}`;c.has(I)||c.set(I,{project_id:w.project_id,entity_id:w.entity_id,source_link:w.ticket_id===t.id?`explicit:${w.link_type}`:`ancestor_explicit:SDD-${w.ticket_id}`})}for(let w of d){let I=`${w.project_id}:${w.entity_id}`;c.has(I)||c.set(I,{project_id:w.project_id,entity_id:w.entity_id,source_link:w.match_reason})}let f=new Set,l=[],u=[],p=[],m=new Set,g=new Set,h=new Date().toISOString(),y=e.prepare(`
    SELECT a.document, a.lifecycle
    FROM sdd_knowledge_assertions a
    WHERE a.project_id = ? AND a.kind = 'claim' AND a.subject_id = ?
      AND a.lifecycle = 'active'
      AND a.revision = (
        SELECT MAX(other.revision) FROM sdd_knowledge_assertions other
        WHERE other.project_id = a.project_id AND other.assertion_id = a.assertion_id
      )
    ORDER BY a.assertion_id
    LIMIT 20
  `);for(let w of c.values()){f.add(w.project_id);let I=`${w.project_id}:${w.entity_id}`;g.add(I);let M=i.get(w.project_id,w.entity_id);if(!M)continue;M.sources?.some(k=>!r.isCurrentVisible(w.project_id,k))&&p.push({project_id:w.project_id,ref:M.ref,kind:M.kind,name:M.name,reason:"A pinned source snapshot on this linked entity is stale or restricted",freshness:"stale"});let j=new Map([[w.entity_id,w.source_link]]),W=s.traverseSnapshot(w.project_id,{start:w.entity_id,predicates:["constrained_by","depends_on","implements","relates_to","touches"],depth:2,limit:30,includeInferred:!0,direction:"both",asOf:h});for(let{relationship:k}of W.matches)for(let S of[k.subject.id,k.object.id])j.has(S)||(j.set(S,`${k.epistemicStatus}:${k.predicate}`),g.add(`${w.project_id}:${S}`));for(let[k,S]of j){let A=i.get(w.project_id,k);if(!A)continue;let C=!!A.sources?.some(F=>!r.isCurrentVisible(w.project_id,F));if(C&&k!==w.entity_id&&p.push({project_id:w.project_id,ref:A.ref,kind:A.kind,name:A.name,reason:"A pinned source snapshot on this related entity is stale or restricted",freshness:"stale"}),m.has(`entity:${w.project_id}:${A.ref.id}`)||(m.add(`entity:${w.project_id}:${A.ref.id}`),S.startsWith("inferred:")?u.push({project_id:w.project_id,ref:A.ref,kind:A.kind,name:A.name,statement:A.description,epistemicStatus:"inferred",freshness:C?"stale":"current",source_link:S}):l.push({project_id:w.project_id,ref:A.ref,kind:A.kind,name:A.name,statement:A.description,epistemicStatus:"confirmed",freshness:C?"stale":"current",source_link:S,provenance:[]})),!!Io(e,"sdd_knowledge_assertions"))for(let F of y.all(w.project_id,k))try{let P=JSON.parse(F.document);if(P.scope?.length)continue;let K=`claim:${w.project_id}:${P.ref.id}`;if(m.has(K))continue;if(m.add(K),P.freshness!=="current"||P.provenance.some(se=>!r.isCurrentVisible(w.project_id,se.snapshot))){p.push({project_id:w.project_id,ref:P.ref,kind:"claim",name:A.name,reason:`Claim "${P.statement}" references a stale or restricted source snapshot`,freshness:"stale"});continue}P.epistemicStatus==="confirmed"||P.epistemicStatus==="derived"?l.push({project_id:w.project_id,ref:P.ref,kind:"claim",name:A.name,statement:P.statement,epistemicStatus:P.epistemicStatus,freshness:"current",source_link:S,provenance:P.provenance}):(P.epistemicStatus==="inferred"||P.epistemicStatus==="unverified")&&u.push({project_id:w.project_id,ref:P.ref,kind:"claim",name:A.name,statement:P.statement,epistemicStatus:P.epistemicStatus,freshness:"current",source_link:S})}catch{}}}let b=pd(e,t,g,5);return{linked_projects:[...f],confirmed:l,inferred:u,stale_warnings:p,candidate_links:b}}function Ki(e,t,n){let o=Fi(n),i=e.prepare("SELECT position, title, status, detail FROM ticket_plan_steps WHERE ticket_id = ? ORDER BY position").all(t);e.prepare("DELETE FROM ticket_plan_steps WHERE ticket_id = ?").run(t);let s=e.prepare("INSERT INTO ticket_plan_steps(ticket_id, position, title, status, detail, updated_at) VALUES (?, ?, ?, ?, ?, ?)");for(let r of o){let a=i.find(d=>d.title===r.title);s.run(t,r.position,r.title,a?.status||r.status,a?.detail||"",new Date().toISOString())}}function fd(e){let t=e.prepare("SELECT id, execution_plan FROM tickets WHERE execution_plan <> ''").all();for(let n of t)!Number(e.prepare("SELECT COUNT(*) AS count FROM ticket_plan_steps WHERE ticket_id = ?").get(n.id)?.count??0)&&Fi(n.execution_plan).length&&Ki(e,Number(n.id),n.execution_plan)}function md(e,t,n){Ki(e,t,n);let o=e.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed FROM ticket_plan_steps WHERE ticket_id = ?").get(t),i=Number(o?.total??0);if(i){let s=Number(o?.completed??0);e.prepare("UPDATE tickets SET progress_percent = ? WHERE id = ?").run(Math.round(s/i*100),t)}}var Tt=["feature","bugfix","refactor","chore","docs","test"],Iu={bugfix:[["fix",2],["fixes",2],["fixed",2],["bug",2],["hotfix",2],["broken",2],["crash",2],["crashes",2],["regression",2],["defect",2],["not working",2],["does not work",2],["doesn't work",2],["error",1],["fail",1],["fails",1],["failing",1],["incorrect",1],["wrong",1],["l\u1ED7i",2],["s\u1EEDa",2],["sai",1]],feature:[["feature",2],["implement",2],["introduce",2],["add",1],["new",1],["create",1],["support",1],["enable",1],["allow",1],["build",1],["t\xEDnh n\u0103ng",2],["th\xEAm",1],["m\u1EDBi",1]],refactor:[["refactor",2],["refactoring",2],["cleanup",2],["clean up",2],["restructure",2],["simplify",2],["extract",2],["rename",2],["tech debt",2],["reorganize",2],["t\xE1i c\u1EA5u tr\xFAc",2]],chore:[["chore",2],["upgrade",2],["bump",2],["dependency",2],["dependencies",2],["tooling",2],["maintenance",2],["config",1],["configuration",1],["ci",1],["pipeline",1],["migrate",1],["setup",1],["c\u1EA5u h\xECnh",2]],docs:[["docs",2],["documentation",2],["readme",2],["document",1],["guide",1],["t\xE0i li\u1EC7u",2]],test:[["test",2],["tests",2],["testing",2],["spec",1],["coverage",2],["e2e",2],["unit test",2],["integration test",2],["ki\u1EC3m th\u1EED",2]]};function _d(e,t){return e?/[^a-z0-9 ]/u.test(t)||t.includes(" ")?e.split(t).length-1:(e.match(new RegExp(`\\b${t}\\b`,"g"))||[]).length:0}function Xi({title:e="",body:t=""}={}){let n=String(e).toLowerCase(),o=String(t).toLowerCase(),i=[];for(let c of Tt){let f=0,l=[];for(let[u,p]of Iu[c]){let m=_d(n,u),g=_d(o,u);m&&(f+=p*2*m,l.push(`title:${u}`)),g&&(f+=p*Math.min(g,3),l.push(`body:${u}`))}i.push({kind:c,score:f,evidence:l})}i.sort((c,f)=>f.score-c.score||Tt.indexOf(c.kind)-Tt.indexOf(f.kind));let[s,r]=i;if(!s||s.score===0)return{kind:null,confidence:"none",evidence:[],scores:{}};let a=r&&r.score>0?s.score/r.score:1/0,d=a>=2&&s.score>=4?"high":a>1?"medium":"low";return{kind:s.kind,confidence:d,evidence:s.evidence,scores:Object.fromEntries(i.filter(c=>c.score>0).map(c=>[c.kind,c.score]))}}import{execFileSync as ju}from"node:child_process";import{relative as gd}from"node:path";var Bt=["open","in_progress","in_review","closed","hold","cancelled"],ii=["group","feature","task"],hd=["pending","in_progress","completed","blocked"];function ri(e){let t=e||"group";return ii.includes(t)||X(`invalid ticket type: ${t}. Expected one of: ${ii.join(", ")}`),t}function Do(e){return e==null||e===""?null:(Tt.includes(e)||X(`invalid ticket kind: ${e}. Expected one of: ${Tt.join(", ")}`),e)}function wd(e){if(e==null||e==="")return null;let t=Number(e);return(!Number.isInteger(t)||t<=0)&&X(`invalid parent id: ${e}`),t}function kd(e){if(e==null||e==="")return null;let t=Number(e);return(!Number.isInteger(t)||t<0||t>100)&&X(`invalid progress percent: ${e}`),t}function Ed(e,t,n,o=null){if(!t)return n==="feature"&&X("feature tickets must have a group parent"),null;o&&Number(t)===Number(o)&&X("ticket cannot be its own parent");let i=e.prepare("SELECT id, type FROM tickets WHERE id = ?").get(t);return i||X(`parent ticket not found: ${t}`),n==="group"&&X("group tickets must not have a parent"),n==="feature"&&i.type!=="group"&&X("feature tickets must be linked under a group ticket"),n==="task"&&!["group","feature"].includes(i.type)&&X("task tickets may be top-level or linked under group or feature tickets"),t}function jo(e){try{return ju("git",e,{cwd:process.cwd(),encoding:"utf8",stdio:["ignore","pipe","ignore"]}).trim()||null}catch{return null}}function vd(){return{branch:jo(["branch","--show-current"]),head_commit:jo(["rev-parse","HEAD"]),remote_url:jo(["remote","get-url","origin"])}}function Du(e,t){if(!e||!t)return null;let n=e.replace(/^git@([^:]+):/,"https://$1/").replace(/^ssh:\/\/git@([^/]+)\//,"https://$1/").replace(/\.git$/,"");return/^https?:\/\//.test(n)?`${n}/commit/${t}`:null}function yd(e){if(e===void 0)return;let t=je(e).trim();if(!t)return[];let n;try{n=JSON.parse(t)}catch{X("source evidence must be a JSON array or @file containing JSON")}return Array.isArray(n)||X("source evidence must be a JSON array"),n.map((o,i)=>{(!o||typeof o!="object")&&X(`source evidence item ${i+1} must be an object`);let s=String(o.url||"").trim();return/^https?:\/\//i.test(s)||X(`source evidence item ${i+1} requires an http(s) url`),{type:o.type==="image"?"image":"link",url:s,label:String(o.label||"").trim(),description:String(o.description||"").trim()}})}function Td(e,t){if(e.type!=="task"||!String(t||"").trim())return;let n=Fc(e,t);n.length&&console.error(`execution plan does not match the plan stage yet:
- ${n.join(`
- `)}`)}function Cu(e){let t=jt();return n=>{for(let o of ho(e,t)){let i=o.nodes.find(s=>s.reachable&&s.gate===n);if(i)return{stage:i,workflow:o}}return null}}function $u(e){if(!e.workflow_name)return{name:null,version:null,path:null,read:"pnpm sdd workflows",reason:"this ticket does not name a workflow; pick the one that matches what the user asked for",stage:null};let t=_n(e),n=Cu(t.name),o=null,i="",s=Array.isArray(e.pending_feedback)?e.pending_feedback:[],r=s.length&&!["closed","cancelled"].includes(e.status)?`${s.length} pending feedback item(s) to address in v${(e.plan_version||0)+1}: "${wt(s.at(-1).text,100)}"`:"";if(e.type==="task"&&!["closed","cancelled"].includes(e.status))if(e.user_reviewed)if(!e.commits.length&&!["confirmed","skipped"].includes(e.local_review)){o=n("local_review");let c="the next gate ahead is the local review; commits and PRs are refused until the user confirms";i=r?`${c}; ${r}`:c}else r&&(i=r);else{o=n("approval")||{stage:t.nodes.find(f=>f.key===t.start)||null,workflow:t};let c=String(e.execution_plan||"").trim()?"the execution plan is written but not approved":"this task has no execution plan yet";i=r?`${c}; ${r}`:c}let a=o?.stage||null,d=o?.workflow||t;return{name:t.name,version:t.version,path:t.path,read:`pnpm sdd workflow ${a?d.name:t.name}`,reason:i,stage:a?{key:a.key,title:a.title,gate:a.gate,workflow:d.name,instructions:a.instructions}:null}}function Bi(e,t){let n=Te(e,t);return{...n,workflow:$u(n)}}function Te(e,t){let n=Xc(e,t);return n||X(`ticket not found: ${t}`),n}function Sd(e,t=10,n=50){if(e==null||e==="")return t;let o=Number(e);return(!Number.isInteger(o)||o<=0)&&X(`invalid limit: ${e}`),Math.min(o,n)}function Mu(e){let t=ri(e);return t==="group"?[]:t==="feature"?["group"]:t==="task"?["group","feature"]:[]}function Co(e,t){let n=je(t.query||t._[1]||"").trim();n||X("smart-search requires <query> or --query <text|@file>");let o=Sd(t.limit),i=t.parent_for?ri(t.parent_for):null,s=i?Mu(i):null;i&&s.length===0&&X(`${i} tickets cannot have a parent`),t.status&&!Bt.includes(t.status)&&X(`invalid status: ${t.status}. Expected one of: ${Bt.join(", ")}`);let r=Do(t.kind),a=Bc(e),d=ti(e).map(l=>{let u=a.get(l.id);return u?{...l,...u}:l}),f=Pc(d,{query:n,limit:o,parentFor:i,isEligible(l){return!(t.type&&l.type!==ri(t.type)||r&&l.kind!==r||t.status&&l.status!==t.status||s&&!s.includes(l.type))}}).map(({ticket:l,score:u,matched_fields:p,related_children:m})=>{let g=Jc(e,l);return{score:u,matched_fields:p,related_children:m.sort((h,y)=>y.score-h.score).slice(0,3),...g}});return{query:n,kind_detection:Xi({title:n}),parent_for:i,parent_suggestion:Hc(f,i),results:f}}function $o(e,t){t.title||X("create requires --title");let n=Oe(),o=vd();return ae(e,()=>Uu(e,t,n,o))}function Uu(e,t,n,o){let i=ri(t.type),s=Ed(e,wd(t.parent_id),i),r=je(t.raw_requirement),a=je(t.specification),d=je(t.execution_plan),c=je(t.source_snapshot),f=yd(t.source_evidence)||[],l=t.workflow?Dt(t.workflow).name:i==="task"?jt().default_workflow:null,u=Do(t.kind),p=u?"explicit":null,m=null;!u&&i==="task"&&(m=Xi({title:t.title,body:[r,a,c].join(`
`)}),m.kind&&(u=m.kind,p="detected"));let g=e.prepare(`
    INSERT INTO tickets (
      parent_id, title, raw_requirement, specification, execution_plan, source_type,
      source_id, source_url, source_snapshot, source_evidence, branch, base_commit, type, kind,
      head_commit, pr_url, pr_number, pr_status, pipeline_status, pipeline_url,
      action_items, user_comments, open_questions, workflow_name, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(s,t.title,r,a,d,t.source_type||null,t.source_id||null,t.source_url||null,c,JSON.stringify(f),t.branch||o.branch,t.base_commit||o.head_commit,i,u,t.head_commit||o.head_commit,t.pr_url||null,t.pr_number||null,t.pr_status||null,t.pipeline_status||null,t.pipeline_url||null,je(t.action_items),je(t.user_comments),je(t.open_questions),l,n,n),h=Number(g.lastInsertRowid);if(a||d){let y=Ao(e,{ticketId:h,actor:t.actor||"agent",rationale:je(t.revision_reason||"").trim(),createdAt:n,feedbackEvents:[]});a&&Qn(e,h,"specification",a,y.id,n),d&&Qn(e,h,"execution_plan",d,y.id,n)}return d&&Ki(e,h,d),$e(e,h,"ticket.created",{title:t.title,type:i,parent_id:s,kind:u,kind_source:p,kind_confidence:m?.confidence||null,description:ut(t)},t.actor||"agent"),d&&Td({type:i,specification:a},d),Te(e,h)}function Fu(e){if(e==null||e==="")return;let t=Array.isArray(e)?e:String(e).split(",").map(i=>i.trim()).filter(Boolean),n=new Set,o=[];for(let i of t){let s=Number(i);(!Number.isInteger(s)||s<=0)&&X(`invalid reason event id: ${i}`),n.has(s)||(n.add(s),o.push(s))}return o}function Mo(e,t,n){return ae(e,()=>Wu(e,t,n))}function Wu(e,t,n){let o=Te(e,t),i={};for(let m of["title","raw_requirement","source_type","source_id","source_url","source_snapshot","branch","base_commit","head_commit","pr_url","pr_number","pr_status","pipeline_status","pipeline_url","action_items","user_comments","open_questions"])n[m]!==void 0&&(i[m]=m.endsWith("snapshot")||["raw_requirement","action_items","user_comments","open_questions"].includes(m)?je(n[m]):n[m]);n.source_evidence!==void 0&&(i.source_evidence=JSON.stringify(yd(n.source_evidence))),n.progress_percent!==void 0&&(i.progress_percent=kd(n.progress_percent)),n.kind!==void 0&&(i.kind=Do(n.kind));let s=n.type!==void 0?ri(n.type):o.type;n.type!==void 0&&(i.type=s),n.parent_id!==void 0&&(i.parent_id=Ed(e,wd(n.parent_id),s,t)),n.specification!==void 0&&(i.specification=je(n.specification)),n.execution_plan!==void 0&&(i.execution_plan=je(n.execution_plan));let r=je(n.revision_reason||"").trim(),a=Fu(n.reason_event_ids),d=Uc(o,i),c=[];if(d.specChanged||d.planChanged){let m=xo(e,Number(t))+1;a!==void 0?c=a.map(g=>{let h=e.prepare("SELECT id, type, actor, payload, created_at FROM ticket_events WHERE ticket_id = ? AND id = ?").get(Number(t),g);h||X(`reason event not found for ticket ${t}: ${g}`);let y={};try{y=JSON.parse(h.payload||"{}")}catch{y={}}return{...h,payload:y}}):c=ei(e,Number(t)).map(g=>({id:g.event_id,type:g.type,actor:g.actor,text:g.text,created_at:g.created_at})),m>=2&&c.length===0&&!r&&X(`creating plan version v${m} requires a reason: either address pending user feedback or pass revision_reason explaining why the specification or plan changed`)}if(d.invalidatesApproval&&(i.user_reviewed=0,i.approved_revision_id=null,d.resetLocalReview&&(i.local_review="pending")),Object.keys(i).length===0)return o;let f=Oe(),l=n.actor||"agent";i.updated_at=f;let u=Object.keys(i);if(e.prepare(`UPDATE tickets SET ${u.map(m=>`${m} = ?`).join(", ")} WHERE id = ?`).run(...u.map(m=>i[m]),Number(t)),d.auditInvalidation&&$e(e,Number(t),"ticket.approval_invalidated",{reason:"spec_or_plan_changed"},l,f),d.specChanged||d.planChanged){let m=Ao(e,{ticketId:Number(t),actor:l,rationale:r,createdAt:f,feedbackEvents:c}),g={version:m.version,version_id:m.id,rationale:r||null,reason_event_ids:c.map(h=>h.id)};d.specChanged&&(Qn(e,Number(t),"specification",i.specification,m.id,f),$e(e,Number(t),"ticket.spec_updated",g,l,f)),d.planChanged&&(Qn(e,Number(t),"execution_plan",i.execution_plan,m.id,f),md(e,Number(t),i.execution_plan),$e(e,Number(t),"ticket.plan_updated",g,l,f),Td({type:s,specification:i.specification??o.specification},i.execution_plan))}let p=u.filter(m=>!["updated_at","user_reviewed","approved_revision_id","specification","execution_plan"].includes(m));return p.length&&$e(e,Number(t),"ticket.updated",{fields:p},l,f),Te(e,t)}function Hu(e,t,n){let o=[`### ${t} - ${Oe()}`,"",n.trim()].join(`
`);return[String(e||"").trim(),o].filter(Boolean).join(`

`)}function Uo(e,t,n){let o=Te(e,t),i=je(n.comment||n.description||"").trim();i||X("comment requires --comment <text|@file>");let s=n.actor||"user",r=Hu(o.user_comments,s,i);return e.prepare("UPDATE tickets SET user_comments = ?, updated_at = ? WHERE id = ?").run(r,Oe(),Number(t)),$e(e,Number(t),"ticket.user_commented",{comment:i},s),Te(e,t)}function Pu(e,t,n,o,i,s){Qe[o]||X(`unknown question category: ${o}. Expected one of: ${Object.keys(Qe).join(", ")}`);let r=n.sections[o];r||X(`ticket ${t.id} has no ${o} questions`);let a=je(i.answer).trim();a||X("answer requires --answer <text|@file>");for(let[I,M]of Lo)I.test(a)&&X(`answer contains a ${M}; never put secrets in a ticket answer`);let d=String(i.question||"").trim();d||X("answer requires --question <number|exact text>");let{lines:c,items:f}=ni(r);f.length||X(`the ${o} section has no top-level list questions; rewrite each question as its own list item before answering`);let l=Number(d),u=d.replace(/^([-*]|\d+[.)])\s+/,"").replace(/^\[[ xX]\]\s+/,"").trim(),p=Number.isInteger(l)&&l>0?f[l-1]?[f[l-1]]:[]:f.filter(I=>I.text===u);p.length||X(`question not found in ${o}: ${d}. Use a 1-based question number or its exact text`),p.length>1&&X(`more than one ${o} question matches "${d}"; use its 1-based number`);let m=p[0];m.answered&&X(`question ${f.indexOf(m)+1} in ${o} already has an inline answer`);let g=String(s||i.actor||"user").replace(/[\r\n]+/g," ").replace(/[()[\]*_`<>]/g,"").trim()||"user",h=a.split(/\r?\n/),y=[`  > **Answer (${g}):**${h[0]?` ${h[0]}`:""}`,...h.slice(1).map(I=>`  > ${I}`)];c.splice(m.index+1,0,...y),n.sections[o]=c.join(`
`).trim();let b=zi(n.sections,n.unclassified),w=ni(n.sections[o]).items.filter(I=>!I.answered).length;return e.prepare("UPDATE tickets SET open_questions = ?, updated_at = ? WHERE id = ?").run(b,Oe(),Number(t.id)),$e(e,Number(t.id),"ticket.question_answered",{category:o,audience:Qe[o].audience,question_index:f.indexOf(m)+1,question:m.text,answer:a,remaining:w,all_answered:w===0,description:ut(i)},s?i.actor:g),Te(e,t.id)}function Ji(e,t,n,o){let i=Te(e,t),s=qi(i.open_questions),r=n.category?String(n.category).toLowerCase():"";if(n.answer!==void 0)return Pu(e,i,s,r,n,o);if(n.clear){r&&!Qe[r]&&X(`unknown question category: ${r}`),r&&delete s.sections[r];let l=r?zi(s.sections,s.unclassified):"";return e.prepare("UPDATE tickets SET open_questions = ?, updated_at = ? WHERE id = ?").run(l,Oe(),Number(t)),$e(e,Number(t),"ticket.questions_cleared",{category:r||"all",description:ut(n)},n.actor||"agent"),Te(e,t)}let a=(je(n.questions||n.open_questions||"")||Qc(n.items)).trim();a||X("questions requires --questions <text|@file>"),r||X(`questions requires --category <${Object.keys(Qe).join("|")}>. Classify each question by who must answer it: `+Object.entries(Qe).map(([l,u])=>`${l} \u2192 ${u.audience} (${u.about})`).join("; ")),Qe[r]||X(`unknown question category: ${r}. Expected one of: ${Object.keys(Qe).join(", ")}`);let d=Qe[r],c=Vc(r,a);if(c.errors.length&&X(`questions for ${r} (${d.audience}) rejected:
- ${c.errors.join(`
- `)}`),n.dry_run)return{ticket_id:Number(t),category:r,audience:d.audience,ok:!0,warnings:c.warnings,questions:a};s.sections[r]=a;let f=zi(s.sections,s.unclassified);return e.prepare("UPDATE tickets SET status = 'hold', open_questions = ?, updated_at = ? WHERE id = ?").run(f,Oe(),Number(t)),$e(e,Number(t),"ticket.questions_opened",{from:i.status,to:"hold",category:r,audience:d.audience,count:Pi(a).filter(l=>/^[-*]\s+|^\d+[.)]\s+/.test(l.line)).length||Pi(a).length,warnings:c.warnings,questions:a,description:ut(n)}),c.warnings.length&&!n.json&&console.error(`questions recorded with warnings:
- ${c.warnings.join(`
- `)}`),Te(e,t)}function ut(e={}){return je(e.description||e.note||"")}function Nd(e,t,n,o,i,s){let r=Te(e,t);return Bt.includes(n)||X(`invalid status: ${n}. Expected one of: ${Bt.join(", ")}`),qc(e,Number(t),n,o,{from:r.status,to:n,...s,description:ut(i)},Oe()),Te(e,t)}function Rd(e,t,n,o){return ae(e,()=>{let i=Te(e,t);if(i.type==="task"&&["in_progress","in_review","closed"].includes(n)){let r=_n(i),a=r.effective_gates||r.gates;if((a.approval||a.local_review)&&!i.user_reviewed&&X("current execution plan is not approved; ask the user to approve it before moving this task"),n==="in_progress"){if(o.workflow){let d=Dt(o.workflow),c=d.effective_gates||d.gates;(a.local_review&&!c.local_review||a.approval&&!c.approval&&!c.local_review)&&X("the requested workflow would remove a required review gate")}return qu(e,t,o)}Wo(e,t,{},`move to ${n}`)}return o.workflow&&X("a workflow can only be selected when starting a task"),Nd(e,t,n,(n==="in_review"?"ticket.review_requested":n==="closed"?"ticket.closed":void 0)||"ticket.status_changed",o,{})})}function qu(e,t,n){let o=Te(e,t);o.type!=="task"&&X("only task tickets can be started for implementation");let i=n.workflow?Dt(n.workflow):_n(o);return(i.effective_gates||i.gates).approval&&!o.user_reviewed&&X("current execution plan is not approved; ask the user to review and approve it before implementation"),Ad(e,t,i),Nd(e,t,"in_progress","ticket.implementation_started",n,{workflow_name:i.name,workflow_version:i.version})}function Fo(e,t,n){Te(e,t);let o=ut(n);o.trim()||X("progress-log requires --description <text|@file>");let i=kd(n.percent??n.progress_percent),s={updated_at:Oe()};i!==null&&(s.progress_percent=i);let r=Object.keys(s);e.prepare(`UPDATE tickets SET ${r.map(c=>`${c} = ?`).join(", ")} WHERE id = ?`).run(...r.map(c=>s[c]),Number(t));let a=null,d=null;if(n.step_status!==void 0){a=String(n.step_status),hd.includes(a)||X(`invalid step status: ${a}. Expected one of: ${hd.join(", ")}`);let c=String(n.step||"").trim();c||X("--step-status requires --step <name|number>");let f=Number(c);if(d=Number.isInteger(f)?e.prepare("SELECT * FROM ticket_plan_steps WHERE ticket_id = ? AND position = ?").get(Number(t),f):e.prepare("SELECT * FROM ticket_plan_steps WHERE ticket_id = ? AND title = ?").get(Number(t),c),d||X(`execution plan step not found: ${c}`),e.prepare("UPDATE ticket_plan_steps SET status = ?, detail = ?, updated_at = ? WHERE id = ?").run(a,o,Oe(),d.id),i===null){let l=e.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed FROM ticket_plan_steps WHERE ticket_id = ?").get(Number(t));i=l.total?Math.round(Number(l.completed||0)/Number(l.total)*100):null,i!==null&&e.prepare("UPDATE tickets SET progress_percent = ? WHERE id = ?").run(i,Number(t))}}return $e(e,Number(t),"ticket.progress_logged",{description:o,step:d?.title||n.step||"",step_position:d?.position||null,step_status:a,percent:i}),Te(e,t)}function Wo(e,t,n,o){let i=Te(e,t);if(i.type!=="task"||i.local_review==="confirmed"||i.local_review==="skipped")return i;let s=_n(i);if(!(s.effective_gates||s.gates).local_review)return i;let r=typeof n.skip_local_review=="string"?je(n.skip_local_review).trim():"";if(r)return e.prepare("UPDATE tickets SET local_review = 'skipped', updated_at = ? WHERE id = ?").run(Oe(),Number(t)),$e(e,Number(t),"ticket.local_review_skipped",{action:o,reason:r,description:r},n.actor||"agent"),Te(e,t);X(`${o} requires a confirmed local review (current: ${i.local_review}). Request it with \`local-review ${t} --status requested --description "<changed files, verification result, local URL>"\`, stop, and wait for the user to confirm in the UI or with \`local-review ${t} --status confirmed --actor user\`. Pass --skip-local-review "<reason>" only when the user explicitly asked to skip it.`)}function Ho(e,t,n){let o=Te(e,t);o.type!=="task"&&X("local-review applies to task tickets only");let i=String(n.status||"");["requested","changes_requested","confirmed"].includes(i)||X(`invalid local review status: ${i||"(none)"}. Expected requested, changes_requested, or confirmed`);let s=ut(n);i==="requested"&&!s.trim()&&X("local-review --status requested requires --description with the changed files, verification result, and how to review locally");let r=n.actor||(i==="confirmed"||i==="changes_requested"?"user":"agent"),a={local_review:i,updated_at:Oe()};i==="requested"&&(a.local_review_note=s);let d=Object.keys(a);return e.prepare(`UPDATE tickets SET ${d.map(c=>`${c} = ?`).join(", ")} WHERE id = ?`).run(...d.map(c=>a[c]),Number(t)),$e(e,Number(t),`ticket.local_review_${i}`,{from:o.local_review,to:i,description:s},r),Te(e,t)}function Po(e,t,n){n.commit_hash||X("add-commit requires --commit-hash"),Wo(e,t,n,"add-commit");let o=vd(),i=n.url||Du(o.remote_url,n.commit_hash);return e.prepare(`
    INSERT INTO ticket_commits(ticket_id, commit_hash, parent_hash, branch, message, author, url, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(Number(t),n.commit_hash,n.parent_hash||null,n.branch||o.branch,n.message||null,n.author||null,i,Oe()),e.prepare("UPDATE tickets SET head_commit = ?, updated_at = ? WHERE id = ?").run(n.commit_hash,Oe(),Number(t)),$e(e,Number(t),"ticket.commit_added",{commit_hash:n.commit_hash,url:i||""}),Te(e,t)}function qo(e,t,n){Wo(e,t,n,"pr");let o={};for(let s of["pr_url","pr_number","pr_status"])n[s]!==void 0&&(o[s]=n[s]||null);Object.keys(o).length===0&&X("pr requires at least one of --pr-url, --pr-number, or --pr-status"),o.updated_at=Oe();let i=Object.keys(o);return e.prepare(`UPDATE tickets SET ${i.map(s=>`${s} = ?`).join(", ")} WHERE id = ?`).run(...i.map(s=>o[s]),Number(t)),$e(e,Number(t),"ticket.pr_updated",{pr_url:o.pr_url,pr_number:o.pr_number,pr_status:o.pr_status,description:ut(n)}),Te(e,t)}function zo(e,t,n){Te(e,t);let o={};for(let s of["pipeline_status","pipeline_url"])n[s]!==void 0&&(o[s]=n[s]||null);Object.keys(o).length===0&&X("pipeline requires --pipeline-status or --pipeline-url"),o.updated_at=Oe();let i=Object.keys(o);return e.prepare(`UPDATE tickets SET ${i.map(s=>`${s} = ?`).join(", ")} WHERE id = ?`).run(...i.map(s=>o[s]),Number(t)),$e(e,Number(t),"ticket.pipeline_updated",{pipeline_status:o.pipeline_status,pipeline_url:o.pipeline_url,description:ut(n)}),Te(e,t)}function Ko(e,t,n){Te(e,t);let o=ut(n);return o.trim()||X("action-log requires --description <text|@file>"),e.prepare("UPDATE tickets SET updated_at = ? WHERE id = ?").run(Oe(),Number(t)),$e(e,Number(t),"ticket.action_logged",{action_type:n.action_type||"",status:n.status||"",url:n.url||"",description:o}),Te(e,t)}var zu=`
  SELECT
    ticket_events.id,
    ticket_events.ticket_id,
    ticket_events.type,
    ticket_events.actor,
    ticket_events.payload,
    ticket_events.created_at,
    tickets.id AS existing_ticket_id,
    tickets.title AS ticket_title,
    tickets.type AS ticket_type,
    tickets.kind AS ticket_kind,
    tickets.status AS ticket_status
  FROM ticket_events
  LEFT JOIN tickets ON tickets.id = ticket_events.ticket_id
`;function Ku(e){let t=JSON.parse(e.payload||"{}"),n=e.existing_ticket_id!==null&&e.existing_ticket_id!==void 0;return{id:e.id,ticket_id:e.ticket_id,type:e.type,actor:e.actor,payload:t,created_at:e.created_at,ticket_exists:n,ticket_title:n?e.ticket_title:typeof t.title=="string"?t.title:null,ticket_type:n?e.ticket_type:typeof t.type=="string"?t.type:null,ticket_kind:n?e.ticket_kind:typeof t.kind=="string"?t.kind:null,ticket_status:n?e.ticket_status:typeof t.status=="string"?t.status:null}}function Xu(e){if(e==null||e==="")return null;let t=Number(e);return(!Number.isInteger(t)||t<=0)&&X(`invalid cursor: ${e}`),t}function Xo(e,t={}){let n=Sd(t.limit,50,200),o=Xu(t.before),i=e.prepare(`${zu} WHERE (? IS NULL OR ticket_events.id < ?) ORDER BY ticket_events.id DESC LIMIT ?`).all(o,o,n+1),s=i.length>n,r=i.slice(0,n).map(Ku);return{events:r,has_more:s,next_cursor:s?r[r.length-1].id:null}}function bd(e){return Number(e.prepare("SELECT COALESCE(MAX(id), 0) AS id FROM workspace_revisions").get().id)}function Bu(e){return`${e.kind==="workflow"?`workflow ${e.name}`:`skill ${e.name}`} (${e.change})`}function xd(e,t){return t.type!=="task"||t.workspace_revision===null||t.workspace_revision===void 0?[]:e.prepare("SELECT * FROM workspace_revisions WHERE id > ? AND actor = 'user' ORDER BY id").all(Number(t.workspace_revision)).filter(n=>n.kind!=="workflow"||n.name===(t.workflow_name||""))}function Bo(e,t){let n=xd(e,t);return n.length?{ticket_id:t.id,title:t.title,status:t.status,workflow_name:t.workflow_name||null,workflow_version:t.workflow_version||null,revisions:n.map(o=>({id:o.id,kind:o.kind,name:o.name,change:o.change,summary:o.summary,created_at:o.created_at}))}:null}function Ad(e,t,n){e.prepare("UPDATE tickets SET workflow_name = ?, workflow_version = ?, workspace_revision = ?, updated_at = ? WHERE id = ?").run(n.name,n.version,bd(e),Oe(),Number(t))}function Jo(e,t,n={}){let o=Te(e,t);o.type!=="task"&&X("reload applies to task tickets");let i=xd(e,o),s=n.workflow?Dt(n.workflow):_n(o);return Ad(e,t,s),$e(e,Number(t),"ticket.workspace_reloaded",{workflow_name:s.name,workflow_version:s.version,previous_version:o.workflow_version,changes:i.map(Bu),description:ut(n)},n.actor||"agent"),{reloaded:!0,ticket_id:Number(t),workflow:s,changes:i.map(r=>({...r,path:r.kind==="skill"?`${st(gd(He,ot))}/${r.name}/SKILL.md`:st(gd(He,Oc(r.name)))}))}}function Go(e,t,n={}){let o=Bi(e,t),i=Bo(e,o);return rd(e,{...o,workspace_drift:i},{max_bytes:n.max_bytes!==void 0?Number(n.max_bytes):void 0,include_siblings:n.include_siblings!==void 0?!!n.include_siblings:!0,include_kg:n.include_kg!==void 0?!!n.include_kg:!0,knowledgeCollector:ud})}function Ju(e,t,n=3){let o=Math.max(1,Math.min(6,Number(n)||3));e.prepare("SELECT id FROM tickets WHERE id = ?").get(Number(t))||X(`ticket not found: ${t}`);let s=new Set([Number(t)]),r=[{id:Number(t),dist:0}];for(;r.length;){let a=r.shift();if(a.dist>=o)continue;let d=e.prepare("SELECT parent_id FROM tickets WHERE id = ?").get(a.id);d?.parent_id&&!s.has(d.parent_id)&&(s.add(d.parent_id),r.push({id:d.parent_id,dist:a.dist+1}));for(let c of e.prepare("SELECT id FROM tickets WHERE parent_id = ?").all(a.id))s.has(c.id)||(s.add(c.id),r.push({id:c.id,dist:a.dist+1}))}return[...s].sort((a,d)=>a-d)}function Yo(e,t,n={}){let o=Ju(e,t,n.depth),i=Gc(e,o),s=String(n.filter||"all"),r=Math.max(1,Math.min(200,Number(n.limit)||50)),a=!!n.include_snapshots,d=u=>s==="all"?!0:s==="versions"?["ticket.spec_updated","ticket.plan_updated","ticket.plan_created"].includes(u.type):s==="feedback"?["ticket.user_commented","ticket.plan_changes_requested","ticket.question_answered","ticket.questions_opened","ticket.local_review_changes_requested"].includes(u.type):s==="decisions"?["ticket.approved","ticket.approval_invalidated","ticket.plan_changes_requested","ticket.local_review_changes_requested","ticket.local_review_confirmed","ticket.spec_updated","ticket.plan_updated","ticket.question_answered","ticket.user_commented"].includes(u.type):s==="delivery"?["ticket.commit_added","ticket.pr_updated","ticket.pipeline_updated"].includes(u.type):!0,c=i.events.filter(d),f=c.length>r,l=a?i.tickets:i.tickets.map(({revisions:u,...p})=>p);return{root_ticket_id:Number(t),branch_ticket_ids:o,filter:s,total_events:c.length,events_truncated:f,tickets:l,events:f?c.slice(-r):c}}function Vo(e,t,n={}){return ae(e,()=>{try{return cd(e,{ticketId:Number(t),projectId:String(n.project_id||"").trim(),entityId:String(n.entity_id||"").trim(),linkType:n.link_type||"relates_to",linkStatus:n.link_status||"explicit",actor:n.actor||"agent"})}catch(o){X(o instanceof Error?o.message:String(o))}})}function Qo(e,t,n={}){return ae(e,()=>dd(e,{ticketId:Number(t),projectId:String(n.project_id||"").trim(),entityId:String(n.entity_id||"").trim(),linkType:n.link_type||void 0}))}import{mkdirSync as Yu}from"node:fs";import{dirname as Vu}from"node:path";import{DatabaseSync as Qu}from"node:sqlite";function Od(e){Yu(Vu(e),{recursive:!0});let t=new Qu(e);try{return t.exec("PRAGMA busy_timeout = 5000"),t.exec("PRAGMA journal_mode = WAL"),t.exec("PRAGMA synchronous = NORMAL"),t.exec("PRAGMA foreign_keys = ON"),ae(t,()=>{Zu(t),ef(t),Ni(t),Na(t)}),t}catch(n){throw t.close(),n}}function Zu(e){let t=n=>!!e.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?").get(n);for(let n of["credentials","auth_sessions","audit_events"]){let o=`gateway_${n}`,i=`workspace_${n}`;t(o)&&!t(i)&&e.exec(`ALTER TABLE ${o} RENAME TO ${i}`)}if(t("workspace_settings"))for(let n of["password_hash","lan_enabled","bind_host","session_ttl_hours","allowed_origins"])e.prepare("UPDATE workspace_settings SET key = ? WHERE key = ? AND NOT EXISTS (SELECT 1 FROM workspace_settings WHERE key = ?)").run(`workspace_${n}`,`gateway_${n}`,`workspace_${n}`)}function ef(e){e.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      parent_id INTEGER REFERENCES tickets(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'group',
      status TEXT NOT NULL DEFAULT 'open',
      user_reviewed INTEGER NOT NULL DEFAULT 0,
      progress_percent INTEGER,
      approved_revision_id INTEGER,
      raw_requirement TEXT NOT NULL DEFAULT '',
      specification TEXT NOT NULL DEFAULT '',
      execution_plan TEXT NOT NULL DEFAULT '',
      source_type TEXT,
      source_id TEXT,
      source_url TEXT,
      source_snapshot TEXT NOT NULL DEFAULT '',
      source_evidence TEXT NOT NULL DEFAULT '[]',
      user_comments TEXT NOT NULL DEFAULT '',
      open_questions TEXT NOT NULL DEFAULT '',
      local_review TEXT NOT NULL DEFAULT 'pending',
      local_review_note TEXT NOT NULL DEFAULT '',
      branch TEXT,
      base_commit TEXT,
      head_commit TEXT,
      pr_url TEXT,
      pr_number TEXT,
      pr_status TEXT,
      pipeline_status TEXT,
      pipeline_url TEXT,
      action_items TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ticket_versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      version INTEGER NOT NULL,
      actor TEXT NOT NULL DEFAULT 'agent',
      rationale TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      UNIQUE(ticket_id, version)
    );

    CREATE TABLE IF NOT EXISTS ticket_revisions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      version_id INTEGER REFERENCES ticket_versions(id) ON DELETE SET NULL,
      kind TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ticket_commits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      commit_hash TEXT NOT NULL,
      parent_hash TEXT,
      branch TEXT,
      message TEXT,
      author TEXT,
      url TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ticket_plan_steps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      position INTEGER NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      detail TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL,
      UNIQUE(ticket_id, position)
    );

    CREATE TABLE IF NOT EXISTS ticket_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      type TEXT NOT NULL,
      actor TEXT NOT NULL,
      payload TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ticket_version_reasons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      version_id INTEGER NOT NULL REFERENCES ticket_versions(id) ON DELETE CASCADE,
      event_id INTEGER NOT NULL REFERENCES ticket_events(id) ON DELETE CASCADE,
      reason_type TEXT NOT NULL,
      actor TEXT NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      UNIQUE(version_id, event_id)
    );

    CREATE INDEX IF NOT EXISTS ticket_versions_ticket_idx ON ticket_versions(ticket_id, version);
    CREATE INDEX IF NOT EXISTS ticket_version_reasons_version_idx ON ticket_version_reasons(version_id);
    CREATE INDEX IF NOT EXISTS ticket_version_reasons_event_idx ON ticket_version_reasons(event_id);

    CREATE TABLE IF NOT EXISTS ticket_knowledge_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      project_id TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      entity_kind TEXT NOT NULL DEFAULT '',
      link_type TEXT NOT NULL DEFAULT 'relates_to',
      link_status TEXT NOT NULL DEFAULT 'explicit',
      actor TEXT NOT NULL DEFAULT 'user',
      created_at TEXT NOT NULL,
      UNIQUE(ticket_id, project_id, entity_id, link_type)
    );

    CREATE INDEX IF NOT EXISTS ticket_knowledge_links_ticket_idx ON ticket_knowledge_links(ticket_id);
    CREATE INDEX IF NOT EXISTS ticket_knowledge_links_entity_idx ON ticket_knowledge_links(project_id, entity_id);

    CREATE TABLE IF NOT EXISTS workspace_revisions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      change TEXT NOT NULL,
      actor TEXT NOT NULL DEFAULT 'user',
      summary TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS workspace_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS workspace_credentials (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      ciphertext TEXT NOT NULL,
      nonce TEXT NOT NULL,
      auth_tag TEXT NOT NULL,
      algorithm TEXT NOT NULL,
      key_version INTEGER NOT NULL DEFAULT 1,
      secret_hint TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS workspace_auth_sessions (
      id TEXT PRIMARY KEY,
      token_hash TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      revoked_at TEXT,
      remote_address TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS workspace_audit_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      action TEXT NOT NULL,
      status TEXT NOT NULL,
      actor TEXT NOT NULL,
      remote_address TEXT NOT NULL DEFAULT '',
      detail TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS workspace_auth_sessions_token_hash_idx ON workspace_auth_sessions(token_hash);
    CREATE INDEX IF NOT EXISTS workspace_audit_events_created_at_idx ON workspace_audit_events(created_at DESC);
  `),Me(e,"tickets","type","TEXT NOT NULL DEFAULT 'group'"),Me(e,"tickets","parent_id","INTEGER REFERENCES tickets(id) ON DELETE SET NULL"),Me(e,"tickets","progress_percent","INTEGER"),Me(e,"tickets","pr_url","TEXT"),Me(e,"tickets","pr_number","TEXT"),Me(e,"tickets","pr_status","TEXT"),Me(e,"tickets","pipeline_status","TEXT"),Me(e,"tickets","pipeline_url","TEXT"),Me(e,"tickets","action_items","TEXT NOT NULL DEFAULT ''"),Me(e,"tickets","user_comments","TEXT NOT NULL DEFAULT ''"),Me(e,"tickets","open_questions","TEXT NOT NULL DEFAULT ''"),Me(e,"tickets","source_evidence","TEXT NOT NULL DEFAULT '[]'"),Me(e,"tickets","kind","TEXT"),Me(e,"tickets","local_review","TEXT NOT NULL DEFAULT 'pending'"),Me(e,"tickets","local_review_note","TEXT NOT NULL DEFAULT ''"),Me(e,"tickets","workflow_name","TEXT"),Me(e,"tickets","workflow_version","TEXT"),Me(e,"tickets","workspace_revision","INTEGER"),Me(e,"ticket_commits","url","TEXT"),Me(e,"ticket_revisions","version_id","INTEGER REFERENCES ticket_versions(id) ON DELETE SET NULL"),tf(e),fd(e),Kc(e)}function tf(e){e.exec(`
    UPDATE tickets SET type = 'group' WHERE type = 'US';
    UPDATE tickets SET type = 'feature' WHERE type = 'use_case';
    UPDATE tickets SET type = CASE WHEN parent_id IS NULL THEN 'group' ELSE 'feature' END
      WHERE type IN ('uat_feedback', 'qc_feedback');
  `)}function Me(e,t,n,o){e.prepare(`PRAGMA table_info(${t})`).all().some(s=>s.name===n)||e.exec(`ALTER TABLE ${t} ADD COLUMN ${n} ${o}`)}var sf=nf(of(import.meta.url)),gN=rf(sf,".."),hN=1024*1024;function af(){return Ya(He)}function Zo(e=af()){return Od(e)}import{randomUUID as df}from"node:crypto";import{McpServer as lf}from"@modelcontextprotocol/sdk/server/mcp.js";import{z as es}from"zod";var cf=64*1024;function Gi(e,t=cf){let n=Ne(e),o=JSON.stringify(n);if(Buffer.byteLength(o,"utf8")<=t)return o;if(n&&typeof n=="object"&&!Array.isArray(n)&&Array.isArray(n.matches)){let i={...n,matches:[...n.matches],truncated:!0};for(;i.matches.length>0;){if(o=JSON.stringify(i),Buffer.byteLength(o,"utf8")<=t)return o;i.matches.pop()}if("graph"in i&&delete i.graph,"blockingConflicts"in i&&delete i.blockingConflicts,o=JSON.stringify(i),Buffer.byteLength(o,"utf8")<=t)return o}throw new Error("MCP result exceeds its byte limit")}function Ld(e,t,n,o,i,s){let r=()=>e.inspectMachine(o,i.projectId,i.runId,i.leaseId),a=r();return function(){let c=new lf({name:"sdd-workflow",version:"0.1.0"});function f(p,m){let g=df();try{s(p,"requested",g);let h=Gi(m(),64*1024);return s(p,"succeeded",g),{_meta:{correlationId:g},content:[{type:"text",text:h}]}}catch{try{s(p,"rejected",g)}catch{}return{isError:!0,content:[{type:"text",text:JSON.stringify({error:{code:"workflow_request_rejected",correlationId:g}})}]}}}let l=es.strictObject({});c.registerTool("workflow_status",{description:"Read the state of the workflow run assigned to this session.",inputSchema:l,annotations:{readOnlyHint:!0}},()=>f("workflow_status",()=>{let{canSubmit:p,knowledgeTools:m,...g}=r();return g})),c.registerTool("workflow_current",{description:"Read the current step and checkpoint of the assigned run.",inputSchema:l,annotations:{readOnlyHint:!0}},()=>f("workflow_current",()=>{let p=r();return{step:p.step,ordinal:p.ordinal,version:p.version,state:p.state,canSubmit:a.canSubmit&&p.canSubmit}}));function u(p,m,g,h){a.knowledgeTools.includes(p)&&c.registerTool(p,{description:m,inputSchema:g,annotations:{readOnlyHint:!0}},y=>f(p,()=>e.readKnowledge(o,i,a,p,b=>h(g.parse(y),b))))}if(u("space_search","Retrieve ranked knowledge and exact citations for the assigned project.",Ut.omit({graph:!0}),(p,{project:m,limits:g})=>n.retrieve.inSnapshot(m,{...p,limit:Math.min(p.limit,g.maxResults)})),u("space_get","Read an exact visible knowledge revision in the assigned project.",jn,(p,{project:m})=>{let g=n.retrieve.lookup(m,p);if(!g)throw new Error("Knowledge revision is unavailable");return g}),u("artifact_get","Read verified artifact metadata from the current workflow run.",v,(p,{project:m,runId:g,ordinal:h})=>n.artifacts().inspectRunArtifact(m,g,h,p)),u("evidence_get","Read scoped evidence, its trust label, and the verified artifact reference.",es.strictObject({id:_}),(p,{project:m,runId:g,ordinal:h})=>n.artifacts().inspectRunEvidence(m,g,h,p.id)),u("space_neighbors","Traverse allowed knowledge relationships within the assigned project.",an.omit({asOf:!0}),(p,{project:m,limits:g})=>n.graph.traverseSnapshot(m,{...p,depth:Math.min(p.depth,g.maxDepth),includeInferred:p.includeInferred&&g.includeInferred,limit:Math.min(p.limit,g.maxResults)})),u("space_brief","Read the pinned context for the assigned run.",l,(p,{context:m})=>{if(!m)throw new Error("A visible Context Bundle is required");return m}),u("space_rules_for","Read the assigned run's mandatory context, conflicts, and missing inputs.",l,(p,{context:m})=>{if(!m)throw new Error("A visible Context Bundle is required");return{bundle:m.ref,mandatory:m.mandatory,invariantMatrix:m.invariantMatrix,conflicts:m.potentialConflicts,missing:m.missing}}),a.canSubmit&&i.leaseId){let p=i.leaseId;c.registerTool("workflow_submit",{description:"Submit outputs for the automatic step leased to this session.",inputSchema:es.strictObject({requestId:_.max(128),outputs:rn}),annotations:{idempotentHint:!0}},({requestId:m,outputs:g})=>f("workflow_submit",()=>{if(!t.canAct(o,i.projectId,"project.read")||Buffer.byteLength(JSON.stringify(g))>64*1024)throw new Error("Workflow submission is unauthorized or too large");return e.complete(o,{runId:i.runId,leaseId:p,requestId:m,result:{kind:"success",outputs:g}},{projectId:i.projectId,ordinal:a.ordinal,version:a.version})}))}return c}}import{closeSync as pf,fstatSync as uf,openSync as ff,constants as ts,readFileSync as mf,unlinkSync as LN,writeFileSync as IN}from"node:fs";import{z as Id}from"zod";var _f=Id.strictObject({projectId:_,token:Id.string().regex(uc)});function jd(e){let t=ff(e,ts.O_RDONLY|ts.O_NOFOLLOW|ts.O_NONBLOCK);try{let n=uf(t);if(!n.isFile()||n.size>4096||process.platform!=="win32"&&((n.mode&63)!==0||process.getuid!==void 0&&n.uid!==process.getuid()))throw new Error("Select a private local credential file owned by the current user");return _f.parse(JSON.parse(mf(t,"utf8")))}finally{pf(t)}}import{randomUUID as hf}from"node:crypto";import{McpServer as wf}from"@modelcontextprotocol/sdk/server/mcp.js";import{z as Jt}from"zod";import{request as gf}from"node:http";var oi=class extends Error{detail;constructor(t){super(t.message),this.detail=t}};function Dd(e,t){let n=new URL(e);if(n.protocol!=="http:"||n.username||n.password||n.pathname!=="/"||n.search||n.hash||!["127.0.0.1","[::1]","localhost"].includes(n.hostname))throw new Error("Use an HTTP loopback server URL without credentials, path or query");let o=n.hostname==="localhost"?"127.0.0.1":n.hostname.replace(/^\[|\]$/g,""),i=`${eo}/${encodeURIComponent(_.parse(t.projectId))}`;return function(r,a="",d){let c=d===void 0?void 0:JSON.stringify(d);return new Promise((f,l)=>{let u=gf({hostname:o,port:n.port||80,method:r,path:i+a,headers:{Authorization:`Bearer ${t.token}`,...c!==void 0&&{"Content-Type":"application/json","Content-Length":Buffer.byteLength(c)}}},p=>{let m=[],g=0;p.on("data",h=>{if(g+=h.byteLength,g>10485760){p.destroy(new Error("Local API response is too large"));return}m.push(h)}),p.once("error",l),p.once("end",()=>{try{let h=Buffer.concat(m).toString("utf8");if(h.includes(t.token))throw new Error("Unexpected local API response");let y=JSON.parse(h),b=p.statusCode??500;if(b>=200&&b<300)return f(y);let w=li.safeParse(y?.error);if(!w.success)throw new Error("Unexpected local API response");l(new oi(w.data))}catch(h){l(h)}})});u.setTimeout(15e3,()=>u.destroy(new Error("Local API request timed out"))),u.once("error",l),u.end(c)})}}var Cd=Jt.strictObject({}),ns=Jt.strictObject({offset:Jt.int().min(0).max(1e4).optional()}),si=Jt.strictObject({runId:_}),kf=si.extend({after:Jt.int().min(0).max(Number.MAX_SAFE_INTEGER).optional()}),Ef=si.extend({reference:Fe.replayRunContext.body});function $d(e,t){let n=Dd(e,t),o=new wf({name:"sdd-project",version:"0.1.0"});function i(s,r,a,d,c){let f=Fe[d],l=!["createWorkItem","importSource","stageDraft","startRun","cancelRun","acknowledgeWorkflowNotification","proposeClaim","proposeLink"].includes(d);o.registerTool(s,{description:r,inputSchema:a,annotations:{readOnlyHint:l,destructiveHint:d==="cancelRun"||d==="importSource",openWorldHint:!1}},async u=>{let p=hf();try{let m=a.parse(u),g=c?.params?.(m)??{},h=f.path.slice(11).replace(/:(\w+)/g,(M,$)=>encodeURIComponent(_.parse(g[$]))),y=c?.query?.(m)?.toString(),b=f.method==="post"?c?.body?c.body(m):m:void 0;if(b!==void 0&&Buffer.byteLength(JSON.stringify(b))>1024*1024)throw new Error("MCP input exceeds its byte limit");let w=f.output.parse(await n(f.method==="get"?"GET":"POST",y?`${h}?${y}`:h,b)),I=Gi(w,64*1024);return{_meta:{correlationId:p},content:[{type:"text",text:I}]}}catch(m){let g=m instanceof oi?{code:m.detail.code,correlationId:m.detail.correlationId}:{code:"project_request_rejected",correlationId:p};return{isError:!0,content:[{type:"text",text:JSON.stringify({error:g})}]}}})}return i("project_status","Read the bound project and active configuration.",Cd,"status"),i("project_diagnostics","Read blocked work, review queues and worker health.",Cd,"diagnostics"),i("source_import","Import or refresh a project source snapshot from supplied text.",Fe.importSource.body,"importSource"),i("source_inspect","Read an exact visible source snapshot.",Fe.inspectSource.body,"inspectSource"),i("source_changes","List source changes and review status.",ns.extend({filter:Jt.enum(["all","reviewable","open","resolved"]).optional()}),"listSourceChanges",{query:({offset:s,filter:r})=>new URLSearchParams({offset:String(s??0),filter:r??"all"})}),i("space_entities","Find visible project entities by name.",sn,"searchKnowledge",{query:({query:s,kind:r,limit:a})=>new URLSearchParams({query:s,limit:String(a),...r&&{kind:r}})}),i("space_search","Retrieve ranked knowledge and exact citations for the bound project.",Fe.retrieveKnowledge.body.extend({matchMode:Jt.enum(["all","any","auto"]).default("auto")}),"retrieveKnowledge"),i("space_neighbors","Traverse typed relationships visible in the bound project.",Fe.traverseKnowledge.body,"traverseKnowledge"),i("space_get","Read an exact visible knowledge revision (entity, claim, source, or evidence) in the bound project.",Fe.lookupKnowledge.body,"lookupKnowledge"),i("space_propose_claim","Propose an inferred claim grounded in verified project provenance for human review. Agents cannot write confirmed claims.",Fe.proposeClaim.body,"proposeClaim"),i("space_propose_link","Propose an inferred relationship between two visible entities grounded in verified project provenance for human review.",Fe.proposeLink.body,"proposeLink"),i("work_item_create","Create a Work Item with exact source references.",Fe.createWorkItem.body,"createWorkItem"),i("proposal_stage","Stage an Agent Ticket for human review.",Fe.stageDraft.body,"stageDraft"),i("workflow_start","Start the configured workflow for an exact Work Item revision.",Fe.startRun.body,"startRun"),i("workflow_reviews","List visible Work Items and runs awaiting review.",ns,"reviewInbox",{query:({offset:s})=>new URLSearchParams({offset:String(s??0)})}),i("workflow_status","Read project workflow state and timeline.",kf,"inspectRun",{params:({runId:s})=>({runId:s}),query:({after:s})=>new URLSearchParams({after:String(s??0)})}),i("space_brief","Read a project's run context and revision pins.",si,"inspectRunContext",{params:({runId:s})=>({runId:s})}),i("context_replay","Inspect a historical Context Bundle and stale sources.",Ef,"replayRunContext",{params:({runId:s})=>({runId:s}),body:({reference:s})=>s}),i("workflow_review","Read proposal, verification and delivery review state.",si,"inspectRunReview",{params:({runId:s})=>({runId:s})}),i("workflow_notifications","List project workflow notifications.",ns,"workflowNotifications",{query:({offset:s})=>new URLSearchParams({offset:String(s??0)})}),i("artifact_get","Inspect the metadata of an exact visible artifact.",Fe.inspectArtifact.body,"inspectArtifact"),i("evidence_get","Read evidence bound to a project workflow run.",si.extend({evidenceId:_}),"inspectRunEvidence",{params:({runId:s,evidenceId:r})=>({runId:s,evidenceId:r})}),i("workflow_cancel","Cancel a run at its exact current checkpoint when authorized.",Fe.cancelRun.body,"cancelRun",{params:({runId:s})=>({runId:s})}),i("notification_acknowledge","Acknowledge a notification for the credential's actor.",Fe.acknowledgeWorkflowNotification.body,"acknowledgeWorkflowNotification"),i("evidence_verify","Check evidence against a supplied exact binding.",Fe.verifyEvidence.body,"verifyEvidence"),o}import{McpServer as vf}from"@modelcontextprotocol/sdk/server/mcp.js";import{z as he}from"zod";var lt=he.int().positive(),ve=he.string().max(5e5),Le=ve.refine(e=>e.trim().length>0,"Text is required"),ai=he.string().regex(/^[a-z0-9-]+$/),is=he.enum(Bt),Fd=he.enum(Tt),rs=he.enum(ii),Md=he.enum(["requirement","design","technical","operations"]),yf=he.array(he.strictObject({type:he.enum(["image","link"]),url:he.string().regex(/^https?:\/\//i),label:ve.optional(),description:ve.optional()})),Ud={title:Le.optional(),kind:Fd.nullable().optional(),parent_id:lt.nullable().optional(),raw_requirement:ve.optional(),specification:ve.optional(),execution_plan:ve.optional(),source_type:ve.optional(),source_id:ve.optional(),source_url:ve.optional(),source_snapshot:ve.optional(),source_evidence:yf.optional(),branch:ve.optional(),base_commit:ve.optional()},Tf=new Set(["query","raw_requirement","specification","execution_plan","source_snapshot","description","note","comment","questions","answer","revision_reason"]);function ci(e){let{id:t,...n}=e;for(let o of Object.keys(n))Tf.has(o)&&typeof n[o]=="string"&&n[o].startsWith("@")&&(n[o]=new Vn(n[o]));return n.source_evidence!==void 0&&(n.source_evidence=JSON.stringify(n.source_evidence)),{...n,actor:"agent"}}function Wd(e){let t=new vf({name:"sdd-workspace",version:"0.1.0"}),n=r=>({type:"text",text:JSON.stringify(Ne(r))});function o(r,a,d,c,f=!1){let l=he.strictObject(d);t.registerTool(r,{description:a,inputSchema:l,annotations:{readOnlyHint:f,destructiveHint:!f,openWorldHint:!1}},u=>{try{let p=l.parse(u);if(Buffer.byteLength(JSON.stringify(p))>1024*1024)throw new qt("MCP input exceeds its byte limit");return{content:[n(c(p))]}}catch(p){return p instanceof qt||p instanceof he.ZodError?{isError:!0,content:[n({error:p.message})]}:(console.error(`[sdd-workspace] ${r} failed`,p instanceof Error?p.name:"unknown error"),{isError:!0,content:[n({error:"Workspace operation failed; inspect the MCP process logs."})]})}})}function i(r){let a=Bi(e,r);if(a.workflow){let d=a.workflow.stage?.workflow||a.workflow.name;a.workflow.read=d?`workspace_workflow_get({ name: ${JSON.stringify(d)} })`:"workspace_workflow_list({})"}return{...a,workspace_drift:Bo(e,a)}}function s(r,a,d,c){o(r,a,{id:lt,...d},f=>c(f.id,ci(f)))}return o("ticket_list","List workspace tickets (summary metadata, versions, and feedback counts), optionally filtered by type or status.",{type:rs.optional(),status:is.optional(),offset:he.int().nonnegative().default(0),limit:he.int().min(1).max(100).default(50)},r=>ti(e).filter(a=>(!r.type||a.type===r.type)&&(!r.status||a.status===r.status)).slice(r.offset,r.offset+r.limit).map(({raw_requirement:a,specification:d,execution_plan:c,source_snapshot:f,user_comments:l,open_questions:u,...p})=>p),!0),o("ticket_brief","Primary entry point before planning or executing a task: returns a budgeted 5-layer brief with gates/pending feedback, current task & version diffs, ancestor/sibling context, linked confirmed Engine KG knowledge, and an omission manifest.",{id:lt,max_bytes:he.int().min(4096).max(65536).optional(),include_siblings:he.boolean().optional(),include_kg:he.boolean().optional()},r=>Go(e,r.id,r),!0),o("ticket_branch_history","Read chronological lifetime history across a ticket's connected ancestor/descendant branch.",{id:lt,depth:he.int().min(1).max(6).optional(),filter:he.enum(["all","decisions","versions","feedback","delivery"]).optional(),limit:he.int().min(1).max(200).optional(),include_snapshots:he.boolean().optional()},r=>Yo(e,r.id,r),!0),o("ticket_get","Read a ticket, its plan, plan_history with decision reasons, pending_feedback, related tickets, and workflow guidance. Defaults to compact revisions and recent events; pass include_full_revisions=true for full historical blobs.",{id:lt,include_full_revisions:he.boolean().default(!1),events_limit:he.int().min(1).max(200).default(30)},r=>{let a=i(r.id),d=a.events.length,c=d>r.events_limit,f=new Set,l=r.include_full_revisions?a.revisions:[...a.revisions].reverse().map(u=>{let p=!f.has(u.kind);if(f.add(u.kind),p)return u;let{content:m,...g}=u;return{...g,content_omitted:!0,content_bytes:Buffer.byteLength(String(m||""),"utf8")}}).reverse();return{...a,revisions:l,events:c?a.events.slice(-r.events_limit):a.events,total_events:d,events_truncated:c}},!0),s("ticket_link_knowledge","Explicitly link a workspace ticket to an Engine Knowledge Graph entity (work_item, decision, invariant, requirement, module, etc.).",{project_id:Le,entity_id:Le,link_type:he.enum(["work_item","constrained_by","implements","relates_to"]).default("relates_to")},(r,a)=>Vo(e,r,{...a,link_status:"explicit"})),s("ticket_unlink_knowledge","Remove an explicit link between a workspace ticket and an Engine Knowledge Graph entity.",{project_id:Le,entity_id:Le,link_type:he.enum(["work_item","constrained_by","implements","relates_to"]).optional()},(r,a)=>Qo(e,r,a)),o("ticket_search","Search tickets and suggest a parent and task kind.",{query:Le,type:rs.optional(),kind:Fd.optional(),status:is.optional(),parent_for:he.enum(["task","feature"]).optional(),limit:he.int().min(1).max(50).optional()},r=>Co(e,ci(r)),!0),o("ticket_activity","Read the workspace activity feed.",{limit:he.int().min(1).max(200).optional(),before:lt.optional()},r=>Xo(e,r),!0),o("ticket_create","Create a group, feature or task. Text fields contain literal text, not paths.",{...Ud,title:Le,type:rs},r=>$o(e,ci(r))),s("ticket_update","Update ticket metadata, specification or execution plan. Spec/plan edits create a new numbered version, auto-link pending feedback, invalidate approval, and require revision_reason for v2+ when no pending feedback exists.",{...Ud,revision_reason:ve.optional(),reason_event_ids:he.array(lt).optional()},(r,a)=>Mo(e,r,a)),s("ticket_move","Change ticket status; starting and completing tasks respects workflow approval and review gates.",{status:is,description:Le,workflow:ai.optional()},(r,a)=>Rd(e,r,a.status,a)),s("ticket_comment","Append an agent comment to the ticket.",{comment:Le},(r,a)=>Uo(e,r,a)),s("ticket_progress_log","Record execution progress and optionally update one plan step.",{description:Le,step:he.union([lt,Le]).optional(),step_status:he.enum(["pending","in_progress","completed","blocked"]).optional(),percent:he.int().min(0).max(100).optional()},(r,a)=>{if(a.step_status&&(!a.step||a.percent!==void 0))throw new qt("Set step and step_status together; omit percent on step updates");return ae(e,()=>Fo(e,r,a))}),o("ticket_questions","Validate or record blocking questions for one audience. Recording moves the ticket to hold.",{id:lt,category:Md,questions:Le,description:ve.optional(),dry_run:he.boolean().optional()},r=>Ji(e,r.id,ci(r))),s("ticket_answer_question","Record a supplied stakeholder answer, with its actual attribution.",{category:Md,question:he.union([lt,Le]),answer:Le,respondent:Le,description:ve.optional()},(r,{respondent:a,...d})=>Ji(e,r,d,a)),s("ticket_request_review","Request human local review. This tool cannot confirm or skip review.",{description:Le},(r,a)=>Ho(e,r,{...a,status:"requested"})),s("ticket_add_commit","Record a commit after the required human local review.",{commit_hash:Le,parent_hash:ve.optional(),url:ve.optional(),branch:ve.optional(),message:ve.optional(),author:ve.optional()},(r,a)=>Po(e,r,a)),s("ticket_pr","Record pull request details after the required human local review.",{pr_url:ve.optional(),pr_number:lt.optional(),pr_status:ve.optional(),description:Le},(r,a)=>qo(e,r,a)),s("ticket_pipeline","Record pipeline status or URL.",{pipeline_status:ve.optional(),pipeline_url:ve.optional(),description:Le},(r,a)=>zo(e,r,a)),s("ticket_action_log","Record a provider or integration action and its outcome.",{action_type:Le,status:Le,url:ve.optional(),description:Le},(r,a)=>Ko(e,r,a)),o("ticket_reload","Reload workflow and skill changes made by the user.",{id:lt,description:ve.optional()},r=>Jo(e,r.id,ci(r))),o("workspace_workflow_list","List the configured workspace workflows.",{},()=>jt(),!0),o("workspace_workflow_get","Read the full workflow, including stages, links and gates.",{name:ai.optional()},r=>Dt(r.name),!0),o("workspace_skill_list","List installed skills or resolve a project capability.",{capability:ai.optional(),source_type:ve.optional(),project:ve.optional(),provider:ai.optional()},r=>So(r),!0),o("workspace_skill_get","Read an installed skill and its reference documents.",{name:ai},r=>No(r.name),!0),t}async function bf(){let{values:e}=Rf({options:{db:{type:"string"},project:{type:"string"},run:{type:"string"},lease:{type:"string"},"http-port":{type:"string"},"credential-file":{type:"string"},workspace:{type:"boolean"},server:{type:"string"},help:{type:"boolean"}}});if(e.help){console.log(`SDD MCP
  --workspace     Local workspace ticket tools (stdio; uses SDD_WORKSPACE/SDD_DB)
  --credential-file FILE [--server URL]     Project tools (stdio)
  --db FILE --project ID --run ID [--lease ID] [--http-port PORT]     Run tools`);return}if(e.workspace){if(["credential-file","db","project","run","lease","http-port","server"].some(c=>e[c]!==void 0))throw new Error("Workspace MCP cannot be combined with project or run options");let d=Zo();try{let c=Wd(d);c.server.onclose=()=>d.close(),await c.connect(new os)}catch(c){throw d.close(),c}return}if(e["credential-file"]){if(e.db||e.project||e.run||e.lease||e["http-port"])throw new Error("Project and run MCP options are mutually exclusive");let a=jd(e["credential-file"]);await $d(e.server??"http://127.0.0.1:8765",a).connect(new os);return}if(e.server)throw new Error("The server option requires a project credential file");let t=_.parse(e.project),n=_.parse(e.run),o=_.optional().parse(e.lease),i=e["http-port"]===void 0?void 0:Hd.string().regex(/^\d{1,5}$/).transform(Number).pipe(Hd.int().min(0).max(65535)).parse(e["http-port"]),s=process.env.SDD_MCP_TOKEN;if(!s)throw new Error("missing credential");let r=Zo(e.db);try{let a=xt(r),d=a.authenticate(s,t,"project.read");if(!d)throw new Error("invalid credential");let c,f=Ld(so(r),a,{graph:vt(r),retrieve:io(r),artifacts:()=>c??=Jr(r,_r(Nf(Sf(r.location()),"sdd-artifacts")))},d,{projectId:t,runId:n,leaseId:o},(u,p,m)=>xi(r,{action:`sdd.mcp.${u}`,status:p,actor:d.id,detail:{projectId:t,runId:n,correlationId:m}}));if(i!==void 0){await za(i,f,u=>a.authenticate(u,t,"project.read")?.credentialId===d.credentialId,()=>r.close());return}let l=f();l.server.onclose=()=>r.close(),await l.connect(new os)}catch(a){throw r.close(),a}}try{await bf()}catch{console.error("Unable to start SDD MCP for the selected workspace, project or run."),process.exitCode=2}
