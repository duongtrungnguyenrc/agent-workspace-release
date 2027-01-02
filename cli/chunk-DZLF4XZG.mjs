import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{i as e}from"./chunk-V2GFE3HW.mjs";import{createHash as I,randomUUID as C}from"node:crypto";var ie=e.enum(["intake","sdd","tdd","deliver","completed"]),ve=e.enum(["intake_summary","spec_artifact","tdd_report","delivery_report"]),L=e.strictObject({id:e.string().uuid(),workspace_config_revision:e.string().regex(/^[0-9a-f]{64}$/),phase:ie,gate_state:e.string().nullable(),revision:e.number().int().positive(),ticket_id:e.number().int().positive().nullable(),workflow_version:e.number().int().positive(),current_artifact_id:e.string().uuid().nullable(),created_at:e.string(),updated_at:e.string()});function Se(t,r){let i=C();return t.prepare(`INSERT INTO workflow_runs (id, workspace_config_revision, phase, gate_state, revision, workflow_version, created_at, updated_at)
     VALUES (?, ?, 'intake', NULL, 1, 1, datetime('now'), datetime('now'))`).run(i,r),H(t,i)}function H(t,r){let i=t.prepare("SELECT * FROM workflow_runs WHERE id = ?").get(r);return i?L.parse(i):null}function Oe(t,r){let i=t.prepare(`SELECT * FROM workflow_runs WHERE ticket_id = ? AND phase != 'completed'
    ORDER BY updated_at DESC, rowid DESC LIMIT 1`).get(r);return i?L.parse(i):null}function ye(t,r){return t.prepare(`
    SELECT run.id, run.phase FROM workflow_runs run
    JOIN workflow_run_artifacts spec ON spec.id = (
      SELECT id FROM workflow_run_artifacts WHERE run_id = run.id AND kind = 'spec_artifact' ORDER BY rowid DESC LIMIT 1
    )
    WHERE run.phase IN ('tdd','deliver') AND json_type(spec.payload_json, '$.feature') = 'object'
      AND EXISTS (SELECT 1 FROM json_each(spec.payload_json, '$.plan_steps')
        WHERE json_extract(value, '$.ticket_id') = ?)
    LIMIT 1
  `).get(r)}function he(t,r){if(!r.gate_state)return;let i=t.prepare(`SELECT id, gate_name AS name, state, target_ref FROM workflow_run_gates
    WHERE run_id = ? AND phase = ? ORDER BY id DESC LIMIT 1`).get(r.id,r.phase);if(!i)return;let{id:n,...s}=i;return r.phase==="deliver"?{id:n,...s}:s}function A(t){return I("sha256").update(JSON.stringify([t.harness,t.id])).digest("hex")}function be(t,r,i){t.prepare(`INSERT INTO workflow_run_sessions (session_key, run_id) VALUES (?, ?)
    ON CONFLICT(session_key) DO UPDATE SET run_id = excluded.run_id`).run(A(r),i)}function Le(t,r){let i=t.prepare("SELECT run_id FROM workflow_run_sessions WHERE session_key = ?").get(A(r));return i?H(t,String(i.run_id)):null}function Ie(t,r){t.prepare("DELETE FROM workflow_run_sessions WHERE session_key = ?").run(A(r))}function Ce(t,r){t.prepare(`UPDATE workflow_run_gates SET state = 'superseded'
    WHERE gate_name = 'sdd_review' AND state IN ('waiting', 'approved', 'rejected')
    AND run_id IN (SELECT id FROM workflow_runs WHERE ticket_id = ? AND phase = 'sdd')`).run(r),t.prepare("UPDATE workflow_runs SET gate_state = NULL WHERE ticket_id = ? AND phase = 'sdd'").run(r)}function Ae(t,r){let i=t.prepare("SELECT * FROM workflow_run_artifacts WHERE id = ? AND run_id = ?").get(r.current_artifact_id,r.id);if(!i)return null;let n=String(i.payload_json);if(I("sha256").update(n).digest("hex")!==i.content_hash)throw new Error("Workflow artifact integrity check failed");return{id:i.id,kind:i.kind,schema_version:i.schema_version,content_hash:i.content_hash,source_refs:JSON.parse(String(i.source_refs_json)),payload:JSON.parse(n)}}function De(t,r){let i=t.prepare(`SELECT a.payload_json FROM workflow_runs r
    JOIN workflow_run_artifacts a ON a.run_id = r.id AND a.kind = 'spec_artifact'
    WHERE r.ticket_id = ? AND r.phase IN ('tdd', 'deliver')
    ORDER BY r.updated_at DESC, a.rowid DESC LIMIT 1`).get(r);if(!i)return null;let{worktree:n,knowledge_revision_id:s,plan_steps:d,subprojects:l,feature:k}=JSON.parse(String(i.payload_json)),f=d?.flatMap(m=>m.write_scope??[])??[];return n&&{...n,knowledge_revision_id:s,write_scope:f,...l&&{scoped_review:!0},...k&&{feature:k}}}function xe(t,r,i,n,s,d=[]){let l=C(),k=JSON.stringify(s),f=I("sha256").update(k).digest("hex");return t.prepare(`INSERT INTO workflow_run_artifacts
      (id, run_id, phase, schema_version, kind, content_hash, payload_json, source_refs_json, created_at)
     VALUES (?, ?, ?, 1, ?, ?, ?, ?, datetime('now'))`).run(l,r,i,n,f,k,JSON.stringify(d)),t.prepare("UPDATE workflow_runs SET current_artifact_id = ?, updated_at = datetime('now') WHERE id = ?").run(l,r),l}function Me(t,r,i){t.prepare(`INSERT INTO workflow_run_traces
      (trace_id, run_id, phase_id, step_id, agent_id, parent_agent_id, hook_event, tool_name, ticket_id, gate_name, outcome, reason, token_usage_json, payload_json, duration_ms, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`).run(String(i.trace_id??C()),r,String(i.phase_id??"unknown"),i.step_id==null?null:String(i.step_id),String(i.agent_id??"runtime"),i.parent_agent_id==null?null:String(i.parent_agent_id),String(i.hook_event??"unknown"),i.tool_name==null?null:String(i.tool_name),i.ticket_id==null?null:Number(i.ticket_id),i.gate_name==null?null:String(i.gate_name),String(i.outcome??"ok"),i.reason==null?null:String(i.reason),i.token_usage?JSON.stringify(i.token_usage):null,i.payload?JSON.stringify(i.payload):null,Number(i.duration_ms??0))}function We(t,r,i){let n=t.prepare(`SELECT id FROM workflow_run_artifacts WHERE run_id = ? AND kind = 'spec_artifact'
    ORDER BY rowid DESC LIMIT 1`).get(r.id);if(r.phase!=="deliver"||!n)throw new Error("Missing approved specification for rework");let s=r.revision+1,d=`review-rejected:${i}`,l={run_id:r.id,command_id:d,from_phase:"deliver",to_phase:"tdd",revision:s};if(t.prepare(`UPDATE workflow_runs SET phase = 'tdd', revision = ?, gate_state = NULL, current_artifact_id = ?,
    updated_at = datetime('now') WHERE id = ? AND revision = ? AND phase = 'deliver'`).run(s,n.id,r.id,r.revision).changes!==1)throw new Error("Workflow run changed concurrently");return t.prepare(`INSERT INTO workflow_run_transitions
    (run_id, command_id, from_phase, to_phase, from_revision, to_revision, event_type, artifact_id, actor, receipt_json, created_at)
    VALUES (?, ?, 'deliver', 'tdd', ?, ?, 'review_rejected', ?, 'user', ?, datetime('now'))`).run(r.id,d,r.revision,s,n.id,JSON.stringify(l)),l}function je(t,r){if(r.phase!=="sdd")return;let i=t.prepare(`SELECT receipt_json FROM workflow_run_transitions
      WHERE run_id = ? AND to_revision = ? AND event_type = 'sdd_reopened'`).get(r.id,r.revision);return i?JSON.parse(String(i.receipt_json)):void 0}function Ue(t,r,i,n){let s={run_id:r.id,command_id:i,from_phase:"tdd",to_phase:"sdd",revision:r.revision+1,reason:n};if(t.prepare(`UPDATE workflow_runs SET phase = 'sdd', revision = ?, gate_state = NULL, updated_at = datetime('now')
    WHERE id = ? AND revision = ? AND phase = 'tdd'`).run(s.revision,r.id,r.revision).changes!==1)throw new Error("Workflow run changed concurrently");return t.prepare(`INSERT INTO workflow_run_transitions
    (run_id, command_id, from_phase, to_phase, from_revision, to_revision, event_type, artifact_id, actor, receipt_json, created_at)
    VALUES (?, ?, 'tdd', 'sdd', ?, ?, 'sdd_reopened', ?, 'runtime', ?, datetime('now'))`).run(r.id,i,r.revision,s.revision,r.current_artifact_id,JSON.stringify(s)),s}import{createHash as re}from"node:crypto";function D(t){return Array.isArray(t)?`[${t.map(D).join(",")}]`:t!==null&&typeof t=="object"?`{${Object.keys(t).filter(r=>t[r]!==void 0).sort().map(r=>`${JSON.stringify(r)}:${D(t[r])}`).join(",")}}`:JSON.stringify(t)}function J(t){return re("sha256").update(D(t)).digest("hex")}var R=e.string().trim().min(1).max(128),ne=e.strictObject({subject:R,attribute:R,unit:R,condition:R.optional(),min:e.number().optional(),max:e.number().optional(),value:e.union([R,e.number(),e.boolean()])}).refine(t=>(t.min??-1/0)<=(t.max??1/0));function X(t){let r=new Map,i=[];for(let n of t)if(n.body.includes("SDD constraint"))for(let s of n.body.split(`
`)){let d=/^\s*(?:-\s*)?SDD constraint\b(.*)$/.exec(s);if(d)try{let l=ne.parse(JSON.parse(d[1])),k=JSON.stringify([l.subject,l.attribute,l.unit,l.condition??""]),f=r.get(k)??[];for(let m of f)if(m.rule.value!==l.value&&(m.rule.min??-1/0)<=(l.max??1/0)&&(l.min??-1/0)<=(m.rule.max??1/0)&&i.push([m.id,n.revision_id]),i.length>=5)return i;f.push({rule:l,id:n.revision_id}),r.set(k,f)}catch{if(i.push([n.revision_id]),i.length>=5)return i}}return i}function V(t,r){let i=t.prepare(`
    WITH RECURSIVE parents(id,parent_id,type) AS (
      SELECT id,parent_id,type FROM tickets WHERE id=?
      UNION SELECT t.id,t.parent_id,t.type FROM tickets t JOIN parents p ON t.id=p.parent_id
    ) SELECT * FROM parents`).all(r),n=i.find(o=>o.type==="feature")?.id,s=new Set(t.prepare(`
    WITH RECURSIVE branch(id) AS (SELECT id FROM tickets WHERE id=?
    UNION SELECT t.id FROM tickets t JOIN branch b ON t.parent_id=b.id)
    SELECT id FROM branch`).all(n??r).map(o=>Number(o.id)));for(let o of i)s.add(Number(o.id));let d=new Map,l=t.prepare(`
    WITH refs AS (SELECT id FROM ticket_knowledge_revisions WHERE ticket_id IN (SELECT value FROM json_each(?))),
    related AS (SELECT id FROM ticket_revision_links WHERE from_revision_id IN refs
      UNION SELECT id FROM ticket_revision_links WHERE to_revision_id IN refs)
    SELECT l.id,l.link_type,a.ticket_id a,b.ticket_id b,a.id source,b.id target FROM related r
    JOIN ticket_revision_links l ON r.id=l.id
    JOIN ticket_knowledge_revisions a ON l.from_revision_id=a.id
    JOIN ticket_knowledge_revisions b ON l.to_revision_id=b.id`),k=[...s],f=!i.length;for(let o=0;k.length;o++){if(o>=64||s.size>1e4){f=!0;break}let u=l.all(JSON.stringify(k));k=[];for(let E of u)if(d.set(E.id,E),E.link_type!=="relates_to")for(let g of[E.a,E.b])s.has(g)||(s.add(g),k.push(g))}let m=t.prepare(`
    SELECT t.id,t.parent_id,t.type,t.title,
    CASE WHEN t.type='task' THEN t.user_reviewed=0 ELSE 0 END approval_required,
    CASE WHEN t.type='task' THEN coalesce(t.approved_knowledge_revision_id,
      (SELECT json_extract(payload,'$.knowledge_revision_id') FROM ticket_events
        WHERE ticket_id=t.id AND type='ticket.approved' ORDER BY id DESC LIMIT 1)) END approved_revision_id,
    CASE WHEN trim(t.specification)<>'' THEN 'specification' WHEN t.raw_requirement<>'' THEN 'raw_requirement' ELSE 'title' END field,coalesce(nullif(trim(t.specification),''),t.raw_requirement,'') body,
      r.id revision_id,r.revision FROM tickets t JOIN ticket_knowledge_revisions r
      ON r.id=(SELECT id FROM ticket_knowledge_revisions WHERE ticket_id=t.id ORDER BY revision DESC LIMIT 1)
      WHERE t.id IN (SELECT value FROM json_each(?)) ORDER BY t.id`).all(JSON.stringify([...s]));m.length!==s.size&&(f=!0);let v=new Map(m.map(o=>[o.id,o.revision_id])),N=[...d.values()].sort((o,u)=>o.id-u.id),w=new Set,p=[],O=new Map,$=t.prepare("SELECT winner FROM ticket_conflict_resolutions WHERE link_id=? AND source_head=? AND target_head=?"),j=[];function z(o,u){O.has(o)&&O.get(o)!==u&&(f=!0),O.set(o,u),w.add(o)}let U=o=>[o.source,o.target].sort((u,E)=>u-E).join(","),Q=new Set(N.filter(o=>o.link_type==="contradicts").map(U)),y=new Map;for(let o of N){let u=v.get(o.a),E=v.get(o.b);if(!u||!E)continue;if(o.link_type==="supersedes"){if(o.a===o.b||(o.source===u&&o.target===E&&(y.has(E)&&y.get(E)!==u&&(f=!0),y.set(E,u)),Q.has(U(o))))continue}else if(!["contradicts","blocks"].includes(o.link_type))continue;let g=Number($.get(o.id,u,E)?.winner);g!==u&&g!==E?p.push(o):(j.push([o.id,g]),u!==E&&z(g===u?E:u,g))}for(let o of[O,y])for(let u of o.keys()){let E=new Set,g=u;for(;o.has(g);){if(E.has(g)){f=!0;break}E.add(g),g=o.get(g)}}let Z=String(t.prepare("SELECT workspace FROM ticket_graph_identity WHERE id=1").get().workspace),ee=J({id:r,workspace:Z,version:1,heads:m.map(o=>[o.id,o.revision_id]),links:N,resolved:j}),b=X(m.filter(o=>!w.has(o.revision_id)&&["decision","requirement"].includes(o.type))),F=w.has(v.get(r)),te=f?"incomplete":p.some(o=>o.link_type!=="supersedes")?"blocked":F||b.length||p.length?"needs_review":"clear";return{heads:m,links:N,retired:w,versions:v,conflicts:p,feature_ticket_id:n??null,check:{state:te,...F&&{retired_revision_id:v.get(r)},...b.length?{issues:b}:{},scope_digest:ee,open:p.length,conflict_ids:p.slice(0,5).map(o=>o.id)}}}var K=["contains","implements","supported_by","supersedes","contradicts","responds_to","refines","derived_from","verified_by","reviewed_by","changes","blocks","relates_to"],oe=["parent_id","type","title","kind","evidence_kind","raw_requirement","specification","execution_plan","source_type","source_id","source_url","source_snapshot","source_evidence"];function Pe(t){t.exec(`
    CREATE TABLE IF NOT EXISTS ticket_knowledge_revisions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      revision INTEGER NOT NULL,
      actor TEXT NOT NULL,
      document TEXT NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(ticket_id, revision)
    );
    CREATE TABLE IF NOT EXISTS ticket_revision_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      from_revision_id INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      to_revision_id INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      link_type TEXT NOT NULL CHECK (link_type IN (${K.map(i=>"'"+i+"'").join(", ")})),
      actor TEXT NOT NULL,
      created_at TEXT NOT NULL,
      CHECK (from_revision_id <> to_revision_id),
      UNIQUE(from_revision_id, to_revision_id, link_type)
    );
    CREATE INDEX IF NOT EXISTS ticket_approval_history ON ticket_events(ticket_id,id) WHERE type='ticket.approved';
    CREATE TABLE IF NOT EXISTS ticket_graph_identity (
      id INTEGER PRIMARY KEY CHECK(id=1), workspace TEXT NOT NULL
    );
    INSERT OR IGNORE INTO ticket_graph_identity(id,workspace) VALUES(1,hex(randomblob(16)));
    CREATE TABLE IF NOT EXISTS ticket_conflict_reads (
      ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      link_id INTEGER NOT NULL REFERENCES ticket_revision_links(id) ON DELETE CASCADE,
      digest TEXT NOT NULL, next_offset INTEGER NOT NULL, impact TEXT,
      PRIMARY KEY(ticket_id,link_id,digest)
    );
    CREATE TABLE IF NOT EXISTS ticket_conflict_checks (
      id INTEGER PRIMARY KEY, ticket_id INTEGER NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
      revision_id INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      action TEXT NOT NULL, scope_digest TEXT NOT NULL, candidate TEXT NOT NULL,
      evidence TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(ticket_id,revision_id,action,scope_digest,candidate,evidence)
    );
    CREATE TABLE IF NOT EXISTS ticket_conflict_resolutions (
      id INTEGER PRIMARY KEY, link_id INTEGER NOT NULL REFERENCES ticket_revision_links(id) ON DELETE CASCADE,
      source_head INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      target_head INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      winner INTEGER NOT NULL REFERENCES ticket_knowledge_revisions(id) ON DELETE CASCADE,
      reason TEXT NOT NULL, scope_digest TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(link_id, source_head, target_head)
    );
    CREATE INDEX IF NOT EXISTS ticket_revision_links_target ON ticket_revision_links(to_revision_id);
  `);let r=t.prepare(`
    SELECT id, updated_at FROM tickets WHERE NOT EXISTS (
      SELECT 1 FROM ticket_knowledge_revisions WHERE ticket_id = tickets.id
    )
  `).all();for(let i of r)se(t,i.id,"unknown",i.updated_at)}function se(t,r,i,n){let s=t.prepare(`SELECT ${oe.join(", ")} FROM tickets WHERE id = ?`).get(r);if(!s)throw new Error(`ticket not found: ${r}`);let d=null;try{d=JSON.parse(String(s.source_evidence||"[]"))}catch{d=s.source_evidence}let l=JSON.stringify({...s,source_evidence:d});t.prepare(`
    INSERT INTO ticket_knowledge_revisions(ticket_id, revision, actor, document, created_at)
    SELECT ?, COALESCE(MAX(revision), 0) + 1, ?, ?, ?
    FROM ticket_knowledge_revisions WHERE ticket_id = ?
  `).run(r,i,l,n,r)}function ae(t){return{revision_id:t.id,ticket_id:t.ticket_id,revision:t.revision}}function Y(t,r){return t.prepare("SELECT * FROM ticket_knowledge_revisions WHERE ticket_id = ? ORDER BY revision DESC").all(r).map((n,s)=>({...ae(n),actor:n.actor,created_at:n.created_at,current:s===0,snapshot:JSON.parse(n.document)}))}function x(t,r){return t.prepare(`
    SELECT l.*, a.ticket_id AS from_ticket, a.revision AS from_revision,
      b.ticket_id AS to_ticket, b.revision AS to_revision,
      EXISTS(SELECT 1 FROM ticket_knowledge_revisions WHERE ticket_id = a.ticket_id AND revision > a.revision) AS from_stale,
      EXISTS(SELECT 1 FROM ticket_knowledge_revisions WHERE ticket_id = b.ticket_id AND revision > b.revision) AS to_stale
    FROM ticket_revision_links l
    JOIN ticket_knowledge_revisions a ON a.id = l.from_revision_id
    JOIN ticket_knowledge_revisions b ON b.id = l.to_revision_id
    WHERE a.ticket_id = ? OR b.ticket_id = ?
    ORDER BY l.id
  `).all(r,r).map(n=>({id:n.id,link_type:n.link_type,from:{revision_id:n.from_revision_id,ticket_id:n.from_ticket,revision:n.from_revision,stale:!!n.from_stale},to:{revision_id:n.to_revision_id,ticket_id:n.to_ticket,revision:n.to_revision,stale:!!n.to_stale},actor:n.actor,created_at:n.created_at}))}function Be(t,r){let{ticketId:i,fromId:n,toId:s,type:d,actor:l,stamp:k}=r;if(!K.some(N=>N===d))throw new Error(`invalid revision link type: ${d}`);let f=t.prepare("SELECT id, ticket_id, revision FROM ticket_knowledge_revisions WHERE id = ?"),m=f.get(n),v=f.get(s);if(!m||m.ticket_id!==i||!v||n===s)throw new Error("revision link requires two distinct existing revisions and a source revision owned by the ticket");if(d==="supersedes"&&m.ticket_id===v.ticket_id&&m.revision<=v.revision)throw new Error("a superseding revision must be newer than the revision it replaces");return t.prepare(`
    INSERT INTO ticket_revision_links (from_revision_id, to_revision_id, link_type, actor, created_at)
    VALUES (?, ?, ?, ?, ?) ON CONFLICT(from_revision_id, to_revision_id, link_type) DO NOTHING
  `).run(n,s,d,l,k),x(t,i).find(N=>N.from.revision_id===n&&N.to.revision_id===s&&N.link_type===d)}function Qe(t,r){let i=t.prepare(`
    WITH RECURSIVE ancestors(id, parent_id, type) AS (
      SELECT id, parent_id, type FROM tickets WHERE id = ?
      UNION
      SELECT t.id, t.parent_id, t.type FROM tickets t JOIN ancestors a ON a.parent_id = t.id
    ) SELECT id FROM ancestors WHERE type = 'feature' LIMIT 1
  `).get(r.id),n=i?.id??r.id,s=t.prepare(`
    WITH RECURSIVE descendants(id) AS (
      SELECT id FROM tickets WHERE id = ?
      UNION
      SELECT t.id FROM tickets t JOIN descendants d ON t.parent_id = d.id
    ) SELECT id FROM descendants ORDER BY id
  `).all(n).map(p=>p.id),d=[...new Map(s.flatMap(p=>x(t,p)).map(p=>[p.id,p])).values()],l=new Set(d.flatMap(p=>[p.from.ticket_id,p.to.ticket_id])),f=[...new Set([...s,...l])].flatMap(p=>Y(t,p)),m=new Set(d.flatMap(p=>[p.from.revision_id,p.to.revision_id])),v=new Set(V(t,r.id).conflicts.map(p=>p.id)),N=d.filter(p=>v.has(p.id)),w=s.flatMap(p=>t.prepare(`
    SELECT id, ticket_id, type, actor, payload, created_at FROM ticket_events WHERE ticket_id = ?
      AND type IN ('ticket.user_commented', 'ticket.question_answered', 'ticket.plan_changes_requested',
        'ticket.local_review_requested', 'ticket.local_review_changes_requested', 'ticket.local_review_confirmed',
        'ticket.commit_added', 'ticket.approved', 'ticket.verification_recorded')
    ORDER BY id
  `).all(p));return{feature_ticket_id:i?.id??null,ticket_ids:s,revisions:f.filter(p=>p.current||m.has(p.revision_id)),links:d,contradictions:N,unresolved_contradiction_count:N.length,feedback:w}}var c=e.string().regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/),G=e.int().positive(),P=e.string().regex(/^[a-f0-9]{64}$/),T=e.iso.datetime({offset:!0}),_=e.string().trim().min(1),a=e.strictObject({id:c,revision:G,contentHash:P}),tt=e.strictObject({limit:e.int().min(1).max(100).default(25),cursor:_.optional()}),it=e.strictObject({code:e.enum(["invalid_input","unauthenticated","forbidden","not_found","conflict","internal"]),message:_,details:e.array(e.strictObject({path:e.array(e.union([e.string(),e.int()])),message:_})).optional(),correlationId:c}),rt=e.strictObject({schemaVersion:e.literal(0),id:c,type:c,occurredAt:T,correlationId:c,subject:a,payload:e.record(e.string(),e.json())}),nt=e.strictObject({schemaVersion:e.literal(0),ref:a,origin:e.enum(["issue_tracker","repository","mcp","api","skill","document","user"]),locator:_,provider:c.optional(),externalKey:_.optional(),title:_.optional(),upstreamRevision:_.optional(),fetchedAt:T,permissionScope:e.array(c)}),h=e.strictObject({snapshot:a,locator:_}),W=e.enum(["current","stale","restricted","unknown"]),ce=e.enum(["active","superseded","archived"]),de=e.enum(["intent","implementation","verification"]),B=e.enum(["confirmed","derived","inferred","unverified","rejected"]),ot=e.strictObject({schemaVersion:e.literal(0),ref:a,kind:c,name:_}),q={schemaVersion:e.literal(0),ref:a,subject:a,truthDomain:de,epistemicStatus:B,lifecycle:ce,freshness:W,scope:e.array(c),validFrom:T.optional(),validUntil:T.optional(),provenance:e.array(h).min(1),supersedes:a.optional()},M=e.union([e.boolean(),e.number(),e.string().min(1).max(2e3)]),pe=e.strictObject({...q,statement:_,comparison:e.strictObject({key:c.max(160),basis:c.max(160),value:M}).optional(),resolutionRationale:_.max(4e3).optional()}),st=e.strictObject({...q,predicate:c,object:a,origin:e.enum(["explicit","source_derived","rule_derived","ai_inferred"])}),at=pe.omit({epistemicStatus:!0,lifecycle:!0,freshness:!0,resolutionRationale:!0}).strict(),ct=e.strictObject({schemaVersion:e.literal(0),ref:a,claim:a,relation:e.enum(["supports","refutes","contextual"]),provenance:h,observedAt:T,freshness:W}),dt=e.strictObject({title:_,description:_,sources:e.array(a).default([])}),pt=e.strictObject({schemaVersion:e.literal(0),kind:e.literal("source_ticket"),provider:c,externalKey:_,url:e.url(),snapshot:a}),_t=e.strictObject({schemaVersion:e.literal(0),kind:e.literal("agent_ticket"),ref:a,workItem:a,solution:_,citations:e.array(h),repositoryObservations:e.array(a),graphReferences:e.array(a),assumptions:e.array(_),conflicts:e.array(_),risks:e.array(_),acceptanceCriteria:e.array(_).min(1),verificationPlan:e.array(_).min(1),executionPlan:e.array(_).min(1)}),lt=e.strictObject({schemaVersion:e.literal(0),kind:e.literal("executable_ticket"),ref:a,approvedAgentTicket:a,approverId:c,approvedAt:T,policy:a,configuration:a}),_e=e.strictObject({kind:e.literal("claim_refuted_by_evidence"),severity:e.literal("blocking"),status:e.literal("detected"),claim:a,evidence:a}),le=e.strictObject({kind:e.literal("incompatible_claim_values"),severity:e.literal("blocking"),status:e.literal("detected"),classification:e.enum(["intent_intent","intent_implementation","implementation_implementation"]),claim:a,conflictingClaim:a,key:c,basis:c,value:M,conflictingValue:M}),ue=e.discriminatedUnion("kind",[_e,le]),S=e.strictObject({ref:a,citations:e.array(h).min(1),relationshipPath:e.array(a),selectionReason:e.enum(["constraint","dependency","relationship","decision","claim","historical"]).optional(),summary:e.strictObject({kind:e.string().min(1).max(64),name:_.optional(),statement:_.optional(),epistemicStatus:B.optional(),freshness:W.optional()}).optional()}),Ee=e.strictObject({invariant:a,statement:_,severity:e.enum(["required","advisory"]),owner:c.optional(),rationale:_.optional(),verificationMethod:c.optional(),waiverMaxHours:e.int().positive().optional(),knowledge:a.optional(),applicability:e.enum(["applicable","undetermined","not_applicable"]),reason:_,state:e.enum(["unknown","not_applicable"])}),ut=e.strictObject({schemaVersion:e.literal(0),ref:a,workItem:a,configuration:a.optional(),mandatory:e.array(S),relevant:e.array(S),historical:e.array(S),suggestions:e.array(S).optional(),potentialConflicts:e.array(S.extend({conflict:ue.optional()})),missing:e.array(_),staleWarnings:e.array(e.strictObject({ref:a,kind:e.string().min(1).max(64),reason:_,freshness:e.literal("stale")})).max(50).optional(),invariantMatrix:e.array(Ee).max(100).optional(),reanalysisInputs:e.discriminatedUnion("state",[e.strictObject({state:e.literal("archived"),format:e.int().positive(),asOf:T,graphHash:P}),e.strictObject({state:e.literal("capture_limit")})]).optional()}),Et=e.strictObject({schemaVersion:e.literal(0),id:c,bundle:a,runId:c,startedAt:T}),fe=e.strictObject({to:c,condition:_.max(512).optional()}),me=e.discriminatedUnion("kind",[e.strictObject({kind:e.literal("automatic")}),e.strictObject({kind:e.literal("human_review"),assignee:c.optional(),deadlineMs:e.int().min(1e3).max(720*60*60*1e3).optional()}),e.strictObject({kind:e.literal("effect"),capability:c,requiresApproval:c,idempotencyKey:c,evidence:e.array(c).min(1).max(20)})]),ke=e.enum(["space_search","space_get","space_neighbors","space_brief","space_rules_for","artifact_get","evidence_get"]),ge=e.strictObject({id:c,action:c,inputs:e.record(e.string(),e.json()).optional(),outputs:e.array(c).max(50).optional(),knowledgeTools:e.array(ke).max(7).optional(),consumes:e.array(e.strictObject({step:c,output:c})).max(50).optional(),control:me.optional(),terminal:e.enum(["succeeded","failed","held"]).optional(),timeoutMs:e.int().min(1).max(36e5).optional(),retry:e.strictObject({attempts:e.int().min(1).max(10),delayMs:e.int().min(0).max(3e5)}).optional(),transitions:e.array(fe).max(20).default([])}),ft=e.strictObject({schemaVersion:e.literal(0),id:c,revision:G,start:c,steps:e.array(ge).min(1).max(128)}).superRefine((t,r)=>{let i=new Set;t.steps.forEach((n,s)=>{i.has(n.id)&&r.addIssue({code:"custom",path:["steps",s,"id"],message:"Duplicate step ID"}),i.add(n.id)}),i.has(t.start)||r.addIssue({code:"custom",path:["start"],message:"Unknown start step"}),t.steps.forEach((n,s)=>{n.transitions.forEach((d,l)=>{i.has(d.to)||r.addIssue({code:"custom",path:["steps",s,"transitions",l,"to"],message:"Unknown transition target"})})})}),mt=e.strictObject({decision:e.literal("approve"),reviewed:a});export{J as a,X as b,V as c,oe as d,Pe as e,se as f,Y as g,x as h,Be as i,Qe as j,c as k,P as l,a as m,it as n,ft as o,ie as p,ve as q,Se as r,H as s,Oe as t,ye as u,he as v,be as w,Le as x,Ie as y,Ce as z,Ae as A,De as B,xe as C,Me as D,We as E,je as F,Ue as G};
