import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{b as g}from"./chunk-UQOTFUB5.mjs";import{f as y,i as b}from"./chunk-WZXFG2IU.mjs";var T=new Set(["json","help","quiet","cascade","dry_run","clear","reset","force"]),A=`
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
  workflow-reopen-sdd --run-id <uuid> --expected-revision <revision> --command-id <id> --reason <text>
  workflow-scope-confirm --run-id <uuid> --expected-revision <revision> --scope <SDD-id|create-group|standalone>
  agent-intake resume <handle>
  agent-intake confirm <handle> <ticket-id|standalone>  (local user only)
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
`.trim();function j(e){let t={_:[]};for(let i=0;i<e.length;i+=1){let a=e[i];if(!a.startsWith("--")){t._.push(a);continue}let u=a.slice(2).replaceAll("-","_");if(T.has(u)){t[u]=!0;continue}let s=e[i+1],r=u==="assignment_token"&&/^[A-Za-z0-9_-]{43}$/.test(s);(s===void 0||s.startsWith("--")&&!r)&&g(`missing value for ${a}`),t[u]=s,i+=1}return t}function L(e=0){console.log(A),process.exit(e)}var q=/^(Edit|Write|MultiEdit|edit|create|write_file|edit_file|replace_file_content|multi_replace_file_content|write_to_file|apply_patch)$/,_=/^(Bash|exec_command|shell|shell_command|bash|powershell|terminal|run_command|execute_command|local_shell)$/,P=/^([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}) (confirm|decline)$/,I=new Map(Object.entries({start:"start-implementation",verify:"verify","request-review":"request-review",review:"in_review","add-commit":"deliver",pr:"deliver",pipeline:"deliver",close:"closed",approve:"human-only","conflict-resolve":"human-only","planning-context":"planning","conflict-context":"conflict","conflict-assess":"conflict"}));function N(e,t){return e==="move"?t?.status==="in_progress"?"start-implementation":["in_review","closed"].includes(t?.status)?t.status:null:e==="progress-log"?t?.step_status?"update-step":null:e==="update"&&(t?.specification!==void 0||t?.execution_plan!==void 0)?"write-plan":e==="local-review"?t?.status==="requested"?"request-review":"human-only":e==="agent-context"&&t?.role==="planning"?"planning":I.get(e)}function S({name:e,input:t}={}){let i="mcp__sdd_workspace__ticket_";if(typeof e=="string"&&e.startsWith(i)){let o=N(e.slice(i.length).replaceAll("_","-"),t);return o?{action:o,managed:!0}:null}if(q.test(e))return{action:"edit",managed:!0,external:!0,paths:e==="apply_patch"?Array.from(String(t?.patch??t?.input??t).matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm),f=>f[1]):[t?.file_path??t?.path??t?.TargetFile??t?.AbsolutePath]};if(!_.test(e))return null;let a=t?.command??t?.cmd??t?.CommandLine;if(typeof a!="string")return null;let u=/^(?:pnpm )?sdd agent-hooks decide (.+)$/.exec(a.trim()),s=u&&P.exec(u[1]);if(s)return{action:"continuation-decision",replyId:s[1],decision:s[2]};let r=a.match(/"[^"]*"|'[^']*'|&&|\|\||[;|\n]|>>?|[^\s"';|&>]+|&/g)??[];if(r.some(o=>["&&","||",";","|","&",`
`].includes(o))){let o=[],f=[];for(let x of[...r,";"]){if(!["&&","||",";","|","&",`
`].includes(x)){f.push(x);continue}f.length&&o.push(S({name:e,input:{command:f.join(" ")}})),f=[]}let k=o.find(Boolean);return k?{...k,managed:!1,reason:"compound-command"}:null}let n=r.map(o=>o.replace(/^(['"])(.*)\1$/,"$2")),d=/^\w+=/.test(n[0]);for(;/^[A-Za-z_]\w*=/.test(n[0]);)n.shift();["pnpm","node","sh"].includes(n[0])&&n.shift(),["exec","run"].includes(n[0])&&n.shift();let l=n.shift()?.split(/[\\/]/).at(-1);if(l==="git"){let o=[...n],f=o[0]==="-C"?o.splice(0,2)[1]:void 0;if(o[0]==="commit"){for(o.shift();o.length&&["-m","--message"].includes(o[0])&&o[1];)o.splice(0,2);if(!d&&!o.length&&!/[`$<>]/.test(a))return{action:"local-commit",managed:!0,external:!0,directory:f}}if(f&&["push","merge"].includes(o[0]))return{action:"deliver",managed:!0,external:!0,directory:f};for(;n[0]?.startsWith("-");)["-C","-c","--git-dir","--work-tree","--namespace","--config-env"].includes(n.shift())&&n.shift()}if(l==="git"&&["commit","push","merge"].includes(n[0])||l==="gh"&&n[0]==="pr"&&["create","merge"].includes(n[1]))return{action:"deliver",managed:!0,external:!0};let h=n.findIndex(o=>o===">"||o===">>");if(h>=0){let o=n[h].replace(/^>+/,"")||n[h+1];if(o!=="/dev/null")return{action:"edit",managed:!0,external:!0,paths:[o]};n.splice(h)}if(["rm","touch","tee","mkdir"].includes(l))return{action:"edit",managed:!0,external:!0,paths:n.filter(o=>!o.startsWith("-"))};if(!/(?:^|[\\/])sdd(?:\.mjs|\.sh)?$/.test(l))return null;n[0]==="ticket"&&n.shift();let p=n.shift();if(p==="workflow-scope-confirm")return{action:"human-only",managed:!0};if(p==="workflow-reopen-sdd")return{action:"workflow_control",managed:!d&&!/[`$<>]/.test(a)};if(p==="tdd-check"){let o=n.flatMap(m=>m.startsWith("--")&&m.includes("=")?[m.slice(0,m.indexOf("=")),m.slice(m.indexOf("=")+1)]:[m]),f=o[o.indexOf("--ticket")+1];if(o.includes("--root")||!o.includes("--ticket")||!/^([1-9]\d*)$/.test(f))return{action:"run-tdd",managed:!1,reason:"standalone-tdd"};let k=m=>o.filter(w=>w===m).length===1,x=o[o.indexOf("--input")+1];return o.includes("--phase")&&(!k("--phase")||o[o.indexOf("--phase")+1]!=="red")||!k("--ticket")||!k("--input")||!x||x.startsWith("--")||!Number.isSafeInteger(Number(f))?{action:"run-tdd",managed:!1,reason:"invalid-tdd-arguments"}:{action:"run-tdd",ticketId:Number(f),managed:!0,...o.includes("--phase")&&{phase:"red"}}}let c;try{c=j(n)}catch{return null}let v=N(p,c);return v?{action:v,ticketId:Number(c._[0]),managed:!0,...v==="write-plan"&&{fields:c},...c.step&&{step:c.step},...c.assignment_token&&{token:c.assignment_token},...v==="deliver"&&{commit:c.commit_hash??c.head_commit}}:null}import{readSync as $}from"node:fs";var E=new Map([["UserPromptSubmit","prompt"],["SessionStart","session-start"],["SessionEnd","session-end"],["SubagentStart","subagent-start"],["SubagentStop","subagent-stop"],["PreToolUse","before-action"],["PostToolUse","after-action"]]),U=new Map([["userPromptTransformed","prompt"],["sessionStart","session-start"],["sessionEnd","session-end"],["preToolUse","before-action"],["postToolUse","after-action"]]),C=["claude-code","codex","copilot","antigravity"];function O(e){let t=Buffer.alloc(e+1),i=0;for(;i<t.length;){let a=$(0,t,i,t.length-i,null);if(!a)break;i+=a}i===t.length&&g(`Native hook event exceeds ${e} bytes`);try{return JSON.parse(t.subarray(0,i).toString("utf8"))}catch{g("Native hook expects a JSON event on standard input")}}function D(e,t,{event:i,session:a,source:u,child:s,prompt:r,tool:n},d,l,h){let p=n&&S(n),c=p?.action??(i==="before-action"&&_.test(n?.name)?"unclassified_shell":void 0),v=["planning","write-plan","conflict","closed","in_review"].includes(c),o=!t&&!v&&p?.managed&&c!=="human-only";if(!t&&i!=="prompt"&&i!=="session-end"){if(o||v)t=p.ticketId??n.input?.id;else if(i!=="before-action"||!c)return}if(i||g("Unsupported native hook event"),n&&!c)return{};let f=performance.now(),k={source:a.harness,event:i,ticket:Number(t),action:c};if(n&&(p?.managed&&!p.external&&(p.ticketId??n.input?.id)!==Number(t)||p?.token!==void 0&&p.token!==d||Object.hasOwn(n.input??{},"assignment_token")&&n.input.assignment_token!==d)){let m=i==="before-action"?h({denial:"Tool ticket and assignment must match the SDD session"}):void 0;if(y(e.open,f,{...k,outcome:"denied",reason:"assignment-mismatch",output:m}),m)return m;g("Native tool observation does not match the SDD session assignment")}if(i==="before-action"&&(p?.managed===!1||c==="human-only")){let m=p.reason??c,w=h({denial:m==="compound-command"?"Run managed actions individually so each checkpoint can be checked":c==="human-only"?"Ask the local user to confirm this decision":"Run sdd tdd-check --ticket "+t+" --input <snapshots.json> on the review assignment"});return y(e.open,f,{...k,outcome:"denied",reason:m,output:w}),w}let x={id:t,event:i,session:a,source:u,child:s,prompt:r,tool:n,token:d,max_bytes:l,format:h,start:f,log:k,automatic:o,ticketScoped:v,action:c,classification:p};return e.dispatch(x)}function M(e){if(e?.name==="call_mcp_tool"){let i=e.args;if(i?.ServerName!=="sdd_workspace")return null;let a=i.Arguments;if(typeof a=="string")try{a=JSON.parse(a)}catch{a=null}return{name:`mcp__sdd_workspace__${i.ToolName}`,input:a}}if(["write_file","edit_file"].includes(e?.name)&&e.args&&Object.hasOwn(e.args,"Path")){let{Path:i,file_path:a,path:u,TargetFile:s,AbsolutePath:r}=e.args,n=[a,u,s,r].some(d=>d!=null&&d!==i);return{name:e.name,input:{...e.args,file_path:n?"":i??""}}}if(_.test(e?.name)||q.test(e?.name))return{name:e.name,input:e.args};let t="mcp_sdd_workspace_";return typeof e?.name!="string"||!e.name.startsWith(t)?null:{name:`mcp__sdd_workspace__${e.name.slice(t.length)}`,input:e.args}}function W(e,t,i,a){let u={harness:"antigravity",id:i?.conversationId},s=i?.hookEventName,r=(l,h)=>D(e,t,{event:l,session:u,...h},process.env.SDD_ASSIGNMENT_TOKEN,a,R);if(s==="SessionStart"||s==="PreInvocation"){if(s==="SessionStart")return t?r("session-start",{source:"startup"}):{};let l=i.invocationNum===0&&typeof i.lastUserInput=="string"?i.lastUserInput:void 0;return t?r("refresh",{prompt:l}):l?.trim()?r("prompt",{prompt:l}):{}}if(!["PreToolUse","PostToolUse"].includes(s))return{};let n=s==="PreToolUse";if(!n&&i.error)return{};let d=M(i.toolCall);return d?(d.callId=i.toolCall?.id,d.cwd=i.toolCall?.args?.Cwd??i.toolCall?.args?.WorkingDirectory??i.cwd,r(n?"before-action":"after-action",{tool:d})):{}}function R(e){return e.denial?{decision:"deny",reason:e.denial}:e.context?{injectSteps:[{systemMessage:{systemMessage:JSON.stringify(b(e.context))}}]}:{}}function X(e,t,{harness:i,event:a,max_bytes:u}){if(C.includes(i)||g("Unknown coding agent harness"),i==="antigravity")return W(e,t,O(10*1024*1024),u);let s=i==="copilot",r=O(s?10*1024*1024:65536),n=s?a:r?.hook_event_name,d=(s?U:E).get(n);s&&!d&&g("Unsupported Copilot hook event"),s&&d==="prompt"&&typeof r?.transformedPrompt!="string"&&g("Copilot prompt hook requires transformedPrompt");let l=s?r?.toolArgs:r?.tool_input;if(s&&typeof l=="string")try{l=JSON.parse(l)}catch{l=null}let h=s?r?.toolName:r?.tool_name,p=s&&h?.startsWith("sdd_workspace-")?`mcp__sdd_workspace__${h.slice(14)}`:h;return D(e,t,{event:d,session:{harness:i,id:s?r?.sessionId:r?.session_id},source:s&&r?.source==="new"?"startup":r?.source,child:r?.agent_id,prompt:r?.prompt??r?.transformedPrompt,tool:d==="before-action"||d==="after-action"?{name:p,input:l,cwd:r.cwd??r.workingDirectory,callId:s?r.toolCallId:r.tool_use_id,failed:r.tool_response?.is_error===!0,tokenUsage:r.token_usage}:void 0},process.env.SDD_ASSIGNMENT_TOKEN,u,c=>F(c,s,n,d,r))}function F(e,t,i,a,u){if(e?.denial)return t?{permissionDecision:"deny",permissionDecisionReason:e.denial}:{hookSpecificOutput:{hookEventName:i,permissionDecision:"deny",permissionDecisionReason:e.denial}};if(e?.context){let s=JSON.stringify(b(e.context));return t?a==="prompt"?{modifiedTransformedPrompt:`${u.transformedPrompt}

${s}`}:{additionalContext:s}:{hookSpecificOutput:{hookEventName:i,additionalContext:s}}}return e}export{j as a,L as b,P as c,C as d,X as e};
