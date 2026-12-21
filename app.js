(() => {
 const $=id=>document.getElementById(id), lock=$("lockScreen"),home=$("homeScreen"),drawer=$("appDrawer"),quick=$("quickPanel"),win=$("appWindow"),modal=$("settingsModal");
 const apps=["Phone","Messages","Camera","Gallery","YouTube","Facebook","Internet","Settings","Calendar","Clock","Files","Play Store","bKash","Nagad"];
 const glyph={Phone:"☎",Messages:"●",Camera:"◉",Gallery:"▧",YouTube:"▶",Facebook:"f",Internet:"◉",Settings:"⚙",Calendar:"▦",Clock:"◷",Files:"▤","Play Store":"▷",bKash:"b",Nagad:"N"};
 const cls={Phone:"app-phone",Messages:"app-message",Camera:"app-camera",Gallery:"app-gallery",YouTube:"app-youtube",Facebook:"app-facebook",Internet:"app-browser",Settings:"app-settings"};
 let currentApp="", notificationMuted=localStorage.getItem("bcp-notifications-muted")==="1", accessibilityOn=false;\n let lockMode=localStorage.getItem("bcp-lock-mode")||"swipe", savedPin=localStorage.getItem("bcp-demo-pin")||"", savedPattern=localStorage.getItem("bcp-demo-pattern")||"", language="bn";
 function time(){const d=new Date(),t=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});$("statusTime").textContent=t;$("lockTime").textContent=t;$("quickTime").textContent=t;$("lockDate").textContent=d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}).toUpperCase();$("lockDay").textContent=d.toLocaleDateString("en-US",{weekday:"long"});$("homeDate").textContent=d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toUpperCase();$("greeting").textContent=d.getHours()<12?"Good morning":d.getHours()<18?"Good afternoon":"Good evening";}
 time();setInterval(time,15000);
 function show(el){[lock,home,drawer,quick,win].forEach(x=>x.classList.add("hidden"));el.classList.remove("hidden");}
 function unlock(){if(lockMode==="swipe"){show(home);return;}const entry=document.createElement("div");entry.className="lock-entry";if(lockMode==="pattern"){entry.innerHTML='<div style="font-size:38px">🔒</div><h2>Draw your pattern</h2><div id="entryPattern" class="pattern-pad"></div><button id="entryGo">Unlock</button><small style="margin-top:14px;color:#c4d2df">Demo lock on this browser only</small>';lock.append(entry);let seq=[];buildPattern(entry.querySelector("#entryPattern"),seq);entry.querySelector("#entryGo").onclick=()=>{if(seq.join("")===savedPattern){entry.remove();show(home);}else{seq.length=0;entry.querySelectorAll(".pattern-dot").forEach(x=>x.classList.remove("selected"));}};return;}entry.innerHTML='<div style="font-size:38px">🔒</div><h2>Enter your PIN</h2><input id="entryPin" type="password" inputmode="numeric" maxlength="8" placeholder="••••"><button id="entryGo">Unlock</button><small style="margin-top:14px;color:#c4d2df">Demo lock on this browser only</small>';lock.append(entry);$("entryGo").onclick=()=>{if($("entryPin").value===savedPin){entry.remove();show(home);}else{$("entryPin").value="";$("entryPin").placeholder="Try again";}};}
 let startY=0;lock.addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});lock.addEventListener("touchend",e=>{if(startY-e.changedTouches[0].clientY>45)unlock();},{passive:true});$("unlockArea").addEventListener("click",unlock);
 $("lockCamera").onclick=()=>openApp("Camera");$("lockTorch").onclick=()=>{$("lockTorch").textContent=$("lockTorch").textContent==="☼"?"✦":"☼";};
 function openDrawer(){show(drawer);} $("drawerHandle").onclick=openDrawer;$("drawerClose").onclick=()=>show(home);
 function openQuick(){show(quick)}$("quickOpen").onclick=openQuick;$("quickClose").onclick=()=>show(home);
 $("openSettings").onclick=()=>{show(home);openSettings();};
 function openSettings(){modal.classList.remove("hidden");document.querySelectorAll('input[name="lockMode"]').forEach(r=>r.checked=r.value===lockMode);credentialUpdate();}
 $("settingsClose").onclick=()=>modal.classList.add("hidden");
 function buildPattern(container,sequence){container.innerHTML="";for(let n=1;n<=9;n++){const d=document.createElement("button");d.type="button";d.className="pattern-dot";d.dataset.dot=n;d.onclick=()=>{if(!sequence.includes(String(n))){sequence.push(String(n));d.classList.add("selected");}};container.append(d);}}
 function credentialUpdate(){const m=document.querySelector('input[name="lockMode"]:checked')?.value||lockMode;$("credentialArea").classList.toggle("hidden",m!=="pin"&&m!=="pattern");$("credentialInput").classList.toggle("hidden",m!=="pin");$("patternPad").classList.toggle("hidden",m!=="pattern");$("patternHint").classList.toggle("hidden",m!=="pattern");$("credentialLabel").textContent=m==="pattern"?"Draw a pattern (at least 4 dots)":"Set a demo PIN (4–8 digits)";$("credentialInput").placeholder="Enter PIN";if(m==="pattern"){window.settingPattern=[];buildPattern($("patternPad"),window.settingPattern);}}
 document.querySelectorAll('input[name="lockMode"]').forEach(r=>r.addEventListener("change",credentialUpdate));
 $("saveLock").onclick=()=>{const m=document.querySelector('input[name="lockMode"]:checked').value;if(m==="pin"){const p=$("credentialInput").value;if(!/^\d{4,8}$/.test(p)){alert("Please enter 4–8 digits.");return;}savedPin=p;localStorage.setItem("bcp-demo-pin",p);}if(m==="pattern"){if(!window.settingPattern||window.settingPattern.length<4){alert("Draw a pattern using at least four dots.");return;}savedPattern=window.settingPattern.join("");localStorage.setItem("bcp-demo-pattern",savedPattern);}lockMode=m;localStorage.setItem("bcp-lock-mode",m);modal.classList.add("hidden");alert("Lock preference saved on this browser.");};
 function makeApp(name){const b=document.createElement("button");b.className="app-icon";b.dataset.app=name;const i=document.createElement("i");i.className=cls[name]||"";i.textContent=glyph[name]||"•";const s=document.createElement("span");s.textContent=name;b.append(i,s);b.onclick=()=>openApp(name);return b;}
 apps.forEach(a=>$("drawerGrid").append(makeApp(a)));
 $("appSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();[...$("drawerGrid").children].forEach(el=>el.style.display=el.dataset.app.toLowerCase().includes(q)?"":"none");});
 function openApp(name){currentApp=name;show(win);$("appTitle").textContent=name;const body=$("appBody");body.innerHTML="";
 if(name==="Settings"){body.innerHTML='<h2>Settings</h2><div class="demo-tile" id="securitySetting">🔒 Lock screen and security　›</div><div class="demo-tile">☁ Cloud phone information</div><div class="demo-tile">Storage · Not connected</div>';$("securitySetting").onclick=openSettings;return;}
 if(name==="Camera"){body.innerHTML='<h2>Camera</h2><p>Open your device camera to take a photo. Browser permission is required.</p><button class="save-button" id="takePhoto">Open camera</button><img id="photoPreview" style="display:none;width:100%;margin-top:15px;border-radius:12px">';$("takePhoto").onclick=()=>$("cameraInput").click();return;}
 if(name==="Phone"){body.innerHTML='<h2>Phone</h2><p>Phone calls are not connected in this browser prototype.</p><div class="demo-tile">Dial pad preview</div>';return;}
 const urls={YouTube:"https://m.youtube.com",Facebook:"https://m.facebook.com",Internet:"https://www.google.com","Play Store":"https://play.google.com/store"};
 if(urls[name]){
   body.innerHTML='<div class="embedded-app-toolbar"><span>'+name+'</span><button id="reloadEmbedded">↻</button><button id="openExternal">↗</button></div><div class="embedded-app-loading" id="embeddedStatus">Loading '+name+'…</div><iframe id="embeddedAppFrame" title="'+name+'" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-read; clipboard-write" allowfullscreen style="width:100%;height:calc(100% - 44px);border:0;background:#fff;border-radius:0 0 14px 14px"></iframe>';
   const frame=$("embeddedAppFrame"),status=$("embeddedStatus");
   frame.src=urls[name];
   frame.onload=()=>{status.style.display="none";};
   $("reloadEmbedded").onclick=()=>{status.style.display="grid";frame.src=urls[name];};
   $("openExternal").onclick=()=>window.open(urls[name],"_blank","noopener");
   const timer=setTimeout(()=>{if(status&&status.isConnected){status.innerHTML='This service may block in-app embedding.<br><button id="fallbackExternal" class="save-button">Open in browser</button>';$("fallbackExternal").onclick=()=>window.open(urls[name],"_blank","noopener");}},7000);
   frame.addEventListener("load",()=>clearTimeout(timer),{once:true});
   return;
 }
 }
 $("cameraInput").onchange=e=>{const f=e.target.files[0];if(f){const u=URL.createObjectURL(f);const im=$("photoPreview");if(im){im.src=u;im.style.display="block";}}};
 $("appBack").onclick=()=>show(home);$("appClose").onclick=()=>{currentApp="";show(home);};
 function sideBack(){if(!quick.classList.contains("hidden")||!drawer.classList.contains("hidden")||!$("recentPanel").classList.contains("hidden")){ $("recentPanel").classList.add("hidden");show(home);return;}if(!win.classList.contains("hidden")){currentApp="";show(home);return;}if(!modal.classList.contains("hidden")){modal.classList.add("hidden");return;}if(!home.classList.contains("hidden")){openDrawer();return;}unlock();}
 $("sideBack").onclick=sideBack;
 $("sideHome").onclick=()=>{currentApp="";$("recentPanel").classList.add("hidden");modal.classList.add("hidden");show(home);};
 $("sideRecent").onclick=()=>{const panel=$("recentPanel"),cards=$("recentCards");panel.classList.toggle("hidden");if(!panel.classList.contains("hidden")){cards.innerHTML=currentApp?'<div class="recent-card"><b>'+currentApp+'</b><button id="resumeRecent">Open</button><button id="dismissRecent">×</button></div>':'<p>No recent apps</p>';if(currentApp){$("resumeRecent").onclick=()=>{panel.classList.add("hidden");openApp(currentApp);};$("dismissRecent").onclick=()=>{currentApp="";panel.classList.add("hidden");show(home);};}}};
 $("closeAllApps").onclick=()=>{currentApp="";$("recentPanel").classList.add("hidden");show(home);};
 function updateMute(){ $("sideBar").classList.toggle("is-muted",notificationMuted);$("sideNotifications").textContent=notificationMuted?"🔕":"🔔";$("sideNotifications").title=notificationMuted?"Notifications muted":"Notifications on"; }
 $("sideNotifications").onclick=()=>{notificationMuted=!notificationMuted;localStorage.setItem("bcp-notifications-muted",notificationMuted?"1":"0");updateMute();};
 $("sideAccessibility").onclick=()=>{accessibilityOn=!accessibilityOn;$("sideBar").classList.toggle("accessibility-on",accessibilityOn);document.documentElement.style.fontSize=accessibilityOn?"18px":"";};
 updateMute();
 // Drag the complete right-side rail vertically; clamp it inside the phone viewport.
 let dragRail=false,dragOffset=0;const rail=$("sideBar"),handle=$("sideDrag");
 handle.addEventListener("pointerdown",e=>{dragRail=true;dragOffset=e.clientY-rail.getBoundingClientRect().top;handle.setPointerCapture(e.pointerId);});
 handle.addEventListener("pointermove",e=>{if(!dragRail)return;const shell=$("phoneOS").getBoundingClientRect();let y=e.clientY-shell.top-dragOffset;y=Math.max(35,Math.min(shell.height-rail.offsetHeight-30,y));rail.style.top=y+"px";rail.style.transform="none";});
 handle.addEventListener("pointerup",()=>dragRail=false);handle.addEventListener("pointercancel",()=>dragRail=false);
 // Simple swipe navigation for drawer and quick panel
 let sy=0;document.addEventListener("touchstart",e=>{sy=e.touches[0].clientY},{passive:true});document.addEventListener("touchend",e=>{const dy=e.changedTouches[0].clientY-sy;if(!lock.classList.contains("hidden")&&dy< -70)unlock();else if(!home.classList.contains("hidden")&&dy< -65)openDrawer();else if(!home.classList.contains("hidden")&&dy>90&&sy<80)openQuick();else if(!drawer.classList.contains("hidden")&&dy>65)show(home);else if(!quick.classList.contains("hidden")&&dy< -60)show(home);},{passive:true});
 // Make the navigation pill return to the home screen.
 $("navBar").addEventListener("click",()=>{if(!lock.classList.contains("hidden"))return;show(home);});
})();