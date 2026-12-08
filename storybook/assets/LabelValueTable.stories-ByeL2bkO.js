import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as u}from"./iframe-DmFhoOBC.js";import{a as f,g as y,u as T,c as v,d as h,s as g,m as V}from"./DefaultPropsProvider-BlaG8mGN.js";import{T as M,a as S,b as x}from"./TableCell-CuVbU7wE.js";import"./preload-helper-PPVm8Dsz.js";function O(e){return f("MuiTable",e)}y("MuiTable",["root","stickyHeader"]);const k=e=>{const{classes:a,stickyHeader:o}=e;return h({root:["root",o&&"stickyHeader"]},O,a)},$=g("table",{name:"MuiTable",slot:"Root",overridesResolver:(e,a)=>{const{ownerState:o}=e;return[a.root,o.stickyHeader&&a.stickyHeader]}})(V(({theme:e})=>({display:"table",width:"100%",borderCollapse:"collapse",borderSpacing:0,"& caption":{...e.typography.body2,padding:e.spacing(2),color:(e.vars||e).palette.text.secondary,textAlign:"left",captionSide:"bottom"},variants:[{props:({ownerState:a})=>a.stickyHeader,style:{borderCollapse:"separate"}}]}))),w="table",N=u.forwardRef(function(a,o){const l=T({props:a,name:"MuiTable"}),{className:r,component:s=w,padding:n="normal",size:i="medium",stickyHeader:c=!1,...b}=l,d={...l,component:s,padding:n,size:i,stickyHeader:c},m=k(d),B=u.useMemo(()=>({padding:n,size:i,stickyHeader:c}),[n,i,c]);return t.jsx(M.Provider,{value:B,children:t.jsx($,{as:s,role:s===w?null:"table",ref:o,className:v(m.root,r),ownerState:d,...b})})});function G(e){return f("MuiTableBody",e)}y("MuiTableBody",["root"]);const U=e=>{const{classes:a}=e;return h({root:["root"]},G,a)},_=g("tbody",{name:"MuiTableBody",slot:"Root"})({display:"table-row-group"}),H={variant:"body"},C="tbody",P=u.forwardRef(function(a,o){const l=T({props:a,name:"MuiTableBody"}),{className:r,component:s=C,...n}=l,i={...l,component:s},c=U(i);return t.jsx(S.Provider,{value:H,children:t.jsx(_,{className:v(c.root,r),as:s,ref:o,role:s===C?null:"rowgroup",ownerState:i,...n})})});function A(e){return f("MuiTableRow",e)}const L=y("MuiTableRow",["root","selected","hover","head","footer"]),E=e=>{const{classes:a,selected:o,hover:l,head:r,footer:s}=e;return h({root:["root",o&&"selected",l&&"hover",r&&"head",s&&"footer"]},A,a)},I=g("tr",{name:"MuiTableRow",slot:"Root",overridesResolver:(e,a)=>{const{ownerState:o}=e;return[a.root,o.head&&a.head,o.footer&&a.footer]}})(V(({theme:e})=>({color:"inherit",display:"table-row",verticalAlign:"middle",outline:0,[`&.${L.hover}:hover`]:{backgroundColor:(e.vars||e).palette.action.hover},[`&.${L.selected}`]:{backgroundColor:e.alpha((e.vars||e).palette.primary.main,(e.vars||e).palette.action.selectedOpacity),"&:hover":{backgroundColor:e.alpha((e.vars||e).palette.primary.main,`${(e.vars||e).palette.action.selectedOpacity} + ${(e.vars||e).palette.action.hoverOpacity}`)}}}))),R="tr",q=u.forwardRef(function(a,o){const l=T({props:a,name:"MuiTableRow"}),{className:r,component:s=R,hover:n=!1,selected:i=!1,...c}=l,b=u.useContext(S),d={...l,component:s,hover:n,selected:i,head:b&&b.variant==="head",footer:b&&b.variant==="footer"},m=E(d);return t.jsx(I,{as:s,ref:o,className:v(m.root,r),role:s===R?null:"row",ownerState:d,...c})}),p=({rows:e,labelWidth:a=150,...o})=>t.jsx(N,{size:"small","aria-label":"label value table",...o,children:t.jsx(P,{children:e?.map((l,r)=>t.jsxs(q,{sx:{border:0},children:[t.jsx(x,{width:a,component:"th",scope:"row",sx:{border:0,color:"grey.900",pl:0},children:l.label}),t.jsx(x,{align:"left",sx:{border:0,pl:0},children:l.value})]},`${l.label}-${r}`))})});p.__docgenInfo={description:`Component for displaying a flat list of label-value pairs
in a two column table.`,methods:[],displayName:"LabelValueTable",props:{rows:{required:!1,tsType:{name:"Array",elements:[{name:"LabelValuePair"}],raw:"LabelValuePair[]"},description:""},labelWidth:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"150",computed:!1}}},composes:["TableProps"]};function j(){return t.jsx(p,{rows:[{label:"Gene Symbol",value:"LOC100737821"},{label:"Gene type",value:"protein coding"},{label:"Organism",value:"Sus scrofa"}]})}j.__docgenInfo={description:"",methods:[],displayName:"LabelValueTableBasic"};const z=`import { LabelValueTable } from '@/components/LabelValueTable';

export default function LabelValueTableBasic() {
  return (
    <LabelValueTable
      rows={[
        { label: 'Gene Symbol', value: 'LOC100737821' },
        { label: 'Gene type', value: 'protein coding' },
        { label: 'Organism', value: 'Sus scrofa' },
      ]}
    />
  );
}
`;function W(){return t.jsx(p,{rows:[{label:"Gene Symbol",value:"LOC100737821"},{label:"Gene type",value:"protein coding"},{label:"Organism",value:"Sus scrofa"}],labelWidth:200})}W.__docgenInfo={description:"",methods:[],displayName:"LabelValueTableWithLabelWidth"};const D=`import { LabelValueTable } from '@/components/LabelValueTable';

export default function LabelValueTableWithLabelWidth() {
  return (
    <LabelValueTable
      rows={[
        { label: 'Gene Symbol', value: 'LOC100737821' },
        { label: 'Gene type', value: 'protein coding' },
        { label: 'Organism', value: 'Sus scrofa' },
      ]}
      labelWidth={200}
    />
  );
}
`,Y={title:"Components/LabelValueTable",component:p,parameters:{layout:"centered"},tags:["autodocs"]},Z={render:()=>t.jsx(j,{}),parameters:{docs:{source:{code:z}}}},ee={render:()=>t.jsx(W,{}),parameters:{docs:{source:{code:D}}}},ae=["Basic","WithLabelWidth"];export{Z as Basic,ee as WithLabelWidth,ae as __namedExportsOrder,Y as default};
