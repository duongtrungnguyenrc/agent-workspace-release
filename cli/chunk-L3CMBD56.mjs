import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{b as h}from"./chunk-3J26V5KL.mjs";import{f as w,i as _}from"./chunk-LD2LI4V5.mjs";var T=new Set(["json","help","quiet","cascade","dry_run","clear","reset","force"]),A=`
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
`.trim();function j(e){let t={_:[]};for(let s=0;s<e.length;s+=1){let o=e[s];if(!o.startsWith("--")){t._.push(o);continue}let p=o.slice(2).replaceAll("-","_");if(T.has(p)){t[p]=!0;continue}let i=e[s+1];(i===void 0||i.startsWith("--"))&&h(`missing value for ${o}`),t[p]=i,s+=1}return t}function L(e=0){console.log(A),process.exit(e)}import{readSync as E}from"node:fs";var y=/^(Edit|Write|MultiEdit|edit|create|write_file|replace_file_content|multi_replace_file_content|write_to_file|apply_patch)$/,b=/^(Bash|exec_command|shell|shell_command|bash|powershell|terminal|run_command|execute_command|local_shell)$/,P=new Map(Object.entries({start:"start-implementation",verify:"verify","request-review":"request-review",review:"in_review","add-commit":"deliver",pr:"deliver",pipeline:"deliver",close:"closed",approve:"human-only","conflict-resolve":"human-only","planning-context":"planning","conflict-context":"conflict","conflict-assess":"conflict"}));function N(e,t){return e==="move"?t?.status==="in_progress"?"start-implementation":["in_review","closed"].includes(t?.status)?t.status:null:e==="progress-log"?t?.step_status?"update-step":null:e==="update"&&(t?.specification!==void 0||t?.execution_plan!==void 0)?"write-plan":e==="local-review"?t?.status==="requested"?"request-review":"human-only":e==="agent-context"&&t?.role==="planning"?"planning":P.get(e)}function q({name:e,input:t}={}){let s="mcp__sdd_workspace__ticket_";if(typeof e=="string"&&e.startsWith(s)){let n=N(e.slice(s.length).replaceAll("_","-"),t);return n?{action:n,managed:!0}:null}if(y.test(e))return{action:"edit",managed:!0,external:!0,paths:e==="apply_patch"?Array.from(String(t?.patch??t?.input??t).matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm),u=>u[1]):[t?.file_path??t?.path??t?.TargetFile??t?.AbsolutePath]};if(!b.test(e))return null;let o=t?.command??t?.cmd??t?.CommandLine;if(typeof o!="string")return null;let p=o.match(/"[^"]*"|'[^']*'|&&|\|\||[;|\n]|>>?|[^\s"';|&>]+|&/g)??[];if(p.some(n=>["&&","||",";","|","&",`
`].includes(n))){let n=[],u=[];for(let g of[...p,";"]){if(!["&&","||",";","|","&",`
`].includes(g)){u.push(g);continue}u.length&&n.push(q({name:e,input:{command:u.join(" ")}})),u=[]}let k=n.find(Boolean);return k?{...k,managed:!1,reason:"compound-command"}:null}let i=p.map(n=>n.replace(/^(['"])(.*)\1$/,"$2")),r=/^\w+=/.test(i[0]);for(;/^[A-Za-z_]\w*=/.test(i[0]);)i.shift();["pnpm","node","sh"].includes(i[0])&&i.shift(),["exec","run"].includes(i[0])&&i.shift();let a=i.shift()?.split(/[\\/]/).at(-1);if(a==="git"){let n=[...i],u=n[0]==="-C"?n.splice(0,2)[1]:void 0;if(n[0]==="commit"){for(n.shift();n.length&&["-m","--message"].includes(n[0])&&n[1];)n.splice(0,2);if(!r&&!n.length&&!/[`$<>]/.test(o))return{action:"local-commit",managed:!0,external:!0,directory:u}}if(u&&["push","merge"].includes(n[0]))return{action:"deliver",managed:!0,external:!0,directory:u};for(;i[0]?.startsWith("-");)["-C","-c","--git-dir","--work-tree","--namespace","--config-env"].includes(i.shift())&&i.shift()}if(a==="git"&&["commit","push","merge"].includes(i[0])||a==="gh"&&i[0]==="pr"&&["create","merge"].includes(i[1]))return{action:"deliver",managed:!0,external:!0};let l=i.findIndex(n=>n===">"||n===">>");if(l>=0){let n=i[l].replace(/^>+/,"")||i[l+1];if(n!=="/dev/null")return{action:"edit",managed:!0,external:!0,paths:[n]};i.splice(l)}if(["rm","touch","tee","mkdir"].includes(a))return{action:"edit",managed:!0,external:!0,paths:i.filter(n=>!n.startsWith("-"))};if(!/(?:^|[\\/])sdd(?:\.mjs|\.sh)?$/.test(a))return null;i[0]==="ticket"&&i.shift();let m=i.shift();if(m==="tdd-check"){let n=i.flatMap(f=>f.startsWith("--")&&f.includes("=")?[f.slice(0,f.indexOf("=")),f.slice(f.indexOf("=")+1)]:[f]),u=n[n.indexOf("--ticket")+1];if(n.includes("--root")||!n.includes("--ticket")||!/^([1-9]\d*)$/.test(u))return{action:"run-tdd",managed:!1,reason:"standalone-tdd"};let k=f=>n.filter(x=>x===f).length===1,g=n[n.indexOf("--input")+1];return n.includes("--phase")&&(!k("--phase")||n[n.indexOf("--phase")+1]!=="red")||!k("--ticket")||!k("--input")||!g||g.startsWith("--")||!Number.isSafeInteger(Number(u))?{action:"run-tdd",managed:!1,reason:"invalid-tdd-arguments"}:{action:"run-tdd",ticketId:Number(u),managed:!0,...n.includes("--phase")&&{phase:"red"}}}let c;try{c=j(i)}catch{return null}let d=N(m,c);return d?{action:d,ticketId:Number(c._[0]),managed:!0,...d==="write-plan"&&{fields:c},...c.step&&{step:c.step},...c.assignment_token&&{token:c.assignment_token},...d==="deliver"&&{commit:c.commit_hash??c.head_commit}}:null}var I=new Map([["UserPromptSubmit","prompt"],["SessionStart","session-start"],["SessionEnd","session-end"],["SubagentStart","subagent-start"],["SubagentStop","subagent-stop"],["PreToolUse","before-action"],["PostToolUse","after-action"]]),$=new Map([["userPromptTransformed","prompt"],["sessionStart","session-start"],["sessionEnd","session-end"],["preToolUse","before-action"],["postToolUse","after-action"]]),U=["claude-code","codex","copilot","antigravity"];function O(e){let t=Buffer.alloc(e+1),s=0;for(;s<t.length;){let o=E(0,t,s,t.length-s,null);if(!o)break;s+=o}s===t.length&&h(`Native hook event exceeds ${e} bytes`);try{return JSON.parse(t.subarray(0,s).toString("utf8"))}catch{h("Native hook expects a JSON event on standard input")}}function D(e,t,{event:s,session:o,source:p,child:i,prompt:r,tool:a},l,m,c){let d=a&&q(a),n=d?.action,u=["planning","write-plan","conflict","closed","in_review"].includes(n),k=!t&&!u&&d?.managed&&n!=="human-only";if(!t&&s!=="prompt"&&s!=="session-end"){if(k||u)t=d.ticketId??a.input?.id;else if(s!=="before-action"||!n)return}if(s||h("Unsupported native hook event"),a&&!n)return{};let g=performance.now(),f={source:o.harness,event:s,ticket:Number(t),action:n};if(a&&(d.managed&&!d.external&&(d.ticketId??a.input?.id)!==Number(t)||d.token!==void 0&&d.token!==l||Object.hasOwn(a.input??{},"assignment_token")&&a.input.assignment_token!==l)){let v=s==="before-action"?c({denial:"Tool ticket and assignment must match the SDD session"}):void 0;if(w(e.open,g,{...f,outcome:"denied",reason:"assignment-mismatch",output:v}),v)return v;h("Native tool observation does not match the SDD session assignment")}if(s==="before-action"&&(d?.managed===!1||n==="human-only")){let v=d.reason??n,S=c({denial:v==="compound-command"?"Run managed actions individually so each checkpoint can be checked":n==="human-only"?"Ask the local user to confirm this decision":"Run sdd tdd-check --ticket "+t+" --input <snapshots.json> on the review assignment"});return w(e.open,g,{...f,outcome:"denied",reason:v,output:S}),S}let x={id:t,event:s,session:o,source:p,child:i,prompt:r,tool:a,token:l,max_bytes:m,format:c,start:g,log:f,automatic:k,ticketScoped:u,action:n,classification:d};return e.dispatch(x)}function M(e){if(e?.name==="call_mcp_tool"){let s=e.args;if(s?.ServerName!=="sdd_workspace")return null;let o=s.Arguments;if(typeof o=="string")try{o=JSON.parse(o)}catch{o=null}return{name:`mcp__sdd_workspace__${s.ToolName}`,input:o}}if(b.test(e?.name)||y.test(e?.name))return{name:e.name,input:e.args};let t="mcp_sdd_workspace_";return typeof e?.name!="string"||!e.name.startsWith(t)?null:{name:`mcp__sdd_workspace__${e.name.slice(t.length)}`,input:e.args}}function W(e,t,s,o){let p={harness:"antigravity",id:s?.conversationId},i=s?.hookEventName,r=(m,c)=>D(e,t,{event:m,session:p,...c},process.env.SDD_ASSIGNMENT_TOKEN,o,C);if(i==="SessionStart"||i==="PreInvocation"){let m=i==="SessionStart";return m&&!t?{}:!m&&!t&&(s.invocationNum!==0||!s.lastUserInput?.trim())?{}:m?r("session-start",{source:"startup"}):t?r("refresh"):r("prompt",{prompt:s.lastUserInput})}if(!["PreToolUse","PostToolUse"].includes(i))return{};let a=i==="PreToolUse";if(!a&&s.error)return{};let l=M(s.toolCall);return l?(l.cwd=s.toolCall?.args?.Cwd??s.toolCall?.args?.WorkingDirectory??s.cwd,r(a?"before-action":"after-action",{tool:l})):{}}function C(e){return e.denial?{decision:"deny",reason:e.denial}:e.context?{injectSteps:[{systemMessage:{systemMessage:JSON.stringify(_(e.context))}}]}:{}}function Q(e,t,{harness:s,event:o,max_bytes:p}){if(U.includes(s)||h("Unknown coding agent harness"),s==="antigravity")return W(e,t,O(10*1024*1024),p);let i=s==="copilot",r=O(i?10*1024*1024:65536),a=i?o:r?.hook_event_name,l=(i?$:I).get(a);i&&!l&&h("Unsupported Copilot hook event"),i&&l==="prompt"&&typeof r?.transformedPrompt!="string"&&h("Copilot prompt hook requires transformedPrompt");let m=i?r?.toolArgs:r?.tool_input;if(i&&typeof m=="string")try{m=JSON.parse(m)}catch{m=null}let c=i?r?.toolName:r?.tool_name,d=i&&c?.startsWith("sdd_workspace-")?`mcp__sdd_workspace__${c.slice(14)}`:c;return D(e,t,{event:l,session:{harness:s,id:i?r?.sessionId:r?.session_id},source:i&&r?.source==="new"?"startup":r?.source,child:r?.agent_id,prompt:r?.prompt??r?.transformedPrompt,tool:l==="before-action"||l==="after-action"?{name:d,input:m,cwd:r.cwd??r.workingDirectory}:void 0},process.env.SDD_ASSIGNMENT_TOKEN,p,n=>R(n,i,a,l,r))}function R(e,t,s,o,p){if(e?.denial)return t?{permissionDecision:"deny",permissionDecisionReason:e.denial}:{hookSpecificOutput:{hookEventName:s,permissionDecision:"deny",permissionDecisionReason:e.denial}};if(e?.context){let i=JSON.stringify(_(e.context));return t?o==="prompt"?{modifiedTransformedPrompt:`${p.transformedPrompt}

${i}`}:{additionalContext:i}:{hookSpecificOutput:{hookEventName:s,additionalContext:i}}}return e}export{j as a,L as b,U as c,Q as d};
