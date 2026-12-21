(() => {
 const $=id=>document.getElementById(id), lock=$("lockScreen"),home=$("homeScreen"),drawer=$("appDrawer"),quick=$("quickPanel"),win=$("appWindow"),modal=$("settingsModal");
 const apps=["Phone","Messages","Camera","Gallery","YouTube","Facebook","Internet","Settings","Calendar","Clock","Files","Play Store","bKash","Nagad"];
 const glyph={Phone:"☎",Messages:"●",Camera:"◉",Gallery:"▧",YouTube:"▶",Facebook:"f",Internet:"◉",Settings:"⚙",Calendar:"▦",Clock:"◷",Files:"▤","Play Store":"▷",bKash:"b",Nagad:"N"};
 const cls={Phone:"app-phone",Messages:"app-message",Camera:"app-camera",Gallery:"app-gallery",YouTube:"app-youtube",Facebook:"app-facebook",Internet:"app-browser",Settings:"app-settings"};
 let lockMode=localStorage.getItem("bcp-lock-mode")||"swipe", savedPin=localStorage.getItem("bcp-demo-pin")||"", language="bn";
 function time(){const d=new Date(),t=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});$("statusTime").textContent=t;$("lockTime").textContent=t;$("quickTime").textContent=t;$("lockDate").textContent=d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}).toUpperCase();$("lockDay").textContent=d.toLocaleDateString("en-US",{weekday:"long"});$("homeDate").textContent=d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toUpperCase();$("greeting").textContent=d.getHours()<12?"Good morning":d.getHours()<18?"Good afternoon":"Good evening";}
 time();setInterval(time,15000);
 function show(el){[lock,home,drawer,quick,win].forEach(x=>x.classList.add("hidden"));el.classList.remove("hidden");}
 function unlock(){if(lockMode==="swipe"){show(home);return;}const entry=document.createElement("div");entry.className="lock-entry";entry.innerHTML='<div style="font-size:38px">🔒</div><h2>Enter your PIN</h2><input id="entryPin" type="password" inputmode="numeric" maxlength="8" placeholder="••••"><button id="entryGo">Unlock</button><small style="margin-top:14px;color:#c4d2df">Demo lock on this browser only</small>';lock.append(entry);$("entryGo").onclick=()=>{if($("entryPin").value===savedPin){entry.remove();show(home);}else{$("entryPin").value="";$("entryPin").placeholder="Try again";}};}
 let startY=0;lock.addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});lock.addEventListener("touchend",e=>{if(startY-e.changedTouches[0].clientY>45)unlock();},{passive:true});$("unlockArea").addEventListener("click",unlock);
 $("lockCamera").onclick=()=>openApp("Camera");$("lockTorch").onclick=()=>{$("lockTorch").textContent=$("lockTorch").textContent==="☼"?"✦":"☼";};
 function openDrawer(){show(drawer);} $("drawerHandle").onclick=openDrawer;$("drawerClose").onclick=()=>show(home);
 function openQuick(){show(quick)}$("quickOpen").onclick=openQuick;$("quickClose").onclick=()=>show(home);
 $("openSettings").onclick=()=>{show(home);openSettings();};
 function openSettings(){modal.classList.remove("hidden");document.querySelectorAll('input[name="lockMode"]').forEach(r=>r.checked=r.value===lockMode);credentialUpdate();}
 $("settingsClose").onclick=()=>modal.classList.add("hidden");
 function credentialUpdate(){const m=document.querySelector('input[name="lockMode"]:checked')?.value||lockMode;$("credentialArea").classList.toggle("hidden",m!=="pin");$("credentialLabel").textContent="Set a demo PIN (4–8 digits)";$("credentialInput").placeholder="Enter PIN";}
 document.querySelectorAll('input[name="lockMode"]').forEach(r=>r.addEventListener("change",credentialUpdate));
 $("saveLock").onclick=()=>{const m=document.querySelector('input[name="lockMode"]:checked').value;if(m==="pin"){const p=$("credentialInput").value;if(!/^\d{4,8}$/.test(p)){alert("Please enter 4–8 digits.");return;}savedPin=p;localStorage.setItem("bcp-demo-pin",p);}lockMode=m;localStorage.setItem("bcp-lock-mode",m);modal.classList.add("hidden");alert("Lock preference saved on this browser.");};
 function makeApp(name){const b=document.createElement("button");b.className="app-icon";b.dataset.app=name;const i=document.createElement("i");i.className=cls[name]||"";i.textContent=glyph[name]||"•";const s=document.createElement("span");s.textContent=name;b.append(i,s);b.onclick=()=>openApp(name);return b;}
 apps.forEach(a=>$("drawerGrid").append(makeApp(a)));
 $("appSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();[...$("drawerGrid").children].forEach(el=>el.style.display=el.dataset.app.toLowerCase().includes(q)?"":"none");});
 function openApp(name){show(win);$("appTitle").textContent=name;const body=$("appBody");body.innerHTML="";
 if(name==="Settings"){body.innerHTML='<h2>Settings</h2><div class="demo-tile" id="securitySetting">🔒 Lock screen and security　›</div><div class="demo-tile">☁ Cloud phone information</div><div class="demo-tile">Storage · Not connected</div>';$("securitySetting").onclick=openSettings;return;}
 if(name==="Camera"){body.innerHTML='<h2>Camera</h2><p>Open your device camera to take a photo. Browser permission is required.</p><button class="save-button" id="takePhoto">Open camera</button><img id="photoPreview" style="display:none;width:100%;margin-top:15px;border-radius:12px">';$("takePhoto").onclick=()=>$("cameraInput").click();return;}
 if(name==="Phone"){body.innerHTML='<h2>Phone</h2><p>Phone calls are not connected in this browser prototype.</p><div class="demo-tile">Dial pad preview</div>';return;}
 const urls={YouTube:"https://m.youtube.com",Facebook:"https://m.facebook.com",Internet:"https://www.google.com","Play Store":"https://play.google.com/store"};
 if(urls[name]){body.innerHTML='<h2>'+name+'</h2><p>Open the service in a new browser tab.</p><button class="save-button" id="launchExternal">Open '+name+'</button>';$("launchExternal").onclick=()=>window.open(urls[name],"_blank","noopener");return;}
 body.innerHTML='<h2>'+name+'</h2><p>This is an app placeholder in the BORHAN CLOUD PHONE interface. The real Android app environment is not connected yet.</p><div class="demo-tile">App preview</div>';
 }
 $("cameraInput").onchange=e=>{const f=e.target.files[0];if(f){const u=URL.createObjectURL(f);const im=$("photoPreview");if(im){im.src=u;im.style.display="block";}}};
 $("appBack").onclick=()=>show(home);$("appClose").onclick=()=>show(home);
 // Simple swipe navigation for drawer and quick panel
 let sy=0;document.addEventListener("touchstart",e=>{sy=e.touches[0].clientY},{passive:true});document.addEventListener("touchend",e=>{const dy=e.changedTouches[0].clientY-sy;if(!lock.classList.contains("hidden")&&dy< -70)unlock();else if(!home.classList.contains("hidden")&&dy< -65)openDrawer();else if(!home.classList.contains("hidden")&&dy>90&&sy<80)openQuick();else if(!drawer.classList.contains("hidden")&&dy>65)show(home);else if(!quick.classList.contains("hidden")&&dy< -60)show(home);},{passive:true});
 // Make the navigation pill return to the home screen.
 $("navBar").addEventListener("click",()=>{if(!lock.classList.contains("hidden"))return;show(home);});
})();