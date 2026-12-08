import{j as o}from"./jsx-runtime-u17CrQMm.js";import{F as de,a as ne,b as U,u as Pe}from"./FilterField-CvJ8Bb9D.js";import{B as Ae,c as Te}from"./ButtonBase-GHml5ei5.js";import{r as u,R as ae}from"./iframe-DmFhoOBC.js";import{h as Ie}from"./strudel-utils-DAUAx4Fn.js";import{a as J,g as Q,u as Y,K as je,c as _,d as Z,s as C,m as $}from"./DefaultPropsProvider-BlaG8mGN.js";import{c as Ee,u as y}from"./useSlot-DT_eZ2d4.js";import{u as Me}from"./useControlled-Dnv99PDA.js";import{T as Ne,u as Ge,g as le,a as We}from"./Popover-BVQrlfYs.js";import{u as $e}from"./mergeSlotProps-BgLKeyON.js";import{S as ce,C as ze}from"./Stack-D383d-sJ.js";import{T as ke}from"./Typography-CwjbpPEU.js";import"./Box-C9CqInMC.js";import"./extendSxProp-BdMvd_jO.js";import"./TextField-VQDKl8af.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./emotion-react.browser.esm-DpoO6OIK.js";import"./FormControlLabel-C6Vfsm1L.js";import"./index-BrL8FCk7.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-ZpSSv9V-.js";import"./isFocusVisible-B8k4qzLc.js";import"./CheckboxList-DFy3Aubq.js";import"./RangeSlider-CjF8Vh3X.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BebGjHx2.js";import"./index-CUMoUHmO.js";function De(e){return J("MuiCollapse",e)}Q("MuiCollapse",["root","horizontal","vertical","entered","hidden","wrapper","wrapperInner"]);const Be=e=>{const{orientation:t,classes:r}=e,i={root:["root",`${t}`],entered:["entered"],hidden:["hidden"],wrapper:["wrapper",`${t}`],wrapperInner:["wrapperInner",`${t}`]};return Z(i,De,r)},Ve=C("div",{name:"MuiCollapse",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:r}=e;return[t.root,t[r.orientation],r.state==="entered"&&t.entered,r.state==="exited"&&!r.in&&r.collapsedSize==="0px"&&t.hidden]}})($(({theme:e})=>({height:0,overflow:"hidden",transition:e.transitions.create("height"),variants:[{props:{orientation:"horizontal"},style:{height:"auto",width:0,transition:e.transitions.create("width")}},{props:{state:"entered"},style:{height:"auto",overflow:"visible"}},{props:{state:"entered",orientation:"horizontal"},style:{width:"auto"}},{props:({ownerState:t})=>t.state==="exited"&&!t.in&&t.collapsedSize==="0px",style:{visibility:"hidden"}}]}))),Le=C("div",{name:"MuiCollapse",slot:"Wrapper"})({display:"flex",width:"100%",variants:[{props:{orientation:"horizontal"},style:{width:"auto",height:"100%"}}]}),Ue=C("div",{name:"MuiCollapse",slot:"WrapperInner"})({width:"100%",variants:[{props:{orientation:"horizontal"},style:{width:"auto",height:"100%"}}]}),oe=u.forwardRef(function(t,r){const i=Y({props:t,name:"MuiCollapse"}),{addEndListener:s,children:p,className:l,collapsedSize:c="0px",component:d,easing:v,in:h,onEnter:E,onEntered:M,onEntering:z,onExit:N,onExited:k,onExiting:D,orientation:a="vertical",slots:F={},slotProps:I={},style:S,timeout:m=je.standard,TransitionComponent:H=Ne,...w}=i,f={...i,orientation:a,collapsedSize:c},R=Be(f),b=Ge(),P=Ee(),A=u.useRef(null),q=u.useRef(),B=typeof c=="number"?`${c}px`:c,G=a==="horizontal",W=G?"width":"height",V=u.useRef(null),ee=$e(r,V),j=n=>x=>{if(n){const g=V.current;x===void 0?n(g):n(g,x)}},O=()=>A.current?A.current[G?"clientWidth":"clientHeight"]:0,fe=j((n,x)=>{A.current&&G&&(A.current.style.position="absolute"),n.style[W]=B,E&&E(n,x)}),xe=j((n,x)=>{const g=O();A.current&&G&&(A.current.style.position="");const{duration:T,easing:K}=le({style:S,timeout:m,easing:v},{mode:"enter"});if(m==="auto"){const se=b.transitions.getAutoHeightDuration(g);n.style.transitionDuration=`${se}ms`,q.current=se}else n.style.transitionDuration=typeof T=="string"?T:`${T}ms`;n.style[W]=`${g}px`,n.style.transitionTimingFunction=K,z&&z(n,x)}),ge=j((n,x)=>{n.style[W]="auto",M&&M(n,x)}),he=j(n=>{n.style[W]=`${O()}px`,N&&N(n)}),be=j(k),ye=j(n=>{const x=O(),{duration:g,easing:T}=le({style:S,timeout:m,easing:v},{mode:"exit"});if(m==="auto"){const K=b.transitions.getAutoHeightDuration(x);n.style.transitionDuration=`${K}ms`,q.current=K}else n.style.transitionDuration=typeof g=="string"?g:`${g}ms`;n.style[W]=B,n.style.transitionTimingFunction=T,D&&D(n)}),Ce=n=>{m==="auto"&&P.start(q.current||0,n),s&&s(V.current,n)},te={slots:F,slotProps:I,component:d},[ve,ie]=y("root",{ref:ee,className:_(R.root,l),elementType:Ve,externalForwardedProps:te,ownerState:f,additionalProps:{style:{[G?"minWidth":"minHeight"]:B,...S}}}),[Fe,Se]=y("wrapper",{ref:A,className:R.wrapper,elementType:Le,externalForwardedProps:te,ownerState:f}),[we,Re]=y("wrapperInner",{className:R.wrapperInner,elementType:Ue,externalForwardedProps:te,ownerState:f});return o.jsx(H,{in:h,onEnter:fe,onEntered:ge,onEntering:xe,onExit:he,onExited:be,onExiting:ye,addEndListener:Ce,nodeRef:V,timeout:m==="auto"?null:m,...w,children:(n,{ownerState:x,...g})=>{const T={...f,state:n};return o.jsx(ve,{...ie,className:_(ie.className,{entered:R.entered,exited:!h&&B==="0px"&&R.hidden}[n]),ownerState:T,...g,children:o.jsx(Fe,{...Se,ownerState:T,children:o.jsx(we,{...Re,ownerState:T,children:p})})})}})});oe&&(oe.muiSupportAuto=!0);const pe=u.createContext({});function _e(e){return J("MuiAccordion",e)}const X=Q("MuiAccordion",["root","heading","rounded","expanded","disabled","gutters","region"]),He=e=>{const{classes:t,square:r,expanded:i,disabled:s,disableGutters:p}=e;return Z({root:["root",!r&&"rounded",i&&"expanded",s&&"disabled",!p&&"gutters"],heading:["heading"],region:["region"]},_e,t)},qe=C(We,{name:"MuiAccordion",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:r}=e;return[{[`& .${X.region}`]:t.region},t.root,!r.square&&t.rounded,!r.disableGutters&&t.gutters]}})($(({theme:e})=>{const t={duration:e.transitions.duration.shortest};return{position:"relative",transition:e.transitions.create(["margin"],t),overflowAnchor:"none","&::before":{position:"absolute",left:0,top:-1,right:0,height:1,content:'""',opacity:1,backgroundColor:(e.vars||e).palette.divider,transition:e.transitions.create(["opacity","background-color"],t)},"&:first-of-type":{"&::before":{display:"none"}},[`&.${X.expanded}`]:{"&::before":{opacity:0},"&:first-of-type":{marginTop:0},"&:last-of-type":{marginBottom:0},"& + &":{"&::before":{display:"none"}}},[`&.${X.disabled}`]:{backgroundColor:(e.vars||e).palette.action.disabledBackground}}}),$(({theme:e})=>({variants:[{props:t=>!t.square,style:{borderRadius:0,"&:first-of-type":{borderTopLeftRadius:(e.vars||e).shape.borderRadius,borderTopRightRadius:(e.vars||e).shape.borderRadius},"&:last-of-type":{borderBottomLeftRadius:(e.vars||e).shape.borderRadius,borderBottomRightRadius:(e.vars||e).shape.borderRadius,"@supports (-ms-ime-align: auto)":{borderBottomLeftRadius:0,borderBottomRightRadius:0}}}},{props:t=>!t.disableGutters,style:{[`&.${X.expanded}`]:{margin:"16px 0"}}}]}))),Oe=C("h3",{name:"MuiAccordion",slot:"Heading"})({all:"unset"}),Ke=C("div",{name:"MuiAccordion",slot:"Region"})({}),Xe=u.forwardRef(function(t,r){const i=Y({props:t,name:"MuiAccordion"}),{children:s,className:p,defaultExpanded:l=!1,disabled:c=!1,disableGutters:d=!1,expanded:v,onChange:h,square:E=!1,slots:M={},slotProps:z={},TransitionComponent:N,TransitionProps:k,...D}=i,[a,F]=Me({controlled:v,default:l,name:"Accordion",state:"expanded"}),I=u.useCallback(O=>{F(!a),h&&h(O,!a)},[a,h,F]),[S,...m]=u.Children.toArray(s),H=u.useMemo(()=>({expanded:a,disabled:c,disableGutters:d,toggle:I}),[a,c,d,I]),w={...i,square:E,disabled:c,disableGutters:d,expanded:a},f=He(w),R={transition:N,...M},b={transition:k,...z},P={slots:R,slotProps:b},[A,q]=y("root",{elementType:qe,externalForwardedProps:{...P,...D},className:_(f.root,p),shouldForwardComponentProp:!0,ownerState:w,ref:r,additionalProps:{square:E}}),[B,G]=y("heading",{elementType:Oe,externalForwardedProps:P,className:f.heading,ownerState:w}),[W,V]=y("transition",{elementType:oe,externalForwardedProps:P,ownerState:w}),[ee,j]=y("region",{elementType:Ke,externalForwardedProps:P,ownerState:w,className:f.region,additionalProps:{"aria-labelledby":S.props.id,id:S.props["aria-controls"],role:"region"}});return o.jsxs(A,{...q,children:[o.jsx(B,{...G,children:o.jsx(pe.Provider,{value:H,children:S})}),o.jsx(W,{in:a,timeout:"auto",...V,children:o.jsx(ee,{...j,children:m})})]})});function Je(e){return J("MuiAccordionDetails",e)}Q("MuiAccordionDetails",["root"]);const Qe=e=>{const{classes:t}=e;return Z({root:["root"]},Je,t)},Ye=C("div",{name:"MuiAccordionDetails",slot:"Root"})($(({theme:e})=>({padding:e.spacing(1,2,2)}))),Ze=u.forwardRef(function(t,r){const i=Y({props:t,name:"MuiAccordionDetails"}),{className:s,...p}=i,l=i,c=Qe(l);return o.jsx(Ye,{className:_(c.root,s),ref:r,ownerState:l,...p})});function et(e){return J("MuiAccordionSummary",e)}const L=Q("MuiAccordionSummary",["root","expanded","focusVisible","disabled","gutters","contentGutters","content","expandIconWrapper"]),tt=e=>{const{classes:t,expanded:r,disabled:i,disableGutters:s}=e;return Z({root:["root",r&&"expanded",i&&"disabled",!s&&"gutters"],focusVisible:["focusVisible"],content:["content",r&&"expanded",!s&&"contentGutters"],expandIconWrapper:["expandIconWrapper",r&&"expanded"]},et,t)},ot=C(Ae,{name:"MuiAccordionSummary",slot:"Root"})($(({theme:e})=>{const t={duration:e.transitions.duration.shortest};return{display:"flex",width:"100%",minHeight:48,padding:e.spacing(0,2),transition:e.transitions.create(["min-height","background-color"],t),[`&.${L.focusVisible}`]:{backgroundColor:(e.vars||e).palette.action.focus},[`&.${L.disabled}`]:{opacity:(e.vars||e).palette.action.disabledOpacity},[`&:hover:not(.${L.disabled})`]:{cursor:"pointer"},variants:[{props:r=>!r.disableGutters,style:{[`&.${L.expanded}`]:{minHeight:64}}}]}})),rt=C("span",{name:"MuiAccordionSummary",slot:"Content"})($(({theme:e})=>({display:"flex",textAlign:"start",flexGrow:1,margin:"12px 0",variants:[{props:t=>!t.disableGutters,style:{transition:e.transitions.create(["margin"],{duration:e.transitions.duration.shortest}),[`&.${L.expanded}`]:{margin:"20px 0"}}}]}))),nt=C("span",{name:"MuiAccordionSummary",slot:"ExpandIconWrapper"})($(({theme:e})=>({display:"flex",color:(e.vars||e).palette.action.active,transform:"rotate(0deg)",transition:e.transitions.create("transform",{duration:e.transitions.duration.shortest}),[`&.${L.expanded}`]:{transform:"rotate(180deg)"}}))),it=u.forwardRef(function(t,r){const i=Y({props:t,name:"MuiAccordionSummary"}),{children:s,className:p,expandIcon:l,focusVisibleClassName:c,onClick:d,slots:v,slotProps:h,...E}=i,{disabled:M=!1,disableGutters:z,expanded:N,toggle:k}=u.useContext(pe),D=b=>{k&&k(b),d&&d(b)},a={...i,expanded:N,disabled:M,disableGutters:z},F=tt(a),I={slots:v,slotProps:h},[S,m]=y("root",{ref:r,shouldForwardComponentProp:!0,className:_(F.root,p),elementType:ot,externalForwardedProps:{...I,...E},ownerState:a,additionalProps:{focusRipple:!1,disableRipple:!0,disabled:M,"aria-expanded":N,focusVisibleClassName:_(F.focusVisible,c)},getSlotProps:b=>({...b,onClick:P=>{b.onClick?.(P),D(P)}})}),[H,w]=y("content",{className:F.content,elementType:rt,externalForwardedProps:I,ownerState:a}),[f,R]=y("expandIconWrapper",{className:F.expandIconWrapper,elementType:nt,externalForwardedProps:I,ownerState:a});return o.jsxs(S,{...m,children:[o.jsx(H,{...w,children:s}),l&&o.jsx(f,{...R,children:l})]})});function ue(){return o.jsx(de,{children:o.jsxs(ne,{grouped:!1,children:[o.jsx(U,{field:"name",label:"Name",operator:"contains",filterComponent:"TextField"}),o.jsx(U,{field:"status",label:"Status",operator:"contains-one-of",filterComponent:"CheckboxList",filterProps:{options:[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"},{label:"Pending",value:"pending"}]}}),o.jsx(U,{field:"volume",label:"Volume",tooltip:"Volume calculated by workflow",units:"mL",operator:"between-inclusive",filterComponent:"RangeSlider",filterProps:{min:0,max:1e3}})]})})}ue.__docgenInfo={description:"",methods:[],displayName:"FiltersBasic"};const st=`import { Filters } from '@/components/Filters';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';

export default function FiltersBasic() {
  return (
    <FilterContext>
      <Filters grouped={false}>
        <FilterField
          field="name"
          label="Name"
          operator="contains"
          filterComponent="TextField"
        />
        <FilterField
          field="status"
          label="Status"
          operator="contains-one-of"
          filterComponent="CheckboxList"
          filterProps={{
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Pending', value: 'pending' },
            ],
          }}
        />
        <FilterField
          field="volume"
          label="Volume"
          tooltip="Volume calculated by workflow"
          units="mL"
          operator="between-inclusive"
          filterComponent="RangeSlider"
          filterProps={{
            min: 0,
            max: 1000,
          }}
        />
      </Filters>
    </FilterContext>
  );
}
`,at=Te(o.jsx("path",{d:"M6.23 20.23 8 22l10-10L8 2 6.23 3.77 14.46 12z"})),re=({label:e,groupId:t,children:r})=>{const{activeFilters:i,expandedGroup:s,dispatch:p}=Pe();let l=0;ae.Children.forEach(r,d=>{if(ae.isValidElement(d)&&d.props.field&&Ie(i.find(v=>v.field===d.props.field)))return l++});const c=d=>(v,h)=>{p({type:"SET_EXPANDED_GROUP",payload:h?d:!1})};return o.jsxs(Xe,{disableGutters:!0,elevation:0,expanded:s===t,onChange:c(t),sx:{borderTop:"1px solid",borderTopColor:"grey.300","&:first-of-type":{borderTop:"none"},"&::before":{display:"none"}},children:[o.jsx(it,{expandIcon:o.jsx(at,{}),"aria-controls":"panel1d-content",id:"panel1d-header",sx:{flexDirection:"row-reverse","& .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root":{fontSize:"1rem"},"& .MuiAccordionSummary-expandIconWrapper.Mui-expanded":{transform:"rotate(90deg)"},"& .MuiAccordionSummary-content":{marginLeft:1,marginTop:2,marginBottom:2}},children:o.jsxs(ce,{direction:"row",spacing:2,alignItems:"center",children:[o.jsx(ke,{fontSize:"large",children:e}),l>0&&o.jsx(ze,{label:`${l} active`,color:"primary",size:"small"})]})}),o.jsx(Ze,{children:o.jsx(ce,{spacing:2,children:r})})]})};re.__docgenInfo={description:"",methods:[],displayName:"FilterGroup",props:{label:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},groupId:{required:!0,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};function me(){return o.jsx(de,{children:o.jsxs(ne,{grouped:!1,children:[o.jsxs(re,{label:"Basic Info",groupId:"basic-info",children:[o.jsx(U,{field:"name",label:"Name",operator:"contains",filterComponent:"TextField"}),o.jsx(U,{field:"status",label:"Status",operator:"contains-one-of",filterComponent:"CheckboxList",filterProps:{options:[{label:"Active",value:"active"},{label:"Inactive",value:"inactive"},{label:"Pending",value:"pending"}]}})]}),o.jsx(re,{label:"Metrics",groupId:"metrics",children:o.jsx(U,{field:"volume",label:"Volume",tooltip:"Volume calculated by workflow",units:"mL",operator:"between-inclusive",filterComponent:"RangeSlider",filterProps:{min:0,max:1e3}})})]})})}me.__docgenInfo={description:"",methods:[],displayName:"FiltersWithGroups"};const lt=`import { Filters } from '@/components/Filters';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';
import { FilterGroup } from '@/components/FilterGroup';

export default function FiltersWithGroups() {
  return (
    <FilterContext>
      <Filters grouped={false}>
        <FilterGroup label="Basic Info" groupId="basic-info">
          <FilterField
            field="name"
            label="Name"
            operator="contains"
            filterComponent="TextField"
          />
          <FilterField
            field="status"
            label="Status"
            operator="contains-one-of"
            filterComponent="CheckboxList"
            filterProps={{
              options: [
                { label: 'Active', value: 'active' },
                { label: 'Inactive', value: 'inactive' },
                { label: 'Pending', value: 'pending' },
              ],
            }}
          />
        </FilterGroup>
        <FilterGroup label="Metrics" groupId="metrics">
          <FilterField
            field="volume"
            label="Volume"
            tooltip="Volume calculated by workflow"
            units="mL"
            operator="between-inclusive"
            filterComponent="RangeSlider"
            filterProps={{
              min: 0,
              max: 1000,
            }}
          />
        </FilterGroup>
      </Filters>
    </FilterContext>
  );
}
`,$t={title:"Components/Filters",component:ne,parameters:{layout:"centered"},tags:["autodocs"]},zt={render:()=>o.jsx(ue,{}),parameters:{docs:{source:{code:st}}}},kt={render:()=>o.jsx(me,{}),parameters:{docs:{source:{code:lt}}}},Dt=["Basic","WithGroups"];export{zt as Basic,kt as WithGroups,Dt as __namedExportsOrder,$t as default};
