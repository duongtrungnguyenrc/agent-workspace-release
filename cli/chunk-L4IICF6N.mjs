import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{b as k}from"./chunk-3J26V5KL.mjs";import{f as _,i as y}from"./chunk-LD2LI4V5.mjs";var T=new Set(["json","help","quiet","cascade","dry_run","clear","reset","force"]),A=`
sdd ticket <command> [options]

Commands:
  list [--json]
  smart-search <query> [--json] [--type <type>] [--kind <kind>] [--status <status>] [--parent-for <type>] [--limit <n>]
  detect-kind <text> [--json]
  get <ticket-id> [--json]
  agent-assign <ticket-id> --query <text> --path <file> --role <implementation|review> [--scope <json>] [--checkout <path>] [--command <json>] [--json]
  agent-hook <ticket-id> --event <step-start|step-resume|before-action> --assignment-token <token> [--action <name>] [--max-bytes <n>] [--categories <list>] [--json]
  agent-native-hook <ticket-id> --harness <claude-code|codex|copilot|antigravity> [--event <copilot-event>] [--max-bytes <n>]
  agent-evidence <ticket-id> [--json]
  agent-context <ticket-id> --query <text> --path <file> --role <planning|implementation|review> [--checkout <path>] [--after-event-id <id>] [--json]
  agent-context <ticket-id> --assignment-token <token> [--max-bytes <n>] [--categories <list>] [--json]
  brief <ticket-id> [--max-bytes <n>] [--json]
  branch-history <ticket-id> [--depth <n>] [--filter <all|decisions|versions|feedback|delivery>] [--limit <n>] [--json]
  search-knowledge <ticket-id> --query <text> --view current [--cursor <value>] [--json]
  conflict-context <ticket-id> --conflict-id <id> --scope-digest <digest> [--offset <n>] --json
  conflict-assess <ticket-id> --checks <json> [--specification <text>] [--execution-plan <text>]
  conflict-assess <ticket-id> --conflict-id <id> --scope-digest <digest> --impact <text>
  conflict-resolve <ticket-id> --conflict-id <id> --scope-digest <digest> --winner <revision-id> --reason <text>
  graph <ticket-id>
  verify <ticket-id> [--command '["executable","argument"]'] [--assignment-token <token>] [--json]
  link-revision <ticket-id> --from-revision-id <id> --to-revision-id <id> --link-type <implements|supported_by|supersedes|contradicts|responds_to>
  create --title <title> [--kind <kind>] [--raw-requirement <text|@file>] [--specification <text|@file>] [--execution-plan <text|@file>]
  update <ticket-id> [--title <title>] [--type <group|feature|task|requirement|decision|evidence>] [--kind <kind>] [--parent-id <id>] [--specification <text|@file>] [--execution-plan <text|@file>]
  delete <ticket-id> [--cascade] [--description <text|@file>] [--json] [--quiet]
  approve <ticket-id> [--actor <name>] [--description <text|@file>] [--quiet]
  comment <ticket-id> --comment <text|@file> [--actor <name>] [--quiet]
  request-changes <ticket-id> --comment <text|@file> [--actor <name>] [--quiet]
  questions <ticket-id> --category <requirement|design|technical|operations> --questions <text|@file> [--description <text|@file>] [--dry-run] [--quiet]
  questions <ticket-id> --category <category> --question <number|exact text> --answer <text|@file> [--actor <name>] [--description <text|@file>] [--quiet]
  questions <ticket-id> --clear [--category <category>] [--description <text|@file>] [--quiet]
  start <ticket-id> [--workflow <workflow-name>] [--description <text|@file>] [--quiet]
  progress <ticket-id> --percent <0-100> [--note <text|@file>] [--description <text|@file>] [--quiet]
  progress-log <ticket-id> --description <text|@file> [--step <name|number>] [--step-status <pending|in_progress|completed|blocked>] [--percent <0-100>] [--quiet]
  hold <ticket-id> [--description <text|@file>] [--quiet]
  local-review <ticket-id> --status <requested|changes_requested|confirmed> [--verification-event-id <id>] [--description <text|@file>] [--actor <name>] [--quiet]
  review <ticket-id> [--description <text|@file>] [--quiet]
  close <ticket-id> [--description <text|@file>] [--quiet]
  cancel <ticket-id> [--description <text|@file>] [--quiet]
  move <ticket-id> --status <open|ready_to_implement|in_progress|hold|cancelled|in_review|closed> [--description <text|@file>] [--quiet]
  add-commit <ticket-id> --commit-hash <hash> [--url <url>] [--parent-hash <hash>] [--branch <branch>] [--message <message>] [--author <author>] [--skip-local-review <reason>]
  pr <ticket-id> [--head-commit <hash>] [--pr-url <url>] [--pr-number <number>] [--pr-status <status>] [--description <text|@file>] [--skip-local-review <reason>] [--quiet]
  pipeline <ticket-id> [--pipeline-status <status>] [--pipeline-url <url>] [--description <text|@file>] [--quiet]
  action-log <ticket-id> --description <text|@file> [--action-type <type>] [--status <status>] [--url <url>] [--quiet]
  events <ticket-id> [--json]
  activity [--json] [--limit <n>] [--before <event-id>]
  skills [--json] [--capability <category> [--project <path>] [--source-type <type>] [--provider <name>]]
  marketplace list [--json]
  marketplace add --url <repository or folder link> [--name <label>] [--ref <branch>] [--path <folder>]
  marketplace remove --id <source-id>
  marketplace browse [--id <source-id>] [--json]
  marketplace install --entry <path> [--id <source-id>] [--as <skill-name>] [--force]
  marketplace update --name <skill-name>
  workflows [--json]
  workflow [<workflow-name>] [--skill <skill-name>] [--json] [--set <json|@file>]
  sdd-validate-workflow <definition.json>
  sdd-workflow-schema
  agent-hooks <install|uninstall> --harness <codex|antigravity>
  agent-intake resume <handle>
  agent-intake confirm <handle> <ticket-id>  (local user only)
  reload <ticket-id> [--json] [--quiet]
  seed [--json]
  serve [--host 127.0.0.1] [--port 8765]

Options:
  --type <group|feature|task|requirement|decision|evidence>
  --evidence-kind <document|qa|review|verification>
  --kind <feature|bugfix|refactor|chore|docs|test>  (task kind; auto-detected on create when omitted)
  --status <open|ready_to_implement|in_progress|hold|cancelled|in_review|closed>
  --parent-id <id>
  --source-type <type>
  --source-id <id>
  --source-url <url>
  --source-snapshot <text|@file>
  --source-evidence <json|@file>
  --branch <branch>
  --base-commit <hash>
  --head-commit <hash>
  --pr-url <url>
  --pr-number <number>
  --pr-status <status>
  --pipeline-status <status>
  --pipeline-url <url>
  --action-items <text|@file>
  --user-comments <text|@file>
  --open-questions <text|@file>
  --comment <text|@file>
  --revision-reason <text|@file>
  --reason-event-ids <id[,id...]>
  --questions <text|@file>
  --question <number|text>
  --answer <text|@file>
  --progress-percent <0-100>
  --query <text>
  --limit <n>
  --before <event-id>
  --cascade
  --parent-for <group|feature|task|requirement|decision|evidence>
  --workflow <name>        (start: the workflow the task follows; workflow: the one to print)
  --skill <name>           (workflow: resolve the workflow through that skill's frontmatter)

Database:
  Defaults to .sdd-space/workspace.sqlite. Override with SDD_DB.

Workspace:
  Skills are read from .agents/skills/*/SKILL.md and task workflows from .agents/workflows/**/*.md
  (built-in default when none exist). A skill names the workflow it runs in its "workflow" frontmatter.
  Override the workspace root with SDD_WORKSPACE.
`.trim();function j(e){let t={_:[]};for(let i=0;i<e.length;i+=1){let r=e[i];if(!r.startsWith("--")){t._.push(r);continue}let p=r.slice(2).replaceAll("-","_");if(T.has(p)){t[p]=!0;continue}let o=e[i+1];(o===void 0||o.startsWith("--"))&&k(`missing value for ${r}`),t[p]=o,i+=1}return t}function L(e=0){console.log(A),process.exit(e)}var b=/^(Edit|Write|MultiEdit|edit|create|write_file|edit_file|replace_file_content|multi_replace_file_content|write_to_file|apply_patch)$/,q=/^(Bash|exec_command|shell|shell_command|bash|powershell|terminal|run_command|execute_command|local_shell)$/,P=/^([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}) (confirm|decline)$/,E=new Map(Object.entries({start:"start-implementation",verify:"verify","request-review":"request-review",review:"in_review","add-commit":"deliver",pr:"deliver",pipeline:"deliver",close:"closed",approve:"human-only","conflict-resolve":"human-only","planning-context":"planning","conflict-context":"conflict","conflict-assess":"conflict"}));function N(e,t){return e==="move"?t?.status==="in_progress"?"start-implementation":["in_review","closed"].includes(t?.status)?t.status:null:e==="progress-log"?t?.step_status?"update-step":null:e==="update"&&(t?.specification!==void 0||t?.execution_plan!==void 0)?"write-plan":e==="local-review"?t?.status==="requested"?"request-review":"human-only":e==="agent-context"&&t?.role==="planning"?"planning":E.get(e)}function S({name:e,input:t}={}){let i="mcp__sdd_workspace__ticket_";if(typeof e=="string"&&e.startsWith(i)){let n=N(e.slice(i.length).replaceAll("_","-"),t);return n?{action:n,managed:!0}:null}if(b.test(e))return{action:"edit",managed:!0,external:!0,paths:e==="apply_patch"?Array.from(String(t?.patch??t?.input??t).matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm),u=>u[1]):[t?.file_path??t?.path??t?.TargetFile??t?.AbsolutePath]};if(!q.test(e))return null;let r=t?.command??t?.cmd??t?.CommandLine;if(typeof r!="string")return null;let p=/^(?:pnpm )?sdd agent-hooks decide (.+)$/.exec(r.trim()),o=p&&P.exec(p[1]);if(o)return{action:"continuation-decision",replyId:o[1],decision:o[2]};let a=r.match(/"[^"]*"|'[^']*'|&&|\|\||[;|\n]|>>?|[^\s"';|&>]+|&/g)??[];if(a.some(n=>["&&","||",";","|","&",`
`].includes(n))){let n=[],u=[];for(let x of[...a,";"]){if(!["&&","||",";","|","&",`
`].includes(x)){u.push(x);continue}u.length&&n.push(S({name:e,input:{command:u.join(" ")}})),u=[]}let g=n.find(Boolean);return g?{...g,managed:!1,reason:"compound-command"}:null}let s=a.map(n=>n.replace(/^(['"])(.*)\1$/,"$2")),d=/^\w+=/.test(s[0]);for(;/^[A-Za-z_]\w*=/.test(s[0]);)s.shift();["pnpm","node","sh"].includes(s[0])&&s.shift(),["exec","run"].includes(s[0])&&s.shift();let l=s.shift()?.split(/[\\/]/).at(-1);if(l==="git"){let n=[...s],u=n[0]==="-C"?n.splice(0,2)[1]:void 0;if(n[0]==="commit"){for(n.shift();n.length&&["-m","--message"].includes(n[0])&&n[1];)n.splice(0,2);if(!d&&!n.length&&!/[`$<>]/.test(r))return{action:"local-commit",managed:!0,external:!0,directory:u}}if(u&&["push","merge"].includes(n[0]))return{action:"deliver",managed:!0,external:!0,directory:u};for(;s[0]?.startsWith("-");)["-C","-c","--git-dir","--work-tree","--namespace","--config-env"].includes(s.shift())&&s.shift()}if(l==="git"&&["commit","push","merge"].includes(s[0])||l==="gh"&&s[0]==="pr"&&["create","merge"].includes(s[1]))return{action:"deliver",managed:!0,external:!0};let h=s.findIndex(n=>n===">"||n===">>");if(h>=0){let n=s[h].replace(/^>+/,"")||s[h+1];if(n!=="/dev/null")return{action:"edit",managed:!0,external:!0,paths:[n]};s.splice(h)}if(["rm","touch","tee","mkdir"].includes(l))return{action:"edit",managed:!0,external:!0,paths:s.filter(n=>!n.startsWith("-"))};if(!/(?:^|[\\/])sdd(?:\.mjs|\.sh)?$/.test(l))return null;s[0]==="ticket"&&s.shift();let m=s.shift();if(m==="tdd-check"){let n=s.flatMap(f=>f.startsWith("--")&&f.includes("=")?[f.slice(0,f.indexOf("=")),f.slice(f.indexOf("=")+1)]:[f]),u=n[n.indexOf("--ticket")+1];if(n.includes("--root")||!n.includes("--ticket")||!/^([1-9]\d*)$/.test(u))return{action:"run-tdd",managed:!1,reason:"standalone-tdd"};let g=f=>n.filter(w=>w===f).length===1,x=n[n.indexOf("--input")+1];return n.includes("--phase")&&(!g("--phase")||n[n.indexOf("--phase")+1]!=="red")||!g("--ticket")||!g("--input")||!x||x.startsWith("--")||!Number.isSafeInteger(Number(u))?{action:"run-tdd",managed:!1,reason:"invalid-tdd-arguments"}:{action:"run-tdd",ticketId:Number(u),managed:!0,...n.includes("--phase")&&{phase:"red"}}}let c;try{c=j(s)}catch{return null}let v=N(m,c);return v?{action:v,ticketId:Number(c._[0]),managed:!0,...v==="write-plan"&&{fields:c},...c.step&&{step:c.step},...c.assignment_token&&{token:c.assignment_token},...v==="deliver"&&{commit:c.commit_hash??c.head_commit}}:null}import{readSync as $}from"node:fs";var I=new Map([["UserPromptSubmit","prompt"],["SessionStart","session-start"],["SessionEnd","session-end"],["SubagentStart","subagent-start"],["SubagentStop","subagent-stop"],["PreToolUse","before-action"],["PostToolUse","after-action"]]),U=new Map([["userPromptTransformed","prompt"],["sessionStart","session-start"],["sessionEnd","session-end"],["preToolUse","before-action"],["postToolUse","after-action"]]),M=["claude-code","codex","copilot","antigravity"];function O(e){let t=Buffer.alloc(e+1),i=0;for(;i<t.length;){let r=$(0,t,i,t.length-i,null);if(!r)break;i+=r}i===t.length&&k(`Native hook event exceeds ${e} bytes`);try{return JSON.parse(t.subarray(0,i).toString("utf8"))}catch{k("Native hook expects a JSON event on standard input")}}function D(e,t,{event:i,session:r,source:p,child:o,prompt:a,tool:s},d,l,h){let m=s&&S(s),c=m?.action,v=["planning","write-plan","conflict","closed","in_review"].includes(c),n=!t&&!v&&m?.managed&&c!=="human-only";if(!t&&i!=="prompt"&&i!=="session-end"){if(n||v)t=m.ticketId??s.input?.id;else if(i!=="before-action"||!c)return}if(i||k("Unsupported native hook event"),s&&!c)return{};let u=performance.now(),g={source:r.harness,event:i,ticket:Number(t),action:c};if(s&&(m.managed&&!m.external&&(m.ticketId??s.input?.id)!==Number(t)||m.token!==void 0&&m.token!==d||Object.hasOwn(s.input??{},"assignment_token")&&s.input.assignment_token!==d)){let f=i==="before-action"?h({denial:"Tool ticket and assignment must match the SDD session"}):void 0;if(_(e.open,u,{...g,outcome:"denied",reason:"assignment-mismatch",output:f}),f)return f;k("Native tool observation does not match the SDD session assignment")}if(i==="before-action"&&(m?.managed===!1||c==="human-only")){let f=m.reason??c,w=h({denial:f==="compound-command"?"Run managed actions individually so each checkpoint can be checked":c==="human-only"?"Ask the local user to confirm this decision":"Run sdd tdd-check --ticket "+t+" --input <snapshots.json> on the review assignment"});return _(e.open,u,{...g,outcome:"denied",reason:f,output:w}),w}let x={id:t,event:i,session:r,source:p,child:o,prompt:a,tool:s,token:d,max_bytes:l,format:h,start:u,log:g,automatic:n,ticketScoped:v,action:c,classification:m};return e.dispatch(x)}function W(e){if(e?.name==="call_mcp_tool"){let i=e.args;if(i?.ServerName!=="sdd_workspace")return null;let r=i.Arguments;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}return{name:`mcp__sdd_workspace__${i.ToolName}`,input:r}}if(["write_file","edit_file"].includes(e?.name)&&e.args&&Object.hasOwn(e.args,"Path")){let{Path:i,file_path:r,path:p,TargetFile:o,AbsolutePath:a}=e.args,s=[r,p,o,a].some(d=>d!=null&&d!==i);return{name:e.name,input:{...e.args,file_path:s?"":i??""}}}if(q.test(e?.name)||b.test(e?.name))return{name:e.name,input:e.args};let t="mcp_sdd_workspace_";return typeof e?.name!="string"||!e.name.startsWith(t)?null:{name:`mcp__sdd_workspace__${e.name.slice(t.length)}`,input:e.args}}function C(e,t,i,r){let p={harness:"antigravity",id:i?.conversationId},o=i?.hookEventName,a=(l,h)=>D(e,t,{event:l,session:p,...h},process.env.SDD_ASSIGNMENT_TOKEN,r,R);if(o==="SessionStart"||o==="PreInvocation"){if(o==="SessionStart")return t?a("session-start",{source:"startup"}):{};let l=i.invocationNum===0&&typeof i.lastUserInput=="string"?i.lastUserInput:void 0;return t?a("refresh",{prompt:l}):l?.trim()?a("prompt",{prompt:l}):{}}if(!["PreToolUse","PostToolUse"].includes(o))return{};let s=o==="PreToolUse";if(!s&&i.error)return{};let d=W(i.toolCall);return d?(d.cwd=i.toolCall?.args?.Cwd??i.toolCall?.args?.WorkingDirectory??i.cwd,a(s?"before-action":"after-action",{tool:d})):{}}function R(e){return e.denial?{decision:"deny",reason:e.denial}:e.context?{injectSteps:[{systemMessage:{systemMessage:JSON.stringify(y(e.context))}}]}:{}}function X(e,t,{harness:i,event:r,max_bytes:p}){if(M.includes(i)||k("Unknown coding agent harness"),i==="antigravity")return C(e,t,O(10*1024*1024),p);let o=i==="copilot",a=O(o?10*1024*1024:65536),s=o?r:a?.hook_event_name,d=(o?U:I).get(s);o&&!d&&k("Unsupported Copilot hook event"),o&&d==="prompt"&&typeof a?.transformedPrompt!="string"&&k("Copilot prompt hook requires transformedPrompt");let l=o?a?.toolArgs:a?.tool_input;if(o&&typeof l=="string")try{l=JSON.parse(l)}catch{l=null}let h=o?a?.toolName:a?.tool_name,m=o&&h?.startsWith("sdd_workspace-")?`mcp__sdd_workspace__${h.slice(14)}`:h;return D(e,t,{event:d,session:{harness:i,id:o?a?.sessionId:a?.session_id},source:o&&a?.source==="new"?"startup":a?.source,child:a?.agent_id,prompt:a?.prompt??a?.transformedPrompt,tool:d==="before-action"||d==="after-action"?{name:m,input:l,cwd:a.cwd??a.workingDirectory}:void 0},process.env.SDD_ASSIGNMENT_TOKEN,p,c=>F(c,o,s,d,a))}function F(e,t,i,r,p){if(e?.denial)return t?{permissionDecision:"deny",permissionDecisionReason:e.denial}:{hookSpecificOutput:{hookEventName:i,permissionDecision:"deny",permissionDecisionReason:e.denial}};if(e?.context){let o=JSON.stringify(y(e.context));return t?r==="prompt"?{modifiedTransformedPrompt:`${p.transformedPrompt}

${o}`}:{additionalContext:o}:{hookSpecificOutput:{hookEventName:i,additionalContext:o}}}return e}export{j as a,L as b,P as c,M as d,X as e};
