"use strict";(Array.isArray(globalThis.webpackChunk_strudel_science_docs)?globalThis.webpackChunk_strudel_science_docs:globalThis.webpackChunk_strudel_science_docs=[]).push([[8430],{1850(e,r,t){t.r(r),t.d(r,{assets:()=>X,contentTitle:()=>F,default:()=>G,frontMatter:()=>O,metadata:()=>a,toc:()=>J});const a=JSON.parse('{"id":"components/linear-meter","title":"LinearMeter","description":"Segmented horizontal progress meter built with MUI Box and Stack.","source":"@site/docs/components/linear-meter.mdx","sourceDirName":"components","slug":"/components/linear-meter","permalink":"/strudel-kit/docs/components/linear-meter","draft":false,"unlisted":false,"editUrl":"https://github.com/strudel-science/strudel-kit/tree/main/docs/docs/components/linear-meter.mdx","tags":[],"version":"current","frontMatter":{"title":"LinearMeter"},"sidebar":"mainSidebar","previous":{"title":"Layout","permalink":"/strudel-kit/docs/components/layout"},"next":{"title":"LinkCard","permalink":"/strudel-kit/docs/components/link-card"}}');var n=t(4848),o=t(8453),i=t(901),s=t(7733),l=t(8587),d=t(8168),c=t(6540),u=t(4164),m=t(4111),f=t(7437),b=t(771),h=t(3788),p=t(8466),g=t(4338),v=t(3541),x=t(7553),A=t(7245);function y(e){return(0,A.Ay)("MuiLinearProgress",e)}const k=(0,x.A)("MuiLinearProgress",["root","colorPrimary","colorSecondary","determinate","indeterminate","buffer","query","dashed","dashedColorPrimary","dashedColorSecondary","bar","barColorPrimary","barColorSecondary","bar1Indeterminate","bar1Determinate","bar1Buffer","bar2Indeterminate","bar2Buffer"]),C=["className","color","value","valueBuffer","variant"];let w,j,M,S,B,L,$=e=>e;const I=(0,f.i7)(w||(w=$`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`)),N=(0,f.i7)(j||(j=$`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`)),P=(0,f.i7)(M||(M=$`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`)),R=(e,r)=>"inherit"===r?"currentColor":e.vars?e.vars.palette.LinearProgress[`${r}Bg`]:"light"===e.palette.mode?(0,b.a)(e.palette[r].main,.62):(0,b.e$)(e.palette[r].main,.5),_=(0,g.Ay)("span",{name:"MuiLinearProgress",slot:"Root",overridesResolver:(e,r)=>{const{ownerState:t}=e;return[r.root,r[`color${(0,p.A)(t.color)}`],r[t.variant]]}})(({ownerState:e,theme:r})=>(0,d.A)({position:"relative",overflow:"hidden",display:"block",height:4,zIndex:0,"@media print":{colorAdjust:"exact"},backgroundColor:R(r,e.color)},"inherit"===e.color&&"buffer"!==e.variant&&{backgroundColor:"none","&::before":{content:'""',position:"absolute",left:0,top:0,right:0,bottom:0,backgroundColor:"currentColor",opacity:.3}},"buffer"===e.variant&&{backgroundColor:"transparent"},"query"===e.variant&&{transform:"rotate(180deg)"})),q=(0,g.Ay)("span",{name:"MuiLinearProgress",slot:"Dashed",overridesResolver:(e,r)=>{const{ownerState:t}=e;return[r.dashed,r[`dashedColor${(0,p.A)(t.color)}`]]}})(({ownerState:e,theme:r})=>{const t=R(r,e.color);return(0,d.A)({position:"absolute",marginTop:0,height:"100%",width:"100%"},"inherit"===e.color&&{opacity:.3},{backgroundImage:`radial-gradient(${t} 0%, ${t} 16%, transparent 42%)`,backgroundSize:"10px 10px",backgroundPosition:"0 -23px"})},(0,f.AH)(S||(S=$`
    animation: ${0} 3s infinite linear;
  `),P)),T=(0,g.Ay)("span",{name:"MuiLinearProgress",slot:"Bar1",overridesResolver:(e,r)=>{const{ownerState:t}=e;return[r.bar,r[`barColor${(0,p.A)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&r.bar1Indeterminate,"determinate"===t.variant&&r.bar1Determinate,"buffer"===t.variant&&r.bar1Buffer]}})(({ownerState:e,theme:r})=>(0,d.A)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left",backgroundColor:"inherit"===e.color?"currentColor":(r.vars||r).palette[e.color].main},"determinate"===e.variant&&{transition:"transform .4s linear"},"buffer"===e.variant&&{zIndex:1,transition:"transform .4s linear"}),({ownerState:e})=>("indeterminate"===e.variant||"query"===e.variant)&&(0,f.AH)(B||(B=$`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    `),I)),z=(0,g.Ay)("span",{name:"MuiLinearProgress",slot:"Bar2",overridesResolver:(e,r)=>{const{ownerState:t}=e;return[r.bar,r[`barColor${(0,p.A)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&r.bar2Indeterminate,"buffer"===t.variant&&r.bar2Buffer]}})(({ownerState:e,theme:r})=>(0,d.A)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left"},"buffer"!==e.variant&&{backgroundColor:"inherit"===e.color?"currentColor":(r.vars||r).palette[e.color].main},"inherit"===e.color&&{opacity:.3},"buffer"===e.variant&&{backgroundColor:R(r,e.color),transition:"transform .4s linear"}),({ownerState:e})=>("indeterminate"===e.variant||"query"===e.variant)&&(0,f.AH)(L||(L=$`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
    `),N)),D=c.forwardRef(function(e,r){const t=(0,v.A)({props:e,name:"MuiLinearProgress"}),{className:a,color:o="primary",value:i,valueBuffer:s,variant:c="indeterminate"}=t,f=(0,l.A)(t,C),b=(0,d.A)({},t,{color:o,variant:c}),g=(e=>{const{classes:r,variant:t,color:a}=e,n={root:["root",`color${(0,p.A)(a)}`,t],dashed:["dashed",`dashedColor${(0,p.A)(a)}`],bar1:["bar",`barColor${(0,p.A)(a)}`,("indeterminate"===t||"query"===t)&&"bar1Indeterminate","determinate"===t&&"bar1Determinate","buffer"===t&&"bar1Buffer"],bar2:["bar","buffer"!==t&&`barColor${(0,p.A)(a)}`,"buffer"===t&&`color${(0,p.A)(a)}`,("indeterminate"===t||"query"===t)&&"bar2Indeterminate","buffer"===t&&"bar2Buffer"]};return(0,m.A)(n,y,r)})(b),x=(0,h.I)(),A={},k={bar1:{},bar2:{}};if("determinate"===c||"buffer"===c)if(void 0!==i){A["aria-valuenow"]=Math.round(i),A["aria-valuemin"]=0,A["aria-valuemax"]=100;let e=i-100;x&&(e=-e),k.bar1.transform=`translateX(${e}%)`}else 0;if("buffer"===c)if(void 0!==s){let e=(s||0)-100;x&&(e=-e),k.bar2.transform=`translateX(${e}%)`}else 0;return(0,n.jsxs)(_,(0,d.A)({className:(0,u.A)(g.root,a),ownerState:b,role:"progressbar"},A,{ref:r},f,{children:["buffer"===c?(0,n.jsx)(q,{className:g.dashed,ownerState:b}):null,(0,n.jsx)(T,{className:g.bar1,ownerState:b,style:k.bar1}),"determinate"===c?null:(0,n.jsx)(z,{className:g.bar2,ownerState:b,style:k.bar2})]}))}),U=e=>(0,n.jsx)(D,{variant:"determinate",sx:{height:10,borderRadius:5,[`&.${k.colorPrimary}`]:{backgroundColor:"grey.900"},[`& .${k.bar}`]:{borderRadius:5,backgroundColor:"success.light"}},...e});function H(){return(0,n.jsx)(s.A,{sx:{width:"200px"},children:(0,n.jsx)(U,{value:75})})}const O={title:"LinearMeter"},F="LinearMeter",X={},J=[{value:"Installation",id:"installation",level:2},{value:"Basic Usage",id:"basic-usage",level:2}];function E(e){const r={code:"code",h1:"h1",h2:"h2",header:"header",p:"p",pre:"pre",...(0,o.R)(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.header,{children:(0,n.jsx)(r.h1,{id:"linearmeter",children:"LinearMeter"})}),"\n",(0,n.jsx)(r.p,{children:"Segmented horizontal progress meter built with MUI Box and Stack."}),"\n",(0,n.jsx)(r.h2,{id:"installation",children:"Installation"}),"\n",(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:"npx shadcn@latest add @strudel/linear-meter\n"})}),"\n",(0,n.jsx)(r.h2,{id:"basic-usage",children:"Basic Usage"}),"\n",(0,n.jsx)(i.A,{code:"import { Box } from '@mui/material';\nimport { LinearMeter } from '@/components/LinearMeter';\n\nexport default function LinearMeterBasic() {\n  return (\n    <Box sx={{ width: '200px' }}>\n      <LinearMeter value={75} />\n    </Box>\n  );\n}\n",title:"LinearMeterBasic.tsx",children:(0,n.jsx)(H,{})})]})}function G(e={}){const{wrapper:r}={...(0,o.R)(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(E,{...e})}):E(e)}},7733(e,r,t){t.d(r,{A:()=>x});var a=t(8168),n=t(8587),o=t(6540),i=t(4164),s=t(1311),l=t(3571),d=t(9599),c=t(2858),u=t(4848);const m=["className","component"];var f=t(2067),b=t(8594),h=t(8312);const p=(0,t(7553).A)("MuiBox",["root"]),g=(0,b.A)(),v=function(e={}){const{themeId:r,defaultTheme:t,defaultClassName:f="MuiBox-root",generateClassName:b}=e,h=(0,s.default)("div",{shouldForwardProp:e=>"theme"!==e&&"sx"!==e&&"as"!==e})(l.A);return o.forwardRef(function(e,o){const s=(0,c.A)(t),l=(0,d.A)(e),{className:p,component:g="div"}=l,v=(0,n.A)(l,m);return(0,u.jsx)(h,(0,a.A)({as:g,ref:o,className:(0,i.A)(p,b?b(f):f),theme:r&&s[r]||s},v))})}({themeId:h.A,defaultTheme:g,defaultClassName:p.root,generateClassName:f.A.generate}),x=v},8466(e,r,t){const a=t(8659).A;t.d(r,["A",0,a])},901(e,r,t){t.d(r,{A:()=>s});t(6540);var a=t(6151),n=t.n(a),o=t(7733),i=t(4848);function s({children:e,code:r,title:t,language:a="tsx"}){return(0,i.jsxs)(o.A,{sx:{border:1,borderColor:"divider",borderRadius:1,bgcolor:"background.paper"},children:[(0,i.jsx)(o.A,{sx:{display:"flex",alignItems:"center",justifyContent:"center",p:4,minHeight:160},children:e}),(0,i.jsx)(o.A,{sx:{borderTop:1,borderColor:"divider","& > div":{borderRadius:0,marginBottom:0}},children:(0,i.jsx)(n(),{language:a,title:t,children:r.trim()})})]})}}}]);