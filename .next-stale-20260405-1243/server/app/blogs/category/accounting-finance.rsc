2:I[2278,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","480","static/chunks/app/blogs/category/%5Bslug%5D/page-11f20acdc848aec6.js"],"default"]
3:I[2972,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","480","static/chunks/app/blogs/category/%5Bslug%5D/page-11f20acdc848aec6.js"],""]
4:I[5834,["972","static/chunks/972-af23250b8727b8a1.js","718","static/chunks/718-9142db3b1bfc12e3.js","582","static/chunks/582-acd31e0f208e4945.js","480","static/chunks/app/blogs/category/%5Bslug%5D/page-11f20acdc848aec6.js"],"default"]
5:I[4707,[],""]
7:I[6423,[],""]
8:I[8003,["185","static/chunks/app/layout-98f836f9f49cac27.js"],""]
b:I[3976,["185","static/chunks/app/layout-98f836f9f49cac27.js"],"default"]
c:I[1952,["185","static/chunks/app/layout-98f836f9f49cac27.js"],"SpeedInsights"]
6:["slug","accounting-finance","d"]
9:T617,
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
        a:T768,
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
        0:["iwgw0VKWX1P0K91lm1sd4",[[["",{"children":["blogs",{"children":["category",{"children":[["slug","accounting-finance","d"],{"children":["__PAGE__?{\"slug\":\"accounting-finance\"}",{}]}]}]}]},"$undefined","$undefined",true],["",{"children":["blogs",{"children":["category",{"children":[["slug","accounting-finance","d"],{"children":["__PAGE__",{},[["$L1",[["$","$L2",null,{}],["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":[["$","section",null,{"id":"section-breadcrumb","children":["$","div",null,{"className":"breadcrumb-wrapper","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"breadcrumb-block","children":[["$","h1",null,{"className":"breadcrumb-title font-raleway","children":"Accounting Software Blog for UK Firms"}],["$","nav",null,{"aria-label":"Breadcrumb","children":["$","ol",null,{"className":"breadcrumb-nav","itemScope":true,"itemType":"https://schema.org/BreadcrumbList","children":[["$","li","Home-0",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","$L3",null,{"href":"/","itemProp":"item","children":["$","span",null,{"itemProp":"name","children":"Home"}]}],["$","meta",null,{"itemProp":"position","content":"1"}]]}],["$","li","Blog-1",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","$L3",null,{"href":"/blogs","itemProp":"item","children":["$","span",null,{"itemProp":"name","children":"Blog"}]}],["$","meta",null,{"itemProp":"position","content":"2"}]]}],["$","li","Accounting & Finance-2",{"itemProp":"itemListElement","itemScope":true,"itemType":"https://schema.org/ListItem","children":[["$","span",null,{"itemProp":"name","aria-current":"page","children":"Accounting & Finance"}],["$","meta",null,{"itemProp":"position","content":"3"}]]}]]}]}]]}]}]}]}],["$","section",null,{"className":"blog-section","children":["$","div",null,{"className":"pb-40 xl:pb-[220px]","children":["$","div",null,{"className":"global-container","children":[["$","div",null,{"className":"mb-10 rounded-[20px] bg-colorLinenRuffle p-6 lg:mb-14 lg:p-8","children":["$","p",null,{"className":"font-dmSans text-[18px] leading-[1.7] text-black","children":["Articles for UK accounting and finance teams looking at AI automation, portals, and workflow efficiency."," Explore how we work with this audience on our"," ",["$","$L3",null,{"href":"/solutions/accounting-firms","className":"font-semibold text-colorOrangyRed hover:text-black","children":"AI Automation Tools for UK Accounting and Finance Firms"}]," ","page."]}]}],["$","div",null,{"className":"rounded-[20px] border border-black/10 bg-white p-8","children":[["$","h2",null,{"className":"font-raleway text-[24px] font-semibold leading-snug text-black","children":"Fresh posts for this category are on the way."}],["$","p",null,{"className":"mt-3 font-dmSans text-[16px] leading-[1.7] text-black","children":"In the meantime, you can explore our relevant solution page to see the types of products and workflows we already help teams ship."}]]}]]}]}]}],["$","script",null,{"type":"application/ld+json","id":"ld-breadcrumb","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.devibi.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Blog\",\"item\":\"https://www.devibi.com/blogs\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Accounting & Finance\",\"item\":\"https://www.devibi.com/blogs/category/accounting-finance\"}]}"},"nonce":"$undefined"}],null]}],["$","$L4",null,{}]],null],null],null]},[null,["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children","blogs","children","category","children","$6","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L7",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined"}]],null]},[null,["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children","blogs","children","category","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L7",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined"}]],null]},[null,["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children","blogs","children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L7",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":"$undefined","notFoundStyles":"$undefined"}]],null]},[[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/css/9fbbbba05f193e06.css","precedence":"next","crossOrigin":"$undefined"}],["$","link","1",{"rel":"stylesheet","href":"/_next/static/css/4b10134046724945.css","precedence":"next","crossOrigin":"$undefined"}]],["$","html",null,{"lang":"en-GB","children":["$","body",null,{"className":"__variable_529597 __variable_87c52f __variable_195c03 __variable_0ad302","children":[["$","$L8",null,{"id":"ga4-src","strategy":"afterInteractive","src":"https://www.googletagmanager.com/gtag/js?id=G-ETPL6R1G59","nonce":""}],["$","$L8",null,{"id":"ga4-init","strategy":"afterInteractive","nonce":"","children":"$9"}],["$","$L8",null,{"id":"clarity-init","strategy":"afterInteractive","nonce":"","children":"\n          (function(c,l,a,r,i,t,y){\n            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n            t=l.createElement(r);t.async=1;t.src=\"https://www.clarity.ms/tag/\"+i;\n            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n          })(window, document, \"clarity\", \"script\", \"t4aeuudwit\");\n        "}],["$","$L8",null,{"id":"calendly-init","strategy":"afterInteractive","nonce":"","children":"$a"}],["$","$Lb",null,{"children":["$","$L5",null,{"parallelRouterKey":"children","segmentPath":["children"],"error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L7",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":["$","main",null,{"className":"main-wrapper relative overflow-hidden","children":["$","section",null,{"id":"404-section","children":["$","div",null,{"className":"py-40 pt-36 xl:pb-[200px] xl:pt-[180px]","children":["$","div",null,{"className":"global-container","children":["$","div",null,{"className":"mx-auto max-w-[954px] text-center","children":[["$","h1",null,{"className":"bg-[url(/assets/img_placeholder/th-1/404-text-image.jpg)] bg-contain bg-clip-text bg-center bg-no-repeat text-[150px] text-transparent sm:text-[220px] lg:text-[300px] xl:text-[350px]","children":"404"}],["$","h2",null,{"className":"mb-[50px]","children":"This page is either missing or was never built."}],["$","div",null,{"className":"flex flex-wrap items-center justify-center gap-4","children":[["$","$L3",null,{"href":"/","className":"button rounded-[50px] border-2 border-black bg-black py-4 text-white after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"Back to Homepage"}],["$","$L3",null,{"href":"/services","className":"button rounded-[50px] border-2 border-black bg-transparent py-4 text-black after:bg-colorOrangyRed hover:border-colorOrangyRed hover:text-white","children":"See All Services"}]]}]]}]}]}]}]}],"notFoundStyles":[]}]}],["$","$Lc",null,{"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-org","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"logo\":\"https://www.devibi.com/divibi-logo.png\",\"sameAs\":[\"https://x.com/devibi\",\"https://instagram.com/devibi\",\"https://www.facebook.com/devibi\",\"https://www.linkedin.com/company/devibi\"]}"},"nonce":""}],["$","script",null,{"type":"application/ld+json","id":"ld-website","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Devibi\",\"url\":\"https://www.devibi.com\",\"inLanguage\":\"en\",\"potentialAction\":{\"@type\":\"SearchAction\",\"target\":\"https://www.devibi.com/search?q={search_term_string}\",\"query-input\":\"required name=search_term_string\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"Devibi\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.devibi.com/divibi-logo.png\"}}}"},"nonce":""}]]}]}]],null],null],["$Ld",null]]]]
d:[["$","meta","0",{"name":"viewport","content":"width=device-width, initial-scale=1"}],["$","meta","1",{"charSet":"utf-8"}],["$","title","2",{"children":"Accounting Software Blog for UK Firms | Devibi"}],["$","meta","3",{"name":"description","content":"Articles for UK accounting and finance teams looking at AI automation, portals, and workflow efficiency."}],["$","meta","4",{"name":"robots","content":"index, follow"}],["$","link","5",{"rel":"canonical","href":"https://www.devibi.com/blogs/category/accounting-finance"}],["$","meta","6",{"property":"og:title","content":"Accounting Software Blog for UK Firms | Devibi"}],["$","meta","7",{"property":"og:description","content":"Articles for UK accounting and finance teams looking at AI automation, portals, and workflow efficiency."}],["$","meta","8",{"property":"og:url","content":"https://www.devibi.com/blogs/category/accounting-finance"}],["$","meta","9",{"property":"og:site_name","content":"Devibi"}],["$","meta","10",{"property":"og:type","content":"website"}],["$","meta","11",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","12",{"name":"twitter:title","content":"Accounting Software Blog for UK Firms | Devibi"}],["$","meta","13",{"name":"twitter:description","content":"Articles for UK accounting and finance teams looking at AI automation, portals, and workflow efficiency."}],["$","link","14",{"rel":"icon","href":"/favicon.ico","type":"image/x-icon","sizes":"16x16"}],["$","meta","15",{"name":"next-size-adjust"}]]
1:null
