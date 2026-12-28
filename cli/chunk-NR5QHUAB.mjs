import {createRequire as makeRequire} from 'node:module'; const require=makeRequire(import.meta.url);
import{b as f}from"./chunk-3J26V5KL.mjs";import{f as x,i as _}from"./chunk-LD2LI4V5.mjs";var T=new Set(["json","help","quiet","cascade","dry_run","clear","reset","force"]),A=`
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
`.trim();function S(e){let t={_:[]};for(let n=0;n<e.length;n+=1){let r=e[n];if(!r.startsWith("--")){t._.push(r);continue}let d=r.slice(2).replaceAll("-","_");if(T.has(d)){t[d]=!0;continue}let i=e[n+1];(i===void 0||i.startsWith("--"))&&f(`missing value for ${r}`),t[d]=i,n+=1}return t}function J(e=0){console.log(A),process.exit(e)}import{readSync as E}from"node:fs";var w=/^(Edit|Write|MultiEdit|edit|create|write_file|replace_file_content|multi_replace_file_content|write_to_file|apply_patch)$/,y=/^(Bash|exec_command|shell|shell_command|bash|powershell|terminal|run_command|execute_command|local_shell)$/,D=new Map(Object.entries({start:"start-implementation",verify:"verify","request-review":"request-review",review:"deliver","add-commit":"deliver",pr:"deliver",pipeline:"deliver",close:"deliver",approve:"human-only","conflict-resolve":"human-only","planning-context":"planning","conflict-context":"conflict","conflict-assess":"conflict"}));function j(e,t){return e==="move"?t?.status==="in_progress"?"start-implementation":["in_review","closed"].includes(t?.status)?"deliver":null:e==="progress-log"?t?.step_status?"update-step":null:e==="update"&&(t?.specification!==void 0||t?.execution_plan!==void 0)?"write-plan":e==="local-review"?t?.status==="requested"?"request-review":"human-only":e==="agent-context"&&t?.role==="planning"?"planning":D.get(e)}function b({name:e,input:t}={}){let n="mcp__sdd_workspace__ticket_";if(typeof e=="string"&&e.startsWith(n)){let s=j(e.slice(n.length).replaceAll("_","-"),t);return s?{action:s,managed:!0}:null}if(w.test(e))return{action:"edit",managed:!0,external:!0,paths:e==="apply_patch"?Array.from(String(t?.patch??t?.input??t).matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm),c=>c[1]):[t?.file_path??t?.path??t?.TargetFile??t?.AbsolutePath]};if(!y.test(e))return null;let r=t?.command??t?.cmd??t?.CommandLine;if(typeof r!="string")return null;let d=r.match(/"[^"]*"|'[^']*'|&&|\|\||[;|\n]|>>?|[^\s"';|&>]+|&/g)??[];if(d.some(s=>["&&","||",";","|","&",`
`].includes(s))){let s=[],c=[];for(let k of[...d,";"]){if(!["&&","||",";","|","&",`
`].includes(k)){c.push(k);continue}c.length&&s.push(b({name:e,input:{command:c.join(" ")}})),c=[]}let h=s.find(Boolean);return h?{...h,managed:!1,reason:"compound-command"}:null}let i=d.map(s=>s.replace(/^(['"])(.*)\1$/,"$2"));for(;/^[A-Za-z_]\w*=/.test(i[0]);)i.shift();["pnpm","node","sh"].includes(i[0])&&i.shift(),["exec","run"].includes(i[0])&&i.shift();let o=i.shift()?.split(/[\\/]/).at(-1);if(o==="git")for(;i[0]?.startsWith("-");)["-C","-c","--git-dir","--work-tree","--namespace","--config-env"].includes(i.shift())&&i.shift();if(o==="git"&&["commit","push","merge"].includes(i[0])||o==="gh"&&i[0]==="pr"&&["create","merge"].includes(i[1]))return{action:"deliver",managed:!0,external:!0};let l=i.findIndex(s=>s===">"||s===">>");if(l>=0){let s=i[l].replace(/^>+/,"")||i[l+1];if(s!=="/dev/null")return{action:"edit",managed:!0,external:!0,paths:[s]};i.splice(l)}if(["rm","touch","tee","mkdir"].includes(o))return{action:"edit",managed:!0,external:!0,paths:i.filter(s=>!s.startsWith("-"))};if(!/(?:^|[\\/])sdd(?:\.mjs|\.sh)?$/.test(o))return null;i[0]==="ticket"&&i.shift();let u=i.shift();if(u==="tdd-check"){let s=i.flatMap(m=>m.startsWith("--")&&m.includes("=")?[m.slice(0,m.indexOf("=")),m.slice(m.indexOf("=")+1)]:[m]),c=s[s.indexOf("--ticket")+1];if(s.includes("--root")||!s.includes("--ticket")||!/^([1-9]\d*)$/.test(c))return{action:"run-tdd",managed:!1,reason:"standalone-tdd"};let h=m=>s.filter(v=>v===m).length===1,k=s[s.indexOf("--input")+1];return s.includes("--phase")&&(!h("--phase")||s[s.indexOf("--phase")+1]!=="red")||!h("--ticket")||!h("--input")||!k||k.startsWith("--")||!Number.isSafeInteger(Number(c))?{action:"run-tdd",managed:!1,reason:"invalid-tdd-arguments"}:{action:"run-tdd",ticketId:Number(c),managed:!0,...s.includes("--phase")&&{phase:"red"}}}let a;try{a=S(i)}catch{return null}let p=j(u,a);return p?{action:p,ticketId:Number(a._[0]),managed:!0,...p==="write-plan"&&{fields:a},...a.step&&{step:a.step},...a.assignment_token&&{token:a.assignment_token},...p==="deliver"&&{commit:a.commit_hash??a.head_commit}}:null}var P=new Map([["UserPromptSubmit","prompt"],["SessionStart","session-start"],["SessionEnd","session-end"],["SubagentStart","subagent-start"],["SubagentStop","subagent-stop"],["PreToolUse","before-action"],["PostToolUse","after-action"]]),I=new Map([["userPromptTransformed","prompt"],["sessionStart","session-start"],["sessionEnd","session-end"],["preToolUse","before-action"],["postToolUse","after-action"]]),U=["claude-code","codex","copilot","antigravity"];function N(e){let t=Buffer.alloc(e+1),n=0;for(;n<t.length;){let r=E(0,t,n,t.length-n,null);if(!r)break;n+=r}n===t.length&&f(`Native hook event exceeds ${e} bytes`);try{return JSON.parse(t.subarray(0,n).toString("utf8"))}catch{f("Native hook expects a JSON event on standard input")}}function O(e,t,{event:n,session:r,source:d,child:i,prompt:o,tool:l},u,a,p){let s=l&&b(l),c=s?.action,h=["planning","write-plan","conflict"].includes(c);if(!t&&n!=="prompt")if(h)t=s.ticketId??l.input?.id;else return n==="before-action"&&c?p({denial:"Use the local coordinator for human decisions and obtain a ticket assignment before managed actions"}):void 0;if(n||f("Unsupported native hook event"),l&&!c)return{};let k=performance.now(),m={source:r.harness,event:n,ticket:Number(t),action:c};if(l&&(s.managed&&!s.external&&(s.ticketId??l.input?.id)!==Number(t)||s.token!==void 0&&s.token!==u||Object.hasOwn(l.input??{},"assignment_token")&&l.input.assignment_token!==u)){let g=n==="before-action"?p({denial:"Tool ticket and assignment must match the SDD session"}):void 0;if(x(e.open,k,{...m,outcome:"denied",reason:"assignment-mismatch",output:g}),g)return g;f("Native tool observation does not match the SDD session assignment")}if(n==="before-action"&&(s?.managed===!1||c==="human-only")){let g=s.reason??c,q=p({denial:g==="compound-command"?"Run managed actions individually so each checkpoint can be checked":c==="human-only"?"Ask the local user to confirm this decision":"Run sdd tdd-check --ticket "+t+" --input <snapshots.json> on the review assignment"});return x(e.open,k,{...m,outcome:"denied",reason:g,output:q}),q}let v={id:t,event:n,session:r,source:d,child:i,prompt:o,tool:l,token:u,max_bytes:a,format:p,start:k,log:m,planning:h,action:c,classification:s};return e.dispatch(v)}function $(e){if(e?.name==="call_mcp_tool"){let n=e.args;if(n?.ServerName!=="sdd_workspace")return null;let r=n.Arguments;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}return{name:`mcp__sdd_workspace__${n.ToolName}`,input:r}}if(y.test(e?.name)||w.test(e?.name))return{name:e.name,input:e.args};let t="mcp_sdd_workspace_";return typeof e?.name!="string"||!e.name.startsWith(t)?null:{name:`mcp__sdd_workspace__${e.name.slice(t.length)}`,input:e.args}}function M(e,t,n,r){let d={harness:"antigravity",id:n?.conversationId},i=n?.hookEventName,o=(a,p)=>O(e,t,{event:a,session:d,...p},process.env.SDD_ASSIGNMENT_TOKEN,r,W);if(i==="SessionStart"||i==="PreInvocation"){let a=i==="SessionStart";return a&&!t?{}:!a&&!t&&(n.invocationNum!==0||!n.lastUserInput?.trim())?{}:a?o("session-start",{source:"startup"}):t?o("refresh"):o("prompt",{prompt:n.lastUserInput})}if(!["PreToolUse","PostToolUse"].includes(i))return{};let l=i==="PreToolUse";if(!l&&n.error)return{};let u=$(n.toolCall);return u?o(l?"before-action":"after-action",{tool:u}):{}}function W(e){return e.denial?{decision:"deny",reason:e.denial}:e.context?{injectSteps:[{systemMessage:{systemMessage:JSON.stringify(_(e.context))}}]}:{}}function Z(e,t,{harness:n,event:r,max_bytes:d}){if(U.includes(n)||f("Unknown coding agent harness"),n==="antigravity")return M(e,t,N(10*1024*1024),d);let i=n==="copilot",o=N(i?10*1024*1024:65536),l=i?r:o?.hook_event_name,u=(i?I:P).get(l);i&&!u&&f("Unsupported Copilot hook event"),i&&u==="prompt"&&typeof o?.transformedPrompt!="string"&&f("Copilot prompt hook requires transformedPrompt");let a=i?o?.toolArgs:o?.tool_input;if(i&&typeof a=="string")try{a=JSON.parse(a)}catch{a=null}let p=i?o?.toolName:o?.tool_name,s=i&&p?.startsWith("sdd_workspace-")?`mcp__sdd_workspace__${p.slice(14)}`:p;return O(e,t,{event:u,session:{harness:n,id:i?o?.sessionId:o?.session_id},source:i&&o?.source==="new"?"startup":o?.source,child:o?.agent_id,prompt:o?.prompt,tool:u==="before-action"||u==="after-action"?{name:s,input:a}:void 0},process.env.SDD_ASSIGNMENT_TOKEN,d,c=>C(c,i,l,u,o))}function C(e,t,n,r,d){if(e?.denial)return t?{permissionDecision:"deny",permissionDecisionReason:e.denial}:{hookSpecificOutput:{hookEventName:n,permissionDecision:"deny",permissionDecisionReason:e.denial}};if(e?.context){let i=JSON.stringify(_(e.context));return t?r==="prompt"?{modifiedTransformedPrompt:`${d.transformedPrompt}

${i}`}:{additionalContext:i}:{hookSpecificOutput:{hookEventName:n,additionalContext:i}}}return e}export{S as a,J as b,U as c,Z as d};
