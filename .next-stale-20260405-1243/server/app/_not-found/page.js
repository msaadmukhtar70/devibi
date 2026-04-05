(()=>{var e={};e.id=409,e.ids=[409],e.modules={2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5315:e=>{"use strict";e.exports=require("path")},7360:e=>{"use strict";e.exports=require("url")},1060:(e,t,n)=>{"use strict";n.r(t),n.d(t,{GlobalError:()=>s.a,__next_app__:()=>p,originalPathname:()=>u,pages:()=>c,routeModule:()=>g,tree:()=>d}),n(5866),n(8258),n(9612);var a=n(3191),i=n(8716),r=n(7922),s=n.n(r),o=n(5231),l={};for(let e in o)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>o[e]);n.d(t,l);let d=["",{children:["/_not-found",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(n.bind(n,8258)),"/Users/saadmukhtar/EverythingElse/devibi/app/not-found.jsx"]}]},{}]},{layout:[()=>Promise.resolve().then(n.bind(n,9612)),"/Users/saadmukhtar/EverythingElse/devibi/app/layout.jsx"],"not-found":[()=>Promise.resolve().then(n.bind(n,8258)),"/Users/saadmukhtar/EverythingElse/devibi/app/not-found.jsx"],metadata:{icon:[async e=>(await Promise.resolve().then(n.bind(n,7481))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}],c=[],u="/_not-found/page",p={require:n,loadChunk:()=>Promise.resolve()},g=new a.AppPageRouteModule({definition:{kind:i.x.APP_PAGE,page:"/_not-found/page",pathname:"/_not-found",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},9734:(e,t,n)=>{Promise.resolve().then(n.bind(n,3117)),Promise.resolve().then(n.bind(n,270)),Promise.resolve().then(n.t.bind(n,4064,23))},3776:(e,t,n)=>{Promise.resolve().then(n.t.bind(n,2994,23)),Promise.resolve().then(n.t.bind(n,6114,23)),Promise.resolve().then(n.t.bind(n,9727,23)),Promise.resolve().then(n.t.bind(n,9671,23)),Promise.resolve().then(n.t.bind(n,1868,23)),Promise.resolve().then(n.t.bind(n,4759,23))},3089:(e,t,n)=>{Promise.resolve().then(n.t.bind(n,9404,23))},5303:()=>{},3117:(e,t,n)=>{"use strict";n.d(t,{default:()=>s});var a=n(326),i=n(7577),r=n(5047);function s({children:e}){return(0,r.usePathname)(),(0,i.useRef)(null),(0,i.useRef)({passive:!0,once:!0,animation:"fade-up",timingFunction:"ease",threshold:0,delay:.5,duration:.7,scrollDirection:"down",rootMargin:"0% 0% 15% 0%"}),a.jsx(a.Fragment,{children:e})}},9612:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>w,dynamic:()=>v,metadata:()=>x,revalidate:()=>b});var a=n(9510),i=n(4959),r=n.n(i),s=n(8610),o=n.n(s),l=n(6093),d=n.n(l),c=n(3173),u=n.n(c);n(6279),n(459),n(7633),n(9558);var p=n(5787);let g=(0,n(8570).createProxy)(String.raw`/Users/saadmukhtar/EverythingElse/devibi/app/ClientLayout.jsx#default`);var h=n(1942),m=n(298),f=n(9720),y=n(1615);let x={metadataBase:new URL("https://www.devibi.com"),title:{default:"Devibi",template:"%s"},description:"We design & build B2B SaaS that ships cleanly to dev."},v="force-static",b=86400;function w({children:e}){let t=(0,y.headers)().get("x-nonce")||"",n="G-ETPL6R1G59",i=process.env.NEXT_PUBLIC_CALENDLY_URL||"https://calendly.com/devibi/30min?primary_color=1a1a1a";return a.jsx("html",{lang:"en-GB",children:(0,a.jsxs)("body",{className:`${r().variable} ${o().variable} ${d().variable} ${u().variable}`,children:[a.jsx(f.default,{id:"ga4-src",strategy:"afterInteractive",src:`https://www.googletagmanager.com/gtag/js?id=${n}`,nonce:t}),a.jsx(f.default,{id:"ga4-init",strategy:"afterInteractive",nonce:t,children:`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          // Disable auto page_view so we control SPA navigations
          gtag('js', new Date());
          gtag('config', '${n}', { send_page_view: false });
          window.gtag = gtag;

          // Send initial page_view + track SPA route changes
          (function() {
            function sendPageView() {
              if (!window.gtag) return;
              window.gtag('event', 'page_view', {
                page_title: document.title,
                page_location: window.location.href,
                page_path: window.location.pathname + window.location.search
              });
            }

            // initial
            sendPageView();

            // patch history to detect Next.js app-router navigations
            const _ps = history.pushState;
            const _rs = history.replaceState;
            let last = window.location.pathname + window.location.search + window.location.hash;

            function onChange() {
              const cur = window.location.pathname + window.location.search + window.location.hash;
              if (cur !== last) {
                last = cur;
                sendPageView();
              }
            }

            history.pushState = function() { _ps.apply(this, arguments); onChange(); };
            history.replaceState = function() { _rs.apply(this, arguments); onChange(); };
            window.addEventListener('popstate', onChange);
          })();
        `}),a.jsx(f.default,{id:"clarity-init",strategy:"afterInteractive",nonce:t,children:`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "t4aeuudwit");
        `}),a.jsx(f.default,{id:"calendly-init",strategy:"afterInteractive",nonce:t,children:`
          (function(){
            var DEFAULT_URL = ${JSON.stringify(i)};
            var calendlyLoaded = false, loading = false;

            function injectCalendlyAssets(cb){
              if (calendlyLoaded) return cb && cb();
              if (loading) { setTimeout(function(){ injectCalendlyAssets(cb); }, 50); return; }
              loading = true;

              // CSS
              var link = document.createElement('link');
              link.rel = 'stylesheet';
              link.href = 'https://assets.calendly.com/assets/external/widget.css';
              document.head.appendChild(link);

              // JS
              var s = document.createElement('script');
              s.src = 'https://assets.calendly.com/assets/external/widget.js';
              s.async = true;
              s.onload = function(){ calendlyLoaded = true; loading = false; cb && cb(); };
              s.onerror = function(){ loading = false; };
              document.body.appendChild(s);
            }

            window.openCalendly = function(url){
              var finalUrl = url || DEFAULT_URL;
              injectCalendlyAssets(function(){
                try { window.Calendly.initPopupWidget({ url: finalUrl }); }
                catch(e){ window.open(finalUrl, '_blank', 'noopener,noreferrer'); }
              });
              return false;
            };

            // Delegate click to any element with [data-calendly] or .js-calendly
            document.addEventListener('click', function(e){
              var el = e.target && e.target.closest && e.target.closest('[data-calendly], .js-calendly');
              if (!el) return;
              e.preventDefault();
              var url = el.getAttribute('data-calendly-url') || DEFAULT_URL;
              window.openCalendly(url);
            }, { capture: true });
          })();
        `}),a.jsx(g,{children:e}),a.jsx(p.c,{nonce:t}),a.jsx(h.Z,{id:"ld-org",data:m.hU,nonce:t}),a.jsx(h.Z,{id:"ld-website",data:m.Jk,nonce:t})]})})}},8258:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>r});var a=n(9510),i=n(7371);let r=function(){return a.jsx("main",{className:"main-wrapper relative overflow-hidden",children:a.jsx("section",{id:"404-section",children:a.jsx("div",{className:"py-40 pt-36 xl:pb-[200px] xl:pt-[180px]",children:a.jsx("div",{className:"global-container",children:(0,a.jsxs)("div",{className:"mx-auto max-w-[954px] text-center",children:[a.jsx("h1",{className:"bg-[url(/assets/img_placeholder/th-1/404-text-image.jpg)] bg-contain bg-clip-text bg-center bg-no-repeat text-[150px] text-transparent sm:text-[220px] lg:text-[300px] xl:text-[350px]",children:"404"}),a.jsx("h2",{className:"mb-[50px]",children:"This page is either missing or was never built."}),(0,a.jsxs)("div",{className:"flex flex-wrap items-center justify-center gap-4",children:[a.jsx(i.default,{href:"/",className:"button rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white",children:"Back to Homepage"}),a.jsx(i.default,{href:"/services",className:"button rounded-[50px] border-2 border-black bg-transparent py-4 text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white",children:"See All Services"})]})]})})})})})}},1942:(e,t,n)=>{"use strict";n.d(t,{Z:()=>i});var a=n(9510);function i({data:e,id:t,nonce:n}){return e?a.jsx("script",{type:"application/ld+json",id:t,dangerouslySetInnerHTML:{__html:JSON.stringify(e)},nonce:n}):null}},298:(e,t,n)=>{"use strict";n.d(t,{C7:()=>o,CL:()=>u,Ey:()=>a,IA:()=>p,J8:()=>c,Jf:()=>d,Jk:()=>s,bi:()=>l,gE:()=>h,hU:()=>r,in:()=>g});let a="https://www.devibi.com".replace(/\/$/,""),i=(e="")=>/^https?:\/\//i.test(e)?e:`${a}${e}`,r={"@context":"https://schema.org","@type":"Organization",name:"Devibi",url:a,logo:i("/divibi-logo.png"),sameAs:["https://x.com/devibi","https://instagram.com/devibi","https://www.facebook.com/devibi","https://www.linkedin.com/company/devibi"]},s={"@context":"https://schema.org","@type":"WebSite",name:"Devibi",url:a,inLanguage:"en",potentialAction:{"@type":"SearchAction",target:`${a}/search?q={search_term_string}`,"query-input":"required name=search_term_string"},publisher:{"@type":"Organization",name:"Devibi",logo:{"@type":"ImageObject",url:i("/divibi-logo.png")}}},o=e=>({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:e.map((e,t)=>({"@type":"ListItem",position:t+1,name:e.name,item:i(e.item)}))}),l=({canonical:e,title:t,description:n,image:r})=>({"@context":"https://schema.org","@type":"Service",name:t,description:n,provider:{"@type":"Organization",name:"Devibi",url:a},url:i(e),image:r?i(r):void 0}),d=({canonical:e,title:t,description:n,image:r,datePublished:s,dateModified:o,author:l})=>({"@context":"https://schema.org","@type":"BlogPosting",headline:t,description:n,image:r?[i(r)]:void 0,datePublished:s,dateModified:o||s,author:l?{"@type":"Person",name:"string"==typeof l?l:l.name,url:"string"==typeof l?void 0:l.url}:void 0,publisher:{"@type":"Organization",name:"Devibi",url:a,logo:{"@type":"ImageObject",url:i("/divibi-logo.png")}},mainEntityOfPage:i(e),url:i(e)}),c=({canonical:e,title:t,description:n,image:a})=>({"@context":"https://schema.org","@type":"CaseStudy",name:t,description:n,url:i(e),image:a?i(a):void 0}),u=(e=[])=>e.length?{"@context":"https://schema.org","@type":"FAQPage",mainEntity:e.map(e=>({"@type":"Question",name:e.q,acceptedAnswer:{"@type":"Answer",text:e.a}}))}:null,p=(e=[])=>e.length?{"@context":"https://schema.org","@type":"ItemList",itemListElement:e.slice(0,10).map((e,t)=>({"@type":"ListItem",position:t+1,url:i(e.url),name:e.name}))}:null,g=({canonical:e,title:t,description:n,thumbnail:a,embedUrl:r,contentUrl:s})=>({"@context":"https://schema.org","@type":"VideoObject",name:t,description:n,thumbnailUrl:a?[i(a)]:void 0,uploadDate:"2024-01-01",embedUrl:r,contentUrl:s,publisher:{"@type":"Organization",name:"Devibi"},url:i(e)}),h=({canonical:e,title:t,description:n,type:a="WebPage"})=>({"@context":"https://schema.org","@type":a,name:t,description:n,url:i(e)})},5866:(e,t,n)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"default",{enumerable:!0,get:function(){return r}}),n(3370);let a=n(9510);n(1159);let i={error:{fontFamily:'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',height:"100vh",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},desc:{display:"inline-block"},h1:{display:"inline-block",margin:"0 20px 0 0",padding:"0 23px 0 0",fontSize:24,fontWeight:500,verticalAlign:"top",lineHeight:"49px"},h2:{fontSize:14,fontWeight:400,lineHeight:"49px",margin:0}};function r(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("title",{children:"404: This page could not be found."}),(0,a.jsx)("div",{style:i.error,children:(0,a.jsxs)("div",{children:[(0,a.jsx)("style",{dangerouslySetInnerHTML:{__html:"body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}"}}),(0,a.jsx)("h1",{className:"next-error-h1",style:i.h1,children:"404"}),(0,a.jsx)("div",{style:i.desc,children:(0,a.jsx)("h2",{style:i.h2,children:"This page could not be found."})})]})})]})}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),e.exports=t.default)},7481:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>i});var a=n(6621);let i=e=>[{type:"image/x-icon",sizes:"16x16",url:(0,a.fillMetadataSegment)(".",e.params,"favicon.ico")+""}]},7633:()=>{},9558:()=>{},3370:(e,t,n)=>{"use strict";function a(e){return e&&e.__esModule?e:{default:e}}n.r(t),n.d(t,{_:()=>a,_interop_require_default:()=>a})}};var t=require("../../webpack-runtime.js");t.C(e);var n=e=>t(t.s=e),a=t.X(0,[948,863],()=>n(1060));module.exports=a})();