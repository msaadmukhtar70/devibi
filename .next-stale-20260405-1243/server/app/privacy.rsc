2:I[2278,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","385","static/chunks/app/privacy/page-aa1127675b9c528c.js"],"default"]
3:I[2972,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","385","static/chunks/app/privacy/page-aa1127675b9c528c.js"],""]
4:I[5834,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","385","static/chunks/app/privacy/page-aa1127675b9c528c.js"],"default"]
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
        0:["iwgw0VKWX1P0K91lm1sd4",[[["",{"children":["privacy",{"children":["__PAGE__",{}]}]},"$undefined","$undefined",true],["",{"children":["privacy",{"children":["__PAGE__",{},[["$L1",[["$","$L2",null,{}],["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":[["$","section",null,{"id":"section-breadcrumb","children":["$","div",null,{"className":"breadcrumb-wrapper","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"breadcrumb-block","children":[["$","h1",null,{"className":"breadcrumb-title font-raleway","children":"Privacy Policy"}],["$","nav",null,{"aria-label":"Breadcrumb","children":["$","ol",null,{"className":"breadcrumb-nav","itemScope":true,"itemType":"https://schema.org/BreadcrumbList","children":[["$","li","Home-0",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","$L3",null,{"href":"/","itemProp":"item","children":["$","span",null,{"itemProp":"name","children":"Home"}]}],["$","meta",null,{"itemProp":"position","content":"1"}]]}],["$","li","Privacy Policy-1",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","span",null,{"itemProp":"name","aria-current":"page","children":"Privacy Policy"}],["$","meta",null,{"itemProp":"position","content":"2"}]]}]]}]}]]}]}]}]}],["$","section",null,{"className":"pb-20 xl:pb-[150px]","children":["$","div",null,{"className":"global-container","children":[["$","div",null,{"className":"grid grid-cols-1 gap-6 lg:grid-cols-2","children":[["$","article","What We Collect",{"className":"rounded-[20px] bg-colorLinenRuffle p-6 ring-1 ring-black/10 lg:p-8","children":[["$","h2",null,{"className":"font-raleway text-[28px] font-bold leading-tight text-black","children":"What We Collect"}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray","children":"When you contact Devibi, we may collect your name, company details, email address, phone number, and any project information you choose to share."}]]}],["$","article","How We Use Information",{"className":"rounded-[20px] bg-colorLinenRuffle p-6 ring-1 ring-black/10 lg:p-8","children":[["$","h2",null,{"className":"font-raleway text-[28px] font-bold leading-tight text-black","children":"How We Use Information"}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray","children":"We use the information you provide to respond to enquiries, scope projects, improve our website, and manage client relationships. We do not sell personal information."}]]}],["$","article","Data Storage and Security",{"className":"rounded-[20px] bg-colorLinenRuffle p-6 ring-1 ring-black/10 lg:p-8","children":[["$","h2",null,{"className":"font-raleway text-[28px] font-bold leading-tight text-black","children":"Data Storage and Security"}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray","children":"We keep enquiry and project data only for as long as necessary for legitimate business and legal purposes. We use reasonable technical and organisational measures to protect that information."}]]}],["$","article","Your Rights",{"className":"rounded-[20px] bg-colorLinenRuffle p-6 ring-1 ring-black/10 lg:p-8","children":[["$","h2",null,{"className":"font-raleway text-[28px] font-bold leading-tight text-black","children":"Your Rights"}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray","children":"You can request access to, correction of, or deletion of personal information we hold about you. For any privacy request, contact hello@devibi.com."}]]}]]}],["$","div",null,{"className":"mt-8 rounded-[20px] bg-white p-6 ring-1 ring-black/10 lg:p-8","children":[["$","h2",null,{"className":"font-raleway text-[28px] font-bold leading-tight text-black","children":"Contact"}],["$","p",null,{"className":"mt-4 font-dmSans text-[16px] leading-[1.7] text-colorCodGray","children":"For privacy-related questions, email hello@devibi.com. This page is a general website privacy notice and should be reviewed alongside any project-specific agreements where applicable."}]]}]]}]}],["$","script",null,{"type":"application/ld+json","id":"ld-privacy","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Privacy Policy | Devibi\",\"description\":\"Read how Devibi collects, uses, and protects information shared through this website and during project enquiries.\",\"url\":\"https://www.devibi.com/privacy\"}"},"nonce":"$undefined"}],["$","script",null,{"type":"application/ld+json","id":"ld-breadcrumb-privacy","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.devibi.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://www.devibi.com/privacy\"}]}"},"nonce":"$undefined"}]]}],["$","$L4",null,{}]],null],null],null]},[null,["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children","privacy","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L6",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined"}]],null]},[[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/css/9fbbbba05f193e06.css","precedence":"next","crossOrigin":"$undefined"}],["$","link","1",{"rel":"stylesheet","href":"/_next/static/css/4b10134046724945.css","precedence":"next","crossOrigin":"$undefined"}]],["$","html",null,{"lang":"en-GB","children":["$","body",null,{"className":"__variable_529597 __variable_87c52f __variable_195c03 __variable_0ad302","children":[["$","$L7",null,{"id":"ga4-src","strategy":"afterInteractive","src":"https://www.googletagmanager.com/gtag/js?id=G-ETPL6R1G59","nonce":""}],["$","$L7",null,{"id":"ga4-init","strategy":"afterInteractive","nonce":"","children":"$8"}],["$","$L7",null,{"id":"clarity-init","strategy":"afterInteractive","nonce":"","children":"\n          (function(c,l,a,r,i,t,y){\n            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n            t=l.createElement(r);t.async=1;t.src=\"https://www.clarity.ms/tag/\"+i;\n            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n          })(window, document, \"clarity\", \"script\", \"t4aeuudwit\");\n        "}],["$","$L7",null,{"id":"calendly-init","strategy":"afterInteractive","nonce":"","children":"$9"}],["$","$La",null,{"children":["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L6",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":["$","section",null,{"id":"404-section","children":["$","div",null,{"className":"py-40 pt-36 xl:pb-[200px] xl:pt-[180px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"mx-auto max-w-[954px] text-center","children":[["$","h1",null,{"className":"bg-[url(/assets/img_placeholder/th-1/404-text-image.jpg)] bg-contain bg-clip-text bg-center bg-no-repeat text-[150px] text-transparent sm:text-[220px] lg:text-[300px] xl:text-[350px]","children":"404"}],["$","h2",null,{"className":"mb-[50px]","children":"This page is either missing or was never built."}],["$","div",null,{"className":"flex flex-wrap items-center justify-center gap-4","children":[["$","$L3",null,{"href":"/","className":"button rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"Back to Homepage"}],["$","$L3",null,{"href":"/services","className":"button rounded-[50px] border-2 border-black bg-transparent py-4 text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"See All Services"}]]}]]}]}]}]}]}],"notFoundStyles":[]}]}],["$","$Lb",null,{"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-org","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"logo\":\"https://www.devibi.com/divibi-logo.png\",\"sameAs\":[\"https://x.com/devibi\",\"https://instagram.com/devibi\",\"https://www.facebook.com/devibi\",\"https://www.linkedin.com/company/devibi\"]}"},"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-website","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"inLanguage\":\"en\",\"potentialAction\":{\"@type\":\"SearchAction\",\"target\":\"https://www.devibi.com/search?q={search_term_string}\",\"query-input\":\"required name=search_term_string\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"Devibi\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.devibi.com/divibi-logo.png\"}}}"},"nonce":""}]]}]}]],null],null],["$Lc",null]]]]
c:[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}],["$","meta","1",{"charSet":"utf-8"}],["$","title","2",{"children":"Privacy Policy | Devibi"}],["$","meta","3",{"name":"description","content":"Read how Devibi collects, uses, and protects information shared through this website and during project enquiries."}],["$","meta","4",{"name":"robots","content":"index, follow"}],["$","link","5",{"rel":"canonical","href":"https://www.devibi.com/privacy"}],["$","meta","6",{"property":"og:title","content":"Privacy Policy | Devibi"}],["$","meta","7",{"property":"og:description","content":"Read how Devibi collects, uses, and protects information shared through this website and during project enquiries."}],["$","meta","8",{"property":"og:url","content":"https://www.devibi.com/privacy"}],["$","meta","9",{"property":"og:site_name","content":"Devibi"}],["$","meta","10",{"property":"og:type","content":"website"}],["$","meta","11",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","12",{"name":"twitter:title","content":"Privacy Policy | Devibi"}],["$","meta","13",{"name":"twitter:description","content":"Read how Devibi collects, uses, and protects information shared through this website and during project enquiries."}],["$","link","14",{"rel":"icon","href":"/favicon.ico","type":"image/x-icon","sizes":"16x16"}],["$","meta","15",{"name":"next-size-adjust"}]]
1:null
