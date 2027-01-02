import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{b as g}from"./chunk-BSWFJANZ.mjs";import{e as S,h as j}from"./chunk-V2GFE3HW.mjs";var $=new Set(["json","help","quiet","cascade","dry_run","clear","reset","force"]),E=`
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
  setup --harness <codex|antigravity|claude-code|copilot>
  agent-hooks <install|uninstall> --harness <codex|antigravity>
  agent-subagents <install|uninstall> --harness <codex|antigravity>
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
  Defaults to the storage.database path in sdd.workspace.json, or .sdd-space/workspace.sqlite.
  Override with SDD_DB for a single process.

Workspace:
  Skills are read from .agents/skills/*/SKILL.md and task workflows from .agents/workflows/**/*.md
  (built-in default when none exist). A skill names the workflow it runs in its "workflow" frontmatter.
  Override the workspace root with SDD_WORKSPACE.
`.trim();function D(e){let t={_:[]};for(let n=0;n<e.length;n+=1){let a=e[n];if(!a.startsWith("--")){t._.push(a);continue}let u=a.slice(2).replaceAll("-","_");if($.has(u)){t[u]=!0;continue}let s=e[n+1],r=u==="assignment_token"&&/^[A-Za-z0-9_-]{43}$/.test(s);(s===void 0||s.startsWith("--")&&!r)&&g(`missing value for ${a}`),t[u]=s,n+=1}return t}function z(e=0){console.log(E),process.exit(e)}var N=/^(Edit|Write|MultiEdit|edit|create|write_file|edit_file|replace_file_content|multi_replace_file_content|write_to_file|apply_patch)$/,q=/^(Bash|exec_command|shell|shell_command|bash|powershell|terminal|run_command|execute_command|local_shell)$/,U=/^([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}) (confirm|decline)$/,C=new Map(Object.entries({start:"start-implementation",verify:"verify","request-review":"request-review",review:"in_review","add-commit":"deliver",pr:"deliver",pipeline:"deliver",close:"closed",approve:"human-only","conflict-resolve":"human-only","planning-context":"planning","conflict-context":"conflict","conflict-assess":"conflict"}));function T(e,t){return e==="move"?t?.status==="in_progress"?"start-implementation":["in_review","closed"].includes(t?.status)?t.status:null:e==="progress-log"?t?.step_status?"update-step":null:e==="update"&&(t?.specification!==void 0||t?.execution_plan!==void 0)?"write-plan":e==="local-review"?t?.status==="requested"?"request-review":"human-only":e==="agent-context"&&t?.role==="planning"?"planning":C.get(e)}function O({name:e,input:t}={}){let n="mcp__sdd_workspace__ticket_";if(typeof e=="string"&&e.startsWith(n)){let o=T(e.slice(n.length).replaceAll("_","-"),t);return o?{action:o,managed:!0}:null}if(N.test(e))return{action:"edit",managed:!0,external:!0,paths:e==="apply_patch"?Array.from(String(t?.patch??t?.input??t).matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm),f=>f[1]):[t?.file_path??t?.path??t?.TargetFile??t?.AbsolutePath]};if(!q.test(e))return null;let a=t?.command??t?.cmd??t?.CommandLine;if(typeof a!="string")return null;let u=/^(?:pnpm )?sdd agent-hooks decide (.+)$/.exec(a.trim()),s=u&&U.exec(u[1]);if(s)return{action:"continuation-decision",replyId:s[1],decision:s[2]};let r=a.match(/"[^"]*"|'[^']*'|&&|\|\||[;|\n]|>>?|[^\s"';|&>]+|&/g)??[];if(r.some(o=>["&&","||",";","|","&",`
`].includes(o))){let o=[],f=[];for(let v of[...r,";"]){if(!["&&","||",";","|","&",`
`].includes(v)){f.push(v);continue}f.length&&o.push(O({name:e,input:{command:f.join(" ")}})),f=[]}let k=o.find(Boolean);return k?{...k,managed:!1,reason:"compound-command"}:null}let i=r.map(o=>o.replace(/^(['"])(.*)\1$/,"$2")),d=/^\w+=/.test(i[0]);for(;/^[A-Za-z_]\w*=/.test(i[0]);)i.shift();["pnpm","node","sh"].includes(i[0])&&i.shift(),["exec","run"].includes(i[0])&&i.shift();let l=i.shift()?.split(/[\\/]/).at(-1);if(l==="git"){let o=[...i],f=o[0]==="-C"?o.splice(0,2)[1]:void 0;if(o[0]==="commit"){for(o.shift();o.length&&["-m","--message"].includes(o[0])&&o[1];)o.splice(0,2);if(!d&&!o.length&&!/[`$<>]/.test(a))return{action:"local-commit",managed:!0,external:!0,directory:f}}if(f&&["push","merge"].includes(o[0]))return{action:"deliver",managed:!0,external:!0,directory:f};for(;i[0]?.startsWith("-");)["-C","-c","--git-dir","--work-tree","--namespace","--config-env"].includes(i.shift())&&i.shift()}if(l==="git"&&["commit","push","merge"].includes(i[0])||l==="gh"&&i[0]==="pr"&&["create","merge"].includes(i[1]))return{action:"deliver",managed:!0,external:!0};let m=i.findIndex(o=>o===">"||o===">>");if(m>=0){let o=i[m].replace(/^>+/,"")||i[m+1];if(o!=="/dev/null")return{action:"edit",managed:!0,external:!0,paths:[o]};i.splice(m)}if(["rm","touch","tee","mkdir"].includes(l))return{action:"edit",managed:!0,external:!0,paths:i.filter(o=>!o.startsWith("-"))};if(!/(?:^|[\\/])sdd(?:\.mjs|\.sh)?$/.test(l))return null;i[0]==="ticket"&&i.shift();let p=i.shift();if(p==="workflow-scope-confirm")return{action:"human-only",managed:!0};if(p==="workflow-reopen-sdd")return{action:"workflow_control",managed:!d&&!/[`$<>]/.test(a)};if(p==="tdd-check"){let o=i.flatMap(h=>h.startsWith("--")&&h.includes("=")?[h.slice(0,h.indexOf("=")),h.slice(h.indexOf("=")+1)]:[h]),f=o[o.indexOf("--ticket")+1];if(o.includes("--root")||!o.includes("--ticket")||!/^([1-9]\d*)$/.test(f))return{action:"run-tdd",managed:!1,reason:"standalone-tdd"};let k=h=>o.filter(y=>y===h).length===1,v=h=>{if(!k(h))return;let y=o[o.indexOf(h)+1];return y&&!y.startsWith("--")?y:void 0},w=o.includes("--input"),_=o.includes("--red")||o.includes("--green"),b=v("--phase")==="red",P=w?!_&&!!v("--input"):_?!b&&!!(v("--red")&&v("--green")):b;return o.includes("--phase")&&!b||!k("--ticket")||!P||!Number.isSafeInteger(Number(f))?{action:"run-tdd",managed:!1,reason:"invalid-tdd-arguments"}:{action:"run-tdd",ticketId:Number(f),managed:!0,...b&&{phase:"red"}}}let c;try{c=D(i)}catch{return null}let x=T(p,c);return x?{action:x,ticketId:Number(c._[0]),managed:!0,...x==="write-plan"&&{fields:c},...c.step&&{step:c.step},...c.assignment_token&&{token:c.assignment_token},...x==="deliver"&&{commit:c.commit_hash??c.head_commit}}:null}import{readSync as M}from"node:fs";var W=new Map([["UserPromptSubmit","prompt"],["SessionStart","session-start"],["SessionEnd","session-end"],["SubagentStart","subagent-start"],["SubagentStop","subagent-stop"],["PreToolUse","before-action"],["PostToolUse","after-action"]]),R=new Map([["userPromptTransformed","prompt"],["sessionStart","session-start"],["sessionEnd","session-end"],["preToolUse","before-action"],["postToolUse","after-action"]]),B=["claude-code","codex","copilot","antigravity"];function A(e){let t=Buffer.alloc(e+1),n=0;for(;n<t.length;){let a=M(0,t,n,t.length-n,null);if(!a)break;n+=a}n===t.length&&g(`Native hook event exceeds ${e} bytes`);try{return JSON.parse(t.subarray(0,n).toString("utf8"))}catch{g("Native hook expects a JSON event on standard input")}}function I(e,t,{event:n,session:a,source:u,child:s,prompt:r,tool:i},d,l,m){let p=i&&O(i),c=p?.action??(n==="before-action"&&q.test(i?.name)?"unclassified_shell":void 0),x=["planning","write-plan","conflict","closed","in_review"].includes(c),o=!t&&!x&&p?.managed&&c!=="human-only";if(!t&&n!=="prompt"&&n!=="session-end"){if(o||x)t=p.ticketId??i.input?.id;else if(n!=="before-action"||!c)return}if(n||g("Unsupported native hook event"),i&&!c)return{};let f=performance.now(),k={source:a.harness,event:n,ticket:Number(t),action:c};if(i&&(p?.managed&&!p.external&&(p.ticketId??i.input?.id)!==Number(t)||p?.token!==void 0&&p.token!==d||Object.hasOwn(i.input??{},"assignment_token")&&i.input.assignment_token!==d)){let w=n==="before-action"?m({denial:"Tool ticket and assignment must match the SDD session"}):void 0;if(S(e.open,f,{...k,outcome:"denied",reason:"assignment-mismatch",output:w}),w)return w;g("Native tool observation does not match the SDD session assignment")}if(n==="before-action"&&(p?.managed===!1||c==="human-only")){let w=p.reason??c,_=m({denial:w==="compound-command"?"Run managed actions individually so each checkpoint can be checked":c==="human-only"?"Ask the local user to confirm this decision":"Run managed TDD on the review assignment. Use --ticket <id> --phase red for Red or --ticket <id> --red <checkout> --green <checkout> for a full replay."});return S(e.open,f,{...k,outcome:"denied",reason:w,output:_}),_}let v={id:t,event:n,session:a,source:u,child:s,prompt:r,tool:i,token:d,max_bytes:l,format:m,start:f,log:k,automatic:o,ticketScoped:x,action:c,classification:p};return e.dispatch(v)}function F(e){if(e?.name==="call_mcp_tool"){let n=e.args;if(n?.ServerName!=="sdd_workspace")return null;let a=n.Arguments;if(typeof a=="string")try{a=JSON.parse(a)}catch{a=null}return{name:`mcp__sdd_workspace__${n.ToolName}`,input:a}}if(["write_file","edit_file"].includes(e?.name)&&e.args&&Object.hasOwn(e.args,"Path")){let{Path:n,file_path:a,path:u,TargetFile:s,AbsolutePath:r}=e.args,i=[a,u,s,r].some(d=>d!=null&&d!==n);return{name:e.name,input:{...e.args,file_path:i?"":n??""}}}if(q.test(e?.name)||N.test(e?.name))return{name:e.name,input:e.args};let t="mcp_sdd_workspace_";return typeof e?.name!="string"||!e.name.startsWith(t)?null:{name:`mcp__sdd_workspace__${e.name.slice(t.length)}`,input:e.args}}function J(e,t,n,a){let u={harness:"antigravity",id:n?.conversationId},s=n?.hookEventName,r=(l,m)=>I(e,t,{event:l,session:u,...m},process.env.SDD_ASSIGNMENT_TOKEN,a,L);if(s==="SessionStart"||s==="PreInvocation"){if(s==="SessionStart")return t?r("session-start",{source:"startup"}):{};let l=n.invocationNum===0&&typeof n.lastUserInput=="string"?n.lastUserInput:void 0;return t?r("refresh",{prompt:l}):l?.trim()?r("prompt",{prompt:l}):{}}if(!["PreToolUse","PostToolUse"].includes(s))return{};let i=s==="PreToolUse";if(!i&&n.error)return{};let d=F(n.toolCall);return d?(d.callId=n.toolCall?.id,d.cwd=n.toolCall?.args?.Cwd??n.toolCall?.args?.WorkingDirectory??n.cwd,r(i?"before-action":"after-action",{tool:d})):{}}function L(e){return e.denial?{decision:"deny",reason:e.denial}:e.context?{injectSteps:[{systemMessage:{systemMessage:JSON.stringify(j(e.context))}}]}:{}}function ne(e,t,{harness:n,event:a,max_bytes:u}){if(B.includes(n)||g("Unknown coding agent harness"),n==="antigravity")return J(e,t,A(10*1024*1024),u);let s=n==="copilot",r=A(s?10*1024*1024:65536),i=s?a:r?.hook_event_name,d=(s?R:W).get(i);s&&!d&&g("Unsupported Copilot hook event"),s&&d==="prompt"&&typeof r?.transformedPrompt!="string"&&g("Copilot prompt hook requires transformedPrompt");let l=s?r?.toolArgs:r?.tool_input;if(s&&typeof l=="string")try{l=JSON.parse(l)}catch{l=null}let m=s?r?.toolName:r?.tool_name,p=s&&m?.startsWith("sdd_workspace-")?`mcp__sdd_workspace__${m.slice(14)}`:m;return I(e,t,{event:d,session:{harness:n,id:s?r?.sessionId:r?.session_id},source:s&&r?.source==="new"?"startup":r?.source,child:r?.agent_id,prompt:r?.prompt??r?.transformedPrompt,tool:d==="before-action"||d==="after-action"?{name:p,input:l,cwd:r.cwd??r.workingDirectory,callId:s?r.toolCallId:r.tool_use_id,failed:r.tool_response?.is_error===!0,tokenUsage:r.token_usage}:void 0},process.env.SDD_ASSIGNMENT_TOKEN,u,c=>H(c,s,i,d,r))}function H(e,t,n,a,u){if(e?.denial)return t?{permissionDecision:"deny",permissionDecisionReason:e.denial}:{hookSpecificOutput:{hookEventName:n,permissionDecision:"deny",permissionDecisionReason:e.denial}};if(e?.context){let s=JSON.stringify(j(e.context));return t?a==="prompt"?{modifiedTransformedPrompt:`${u.transformedPrompt}

${s}`}:{additionalContext:s}:{hookSpecificOutput:{hookEventName:n,additionalContext:s}}}return e}export{D as a,z as b,U as c,B as d,ne as e};
