var $=new TextEncoder,q=new TextDecoder,J=["number","boolean","text","color","choice","list","some","numbers"],r=null,O=null,D=new Map,L=new Set,B=()=>new Uint8Array(r.memory.buffer),A=n=>{let e=r.alloc(n.length+1),t=B();return t.set(n,e),t[e+n.length]=0,e},R=new Map,h=n=>{let e=R.get(n);return e||R.set(n,e=A($.encode(n))),e},u=n=>{if(!n)return null;let e=B(),t=n;for(;e[t];)t++;return q.decode(e.slice(n,t))},m=(n,e)=>{let t=A($.encode(n));try{return e(t)}finally{r.release(t)}},H=n=>{let e=u(n);return n&&r.release(n),e};function F(n="forms/"){return O||=(async()=>{let e=async s=>{let l=await fetch(n+s);if(!l.ok)throw new Error(`${s} is missing`);return new Uint8Array(await l.arrayBuffer())},[t,o,i]=await Promise.all([e("controls.wasm"),e("SplineSans-Regular.ttf"),e("SplineSans-SemiBold.ttf")]);r=(await WebAssembly.instantiate(t,{host:{file:(s,l,f,k)=>{let x=q.decode(B().slice(s,s+l)),C=D.get(x);return C?(k&&B().set(C,f),C.length):(C===void 0&&L.add(x),-1)}}})).instance.exports,r.font(A(o),o.length,0),r.font(A(i),i.length,1),Q()})().catch(e=>{throw O=null,e})}var _={};function Q(){let n=r.form(),e=[u(r.kind(n))],t=[n];for(let o of["Label","Button","TextBox","Panel","CheckBox","RadioButton","ComboBox","ListBox","Image","Timer","MenuBar","ContextMenu","MenuItem","TabControl","TabPage"])t.push(r.add(o==="MenuItem"?t[e.indexOf("MenuBar")]:o==="TabPage"?t[e.indexOf("TabControl")]:n,h(o),h(""))),e.push(o);e.forEach((o,i)=>{let s=_[o]={properties:[],events:[],usual:{}};for(let l=0,f;f=u(r.property(l,0));l++)if(r.property_number(l,1)>>i&1){let k=r.property_number(l,2),x={name:f,type:J[r.property_number(l,0)],choices:u(r.property(l,1))?.split("|"),group:u(r.property(l,2)),about:u(r.property(l,3)),fixed:!!(k&1),passing:!!(k&2)};s.properties.push(x),s.usual[f]=G(t[i],x)}for(let l=0,f;f=u(r.event(l,0));l++)r.event_kinds(l)>>i&1&&s.events.push({name:f,about:u(r.event(l,1))})}),r.form_free(n)}function G(n,e){return e.type==="number"?r.get_int(n,h(e.name)):e.type==="boolean"?!!r.get_int(n,h(e.name)):e.type==="list"?Array.from({length:r.item_count(n)},(t,o)=>u(r.item(n,o+1))):u(r.get_text(n,h(e.name)))}var w=class{constructor(){this.root=r.form(),this.pixels=0,this.room=0}free(){r.form_free(this.root),this.pixels&&r.release(this.pixels),this.root=this.pixels=0}load(e){L=new Set;let t=m(e,i=>H(r.load(this.root,i)));if(!t)return null;let o=/^(\d+): ([^]*)$/.exec(t);return{line:+o[1],text:o[2]}}save(){return H(r.save(this.root))}get missing(){return[...L]}kind(e){return u(r.kind(e))}name(e){return u(r.name(e))}setName(e,t){m(t,o=>r.set_name(e,o))}children(e){let t=[];for(let o=0,i;i=r.child(e,o);o++)t.push(i);return t}int(e,t){return r.get_int(e,h(t))}get(e,t){let o=_[this.kind(e)].properties.find(i=>i.name===t);return o&&G(e,o)}set(e,t,o){let i=_[this.kind(e)].properties.find(s=>s.name===t);if(!i)return"is not known";if(i.type==="number"||i.type==="boolean")return u(r.set_int(e,h(t),Number(o)));if(i.type==="list"){r.items_clear(e);for(let s of o)m(s,l=>r.item_add(e,l));return null}return m(String(o),s=>u(r.set_text(e,h(t),s)))}add(e,t,o){return m(o,i=>r.add(e,h(t),i))}remove(e){r.remove(e)}move(e,t,o=-1){return!!r.move(e,t,o)}reveal(e,t,o){r.menu_reveal(e,t,o)}place(e,t=!1){let o=r.menu_place(e,t?1:0),[i,s,l,f]=new Float32Array(r.memory.buffer,o,4);return{x:i,y:s,w:l,t:f}}showPage(e){r.show_page(e)}pageShown(e){return!!r.page_shown(e)}tabAt(e,t,o){return r.tab_under(e,t,o)}grid(e){r.grid(this.root,e)}handler(e,t){return u(r.handler(e,h(t)))}setHandler(e,t,o){m(o||"",i=>r.set_handler(e,h(t),i))}picture(e){let t=Math.max(1,Math.round(this.int(this.root,"Width")*e)),o=Math.max(1,Math.round(this.int(this.root,"Height")*e)),i=t*o*4;return i>this.room&&(this.pixels&&r.release(this.pixels),this.pixels=r.alloc(i),this.room=i),r.paint(this.root,this.pixels,t,o,e),new ImageData(new Uint8ClampedArray(r.memory.buffer.slice(this.pixels,this.pixels+i)),t,o)}};function V(n,e){D.set(n,e)}var N={"plus-lg.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/></svg>',"calendar-check.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0"/><path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"/></svg>',"heart-fill.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/></svg>',"moon-stars.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286"/><path d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.73 1.73 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.73 1.73 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.73 1.73 0 0 0 1.097-1.097zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z"/></svg>'};var j=`Form MainForm
  Text = "Guest house bookings"
  Width = 460
  Height = 316
  Label lblGuest
    Text = "Guest"
    Left = 24
    Top = 24
  end
  TextBox txtGuest
    Left = 24
    Top = 48
    Width = 200
    Text = "Ana Brown"
  end
  Label lblRoom
    Text = "Room"
    Left = 24
    Top = 96
  end
  ComboBox cboRoom
    Left = 24
    Top = 120
    Width = 200
    Items = { "Sea view", "Garden", "Terrace" }
    SelectedIndex = 1
  end
  CheckBox chkBreakfast
    Text = "With breakfast"
    Left = 24
    Top = 176
    Checked = true
  end
  Button btnAdd
    Text = "Add booking"
    Icon = "plus-lg.svg"
    Left = 24
    Top = 232
    Width = 160
    Height = 40
    BackColor = "#2f4bc7"
    ForeColor = "#ffffff"
  end
  ListBox lstBookings
    Left = 256
    Top = 24
    Width = 180
    Height = 248
    Items = { "Marcus, Garden", "Lena, Terrace", "Ana, Sea view" }
    SelectedIndex = 3
  end
end
`,p=n=>document.getElementById(n),g=8,U=p("live"),d=p("form"),ee=p("mark"),S=p("part"),M=p("words"),te=p("wordsrow"),E=p("colors"),P=p("icons"),ne=p("file"),a,c,v=null,b=()=>a.children(a.root),W=()=>d.clientWidth/a.int(a.root,"Width"),y=n=>({x:a.int(n,"Left"),y:a.int(n,"Top"),w:a.int(n,"Width"),t:a.int(n,"Height")});function Y(){let n=a.picture(W()*Math.min(3,devicePixelRatio||1));(d.width!==n.width||d.height!==n.height)&&(d.width=n.width,d.height=n.height),d.getContext("2d").putImageData(n,0,0);let e=y(c),t=W();ee.style.cssText=`left:${e.x*t}px;top:${e.y*t}px;width:${e.w*t}px;height:${e.t*t}px`}function T(){Y(),S.value=a.name(c);let n=a.kind(c),e=a.save(),t=e.indexOf(` ${a.name(c)}
`),o=e.lastIndexOf(`
`,t)+1;ne.textContent=e.slice(o,e.indexOf(`
  end`,t)+6).replace(/^ {2}/gm,"");let i=n!=="ListBox"&&n!=="ComboBox";te.hidden=!i,i&&M!==document.activeElement&&(M.value=a.get(c,"Text")),E.hidden=!["Button","TextBox","ListBox"].includes(n),P.hidden=n!=="Button";for(let s of E.querySelectorAll("button"))s.setAttribute("aria-pressed",String(s.value===(a.get(c,"BackColor")||"")));for(let s of P.querySelectorAll("button"))s.setAttribute("aria-pressed",String(s.value===a.get(c,"Icon")))}var I=n=>{c=n,T()},z=(n,e)=>{a.set(c,n,e),T()};function X(n,e){let t=y(c),o=a.int(a.root,"Width"),i=a.int(a.root,"Height"),s=(l,f)=>Math.max(0,Math.min(f,Math.round(l/g)*g));a.set(c,"Left",s(n,o-t.w)),a.set(c,"Top",s(e,i-t.t)),T()}function oe(){S.append(...b().map(t=>Object.assign(document.createElement("option"),{value:a.name(t),textContent:`${a.name(t)}, ${a.kind(t)}`}))),S.onchange=()=>I(b().find(t=>a.name(t)===S.value)),M.oninput=()=>z("Text",M.value);for(let t of E.querySelectorAll("button"))t.onclick=()=>{a.set(c,"BackColor",t.value),a.kind(c)!=="ListBox"&&a.set(c,"ForeColor",t.value&&t.value!=="#ffffff"?"#ffffff":""),T()};for(let t of P.querySelectorAll("button"))t.onclick=()=>z("Icon",t.value);let n=t=>{let o=d.getBoundingClientRect(),i=W();return[(t.clientX-o.left)/i,(t.clientY-o.top)/i]},e=(t,o)=>b().reverse().find(i=>{let s=y(i);return t>=s.x&&o>=s.y&&t<s.x+s.w&&o<s.y+s.t});d.onpointerdown=t=>{let[o,i]=n(t),s=e(o,i);if(!s)return;t.preventDefault(),I(s),d.focus({preventScroll:!0}),d.setPointerCapture(t.pointerId);let l=y(s);v=[o-l.x,i-l.y]},d.onpointermove=t=>{let[o,i]=n(t);v?X(o-v[0],i-v[1]):d.style.cursor=e(o,i)?"move":"default"},d.onpointerup=d.onpointercancel=()=>{v=null},d.onkeydown=t=>{let o={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!o)return;t.preventDefault();let i=y(c);X(i.x+o[0]*g,i.y+o[1]*g)},p("again").onclick=()=>{let t=new w;t.load(j),t.grid(g),a.free(),a=t,I(b().find(o=>a.name(o)==="btnAdd"))},new ResizeObserver(Y).observe(d)}(async()=>{try{let n=new TextEncoder;for(let[t,o]of Object.entries(N))V(t,n.encode(o));await F("forms/"),a=new w;let e=a.load(j);if(e)throw new Error(e.text);a.grid(g),c=b().find(t=>a.name(t)==="btnAdd"),U.classList.add("ready"),oe(),T()}catch(n){console.error(n),U.classList.add("still")}})();var re=/Windows/.test(navigator.userAgent),K=/Linux/.test(navigator.userAgent)&&!/Android/.test(navigator.userAgent);if(K){let n=p("choices");n.prepend(n.querySelector("[data-system=linux]"))}document.documentElement.dataset.system=re?"windows":K?"linux":"other";for(let n of document.querySelectorAll(".copy"))n.onclick=async()=>{try{await navigator.clipboard.writeText(n.value),n.textContent="Copied"}catch{getSelection().selectAllChildren(n.previousElementSibling),n.textContent="Press Ctrl+C"}setTimeout(()=>{n.textContent="Copy"},2500)};
