2:I[2278,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","599","static/chunks/app/team/page-213c6b8f0b859ef1.js"],"default"]
3:I[2972,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","599","static/chunks/app/team/page-213c6b8f0b859ef1.js"],""]
4:I[5834,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","599","static/chunks/app/team/page-213c6b8f0b859ef1.js"],"default"]
5:I[4707,[],""]
6:I[6423,[],""]
7:I[8003,["185","static/chunks/app/layout-98f836f9f49cac27.js"],""]
a:I[3976,["185","static/chunks/app/layout-98f836f9f49cac27.js"],"default"]
b:I[1952,["185","static/chunks/app/layout-98f836f9f49cac27.js"],"SpeedInsights"]
8:T617,
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          // Disable auto page_view so we control SPA navigations
          gtag('js', new Date());
          gtag('config', 'G-ETPL6R1G59', { send_page_view: false });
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
        9:T768,
          (function(){
            var DEFAULT_URL = "https://calendly.com/devibi/30min?primary_color=1a1a1a";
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
        0:["iwzwGWYKmlevY3DNEeJff",[[["",{"children":["team",{"children":["__PAGE__",{}]}]},"$undefined","$undefined",true],["",{"children":["team",{"children":["__PAGE__",{},[["$L1",[["$","$L2",null,{}],["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":[["$","section",null,{"id":"section-breadcrumb","children":["$","div",null,{"className":"breadcrumb-wrapper","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"breadcrumb-block","children":[["$","h1",null,{"className":"breadcrumb-title font-raleway font-raleway text-[40px] leading-[1.06] sm:text-[48px] lg:text-[64px] xl:text-[80px]","children":"Work With Devibi"}],["$","nav",null,{"aria-label":"Breadcrumb","children":["$","ol",null,{"className":"breadcrumb-nav","itemScope":true,"itemType":"https://schema.org/BreadcrumbList","children":[["$","li","Home-0",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","$L3",null,{"href":"/","itemProp":"item","children":["$","span",null,{"itemProp":"name","children":"Home"}]}],["$","meta",null,{"itemProp":"position","content":"1"}]]}],["$","li","Work With Devibi-1",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","span",null,{"itemProp":"name","aria-current":"page","children":"Work With Devibi"}],["$","meta",null,{"itemProp":"position","content":"2"}]]}]]}]}]]}]}]}]}],["$","section",null,{"id":"work-with-devibi-intro","children":["$","div",null,{"className":"pb-20 xl:pb-[130px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,_1.2fr)_0.8fr]","children":[["$","div",null,{"className":"rounded-[20px] bg-colorLinenRuffle p-8 lg:p-10","children":[["$","p",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80","children":"Devibi is a senior-only, remote-first team that helps UK founders and established firms scope, design, and ship software with less noise and more momentum."}],["$","p",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80 mt-4","children":"We are registered in Northern Ireland, UK, and we keep our teams deliberately lean so clients work directly with experienced product designers, developers, and strategists from day one."}]]}],["$","div",null,{"className":"rounded-[20px] bg-black p-8 text-white lg:p-10","children":[["$","p",null,{"className":"font-dmSans text-[13px] uppercase tracking-[0.14em] text-white/70","children":"How we work"}],["$","p",null,{"className":"mt-4 font-raleway text-[28px] font-bold leading-tight","children":"Small team. Senior people. Clear ownership."}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-white/80","children":"If that sounds like your kind of environment, we should talk."}]]}]]}]}]}]}],["$","section",null,{"id":"what-we-look-for","children":["$","div",null,{"className":"pb-20 xl:pb-[130px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"mx-auto max-w-4xl","children":[["$","h2",null,{"className":"font-raleway text-[32px] leading-[1.06] sm:text-[40px] lg:text-[48px]","children":"What We Look For"}],["$","ul",null,{"className":"mt-8 space-y-4","children":[["$","li","Senior product designers, developers, and strategists who can own outcomes without heavy supervision.",{"className":"flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-black/10","children":[["$","span",null,{"className":"mt-2 inline-block h-2 w-2 rounded-full bg-colorOrangyRed"}],["$","span",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80","children":"Senior product designers, developers, and strategists who can own outcomes without heavy supervision."}]]}],["$","li","People who are comfortable in a remote-first, async-friendly environment and communicate clearly with clients.",{"className":"flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-black/10","children":[["$","span",null,{"className":"mt-2 inline-block h-2 w-2 rounded-full bg-colorOrangyRed"}],["$","span",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80","children":"People who are comfortable in a remote-first, async-friendly environment and communicate clearly with clients."}]]}],["$","li","Teammates who care about clean handoff, accessibility, and measurable business impact as much as visual polish or code quality.",{"className":"flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-black/10","children":[["$","span",null,{"className":"mt-2 inline-block h-2 w-2 rounded-full bg-colorOrangyRed"}],["$","span",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80","children":"Teammates who care about clean handoff, accessibility, and measurable business impact as much as visual polish or code quality."}]]}],["$","li","Builders who are pragmatic, collaborative, and confident challenging scope when it protects the result.",{"className":"flex items-start gap-3 rounded-[20px] bg-white p-6 ring-1 ring-black/10","children":[["$","span",null,{"className":"mt-2 inline-block h-2 w-2 rounded-full bg-colorOrangyRed"}],["$","span",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80","children":"Builders who are pragmatic, collaborative, and confident challenging scope when it protects the result."}]]}]]}]]}]}]}]}],["$","section",null,{"id":"open-roles","children":["$","div",null,{"className":"pb-40 xl:pb-[200px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"rounded-[20px] bg-colorLinenRuffle p-8 lg:p-10","children":[["$","h2",null,{"className":"font-raleway text-[32px] leading-[1.06] sm:text-[40px] lg:text-[48px]","children":"Open Roles"}],["$","p",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80 mt-6 max-w-3xl","children":"We're not actively hiring right now. But if you're a senior product designer, developer or strategist who aligns with how we work, we'd love to hear from you."}],["$","p",null,{"className":"font-dmSans text-[16px] leading-[1.7] text-black/80 mt-4","children":["Email us at"," ",["$","a",null,{"href":"mailto:hello@devibi.com","className":"font-semibold text-black underline decoration-colorOrangyRed underline-offset-4","children":"hello@devibi.com"}],"."]}]]}]}]}]}]]}],["$","$L4",null,{}]],null],null],null]},[null,["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children","team","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L6",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined"}]],null]},[[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/css/9590d5afeb04e316.css","precedence":"next","crossOrigin":"$undefined"}],["$","link","1",{"rel":"stylesheet","href":"/_next/static/css/4b10134046724945.css","precedence":"next","crossOrigin":"$undefined"}]],["$","html",null,{"lang":"en-GB","children":["$","body",null,{"className":"__variable_529597 __variable_87c52f __variable_195c03 __variable_0ad302","children":[["$","$L7",null,{"id":"ga4-src","strategy":"afterInteractive","src":"https://www.googletagmanager.com/gtag/js?id=G-ETPL6R1G59","nonce":""}],["$","$L7",null,{"id":"ga4-init","strategy":"afterInteractive","nonce":"","children":"$8"}],["$","$L7",null,{"id":"clarity-init","strategy":"afterInteractive","nonce":"","children":"\n          (function(c,l,a,r,i,t,y){\n            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n            t=l.createElement(r);t.async=1;t.src=\"https://www.clarity.ms/tag/\"+i;\n            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n          })(window, document, \"clarity\", \"script\", \"t4aeuudwit\");\n        "}],["$","$L7",null,{"id":"calendly-init","strategy":"afterInteractive","nonce":"","children":"$9"}],["$","$La",null,{"children":["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L6",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":["$","section",null,{"id":"404-section","children":["$","div",null,{"className":"py-40 pt-36 xl:pb-[200px] xl:pt-[180px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"mx-auto max-w-[954px] text-center","children":[["$","h1",null,{"className":"bg-[url(/assets/img_placeholder/th-1/404-text-image.jpg)] bg-contain bg-clip-text bg-center bg-no-repeat text-[150px] text-transparent sm:text-[220px] lg:text-[300px] xl:text-[350px]","children":"404"}],["$","h2",null,{"className":"mb-[50px]","children":"This page is either missing or was never built."}],["$","div",null,{"className":"flex flex-wrap items-center justify-center gap-4","children":[["$","$L3",null,{"href":"/","className":"button rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"Back to Homepage"}],["$","$L3",null,{"href":"/services","className":"button rounded-[50px] border-2 border-black bg-transparent py-4 text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"See All Services"}]]}]]}]}]}]}]}],"notFoundStyles":[]}]}],["$","$Lb",null,{"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-org","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"logo\":\"https://www.devibi.com/divibi-logo.png\",\"sameAs\":[\"https://x.com/devibi\",\"https://instagram.com/devibi\",\"https://www.facebook.com/devibi\",\"https://www.linkedin.com/company/devibi\"]}"},"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-website","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"inLanguage\":\"en\",\"potentialAction\":{\"@type\":\"SearchAction\",\"target\":\"https://www.devibi.com/search?q={search_term_string}\",\"query-input\":\"required name=search_term_string\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"Devibi\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.devibi.com/divibi-logo.png\"}}}"},"nonce":""}]]}]}]],null],null],["$Lc",null]]]]
c:[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}],["$","meta","1",{"charSet":"utf-8"}],["$","title","2",{"children":"Work With Us | Devibi"}],["$","meta","3",{"name":"description","content":"We're a senior-only, remote-first software development agency registered in Northern Ireland, UK. Interested in working together? Get in touch."}],["$","link","4",{"rel":"canonical","href":"https://www.devibi.com/team"}],["$","link","5",{"rel":"icon","href":"/favicon.ico","type":"image/x-icon","sizes":"16x16"}],["$","meta","6",{"name":"next-size-adjust"}]]
1:null
