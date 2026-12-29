import{Cu as e,Eu as d,Hb as n,Rc as r,Yd as i,eS as a,es as o,iS as s,ju as c,xC as l,zb as u}from"./s-C5D4oHDb.js";import{t}from"./s-8Dqnz7NX.js";var f=l(),p=s(),m=n(e).withConfig({displayName:`StyledButton`,componentId:`sc-rev4e1-0`})(({theme:e})=>{let{space:d}=u(e);return`
      position: absolute;
      top: ${d[3]}px;
      right: ${d[3]}px;
      z-index: 20;
      background: transparent;
      border-radius: 9999px;
      box-shadow: none;
      color: ${i.hex};
      --card-fg-color: ${i.hex};
      :hover {
        --card-fg-color: ${i.hex};
      }
    `}),h=n.img.withConfig({displayName:`Image`,componentId:`sc-rev4e1-1`})`object-fit:cover;width:100%;height:100%;height:200px;`;function g(e){let n=f.c(29),{data:i,open:s,onClose:l,onPrimaryClick:u,onSecondaryClick:g,interpolation:_}=e,v;if(!i||!(s===void 0||s))return null;n[0]!==i.secondaryButton||n[1]!==g?(v=i.secondaryButton?.text?{text:i.secondaryButton.text,mode:`bleed`,tone:`default`,iconRight:r,...i.secondaryButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:i.secondaryButton.url},onClick:g}:void 0,n[0]=i.secondaryButton,n[1]=g,n[2]=v):v=n[2];let y=i.ctaButton?.text,b,x,S,C,w;n[3]===i.ctaButton.url?b=n[4]:(b=i.ctaButton.url&&{target:`_blank`,rel:`noopener noreferrer`,as:`a`,href:i.ctaButton.url},n[3]=i.ctaButton.url,n[4]=b),n[5]!==u||n[6]!==y||n[7]!==b?(x={text:y,mode:`default`,tone:`default`,...b,onClick:u},n[5]=u,n[6]=y,n[7]=b,n[8]=x):x=n[8],n[9]!==v||n[10]!==x?(S={cancelButton:v,confirmButton:x},n[9]=v,n[10]=x,n[11]=S):S=n[11],n[12]===l?C=n[13]:(C=p.jsx(m,{icon:a,mode:`bleed`,tone:`default`,onClick:l,tabIndex:-1,tooltipProps:null}),n[12]=l,n[13]=C),n[14]===i.image?w=n[15]:(w=i.image&&p.jsx(h,{src:i.image.asset.url,alt:i.image.asset.altText??``}),n[14]=i.image,n[15]=w);let T=i.image?2:0,E=i.image?0:4,D,O,k;return n[16]!==i.descriptionText||n[17]!==_?(D=p.jsx(c,{gap:4,paddingBottom:2,flexDirection:`column`,children:p.jsx(t,{blocks:i.descriptionText,interpolation:_})}),n[16]=i.descriptionText,n[17]=_,n[18]=D):D=n[18],n[19]!==D||n[20]!==T||n[21]!==E?(O=p.jsx(d,{padding:3,marginTop:T,paddingTop:E,children:D}),n[19]=D,n[20]=T,n[21]=E,n[22]=O):O=n[22],n[23]!==l||n[24]!==O||n[25]!==S||n[26]!==C||n[27]!==w?(k=p.jsxs(o,{id:`upsell-dialog`,onClose:l,onClickOutside:l,__unstable_hideCloseButton:!0,bodyHeight:`100%`,padding:!1,zOffset:800,footer:S,children:[C,w,O]}),n[23]=l,n[24]=O,n[25]=S,n[26]=C,n[27]=w,n[28]=k):k=n[28],k}export{g as default};