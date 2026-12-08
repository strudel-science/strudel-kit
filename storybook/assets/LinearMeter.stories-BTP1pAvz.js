import{j as e}from"./jsx-runtime-u17CrQMm.js";import{L as a,l as o}from"./LinearProgress-DLpmF-Xa.js";import{B as i}from"./Box-C9CqInMC.js";import"./iframe-DmFhoOBC.js";import"./preload-helper-PPVm8Dsz.js";import"./DefaultPropsProvider-BlaG8mGN.js";import"./index-BrL8FCk7.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./emotion-react.browser.esm-DpoO6OIK.js";import"./extendSxProp-BdMvd_jO.js";const r=n=>e.jsx(a,{variant:"determinate",sx:{height:10,borderRadius:5,[`&.${o.colorPrimary}`]:{backgroundColor:"grey.900"},[`& .${o.bar}`]:{borderRadius:5,backgroundColor:"success.light"}},...n});r.__docgenInfo={description:`Styled version of the LinearProgress mui component that can be
used to show one-dimensional data in a horizontal meter.`,methods:[],displayName:"LinearMeter"};function t(){return e.jsx(i,{sx:{width:"200px"},children:e.jsx(r,{value:75})})}t.__docgenInfo={description:"",methods:[],displayName:"LinearMeterBasic"};const s=`import { Box } from '@mui/material';
import { LinearMeter } from '@/components/LinearMeter';

export default function LinearMeterBasic() {
  return (
    <Box sx={{ width: '200px' }}>
      <LinearMeter value={75} />
    </Box>
  );
}
`,g={title:"Components/LinearMeter",component:r,parameters:{layout:"centered"},tags:["autodocs"]},B={render:()=>e.jsx(t,{}),parameters:{docs:{source:{code:s}}}},M=["Basic"];export{B as Basic,M as __namedExportsOrder,g as default};
