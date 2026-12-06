:root{--ink:#0A2540;--aqua:#14AFC4;--deep:#0B7C8F;--foam:#EEF6F8;--amber:#F5A524;--coral:#E5534B;--ok:#1E9E6A;--card:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--foam);color:var(--ink);font:400 16px/1.5 Manrope,system-ui,sans-serif}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 24px;background:var(--ink);color:#fff;position:sticky;top:0;z-index:5}
h1,h2,.big,.huge,b{font-family:Sora,system-ui,sans-serif}
h1{margin:0;font-size:22px;letter-spacing:1px}
nav{display:flex;background:#12365c;border-radius:999px;padding:4px}
.tab{background:none;border:0;color:#bcd;padding:8px 20px;border-radius:999px;font:600 15px Manrope,sans-serif;cursor:pointer}
.tab.on{background:var(--aqua);color:var(--ink)}
main{max-width:1180px;margin:0 auto;padding:24px 16px 64px}
.view{display:none}.view.on{display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:18px}
.card{background:var(--card);border-radius:20px;padding:22px;box-shadow:0 1px 3px #0a254014;display:flex;flex-direction:column;gap:12px}
.wide{grid-column:1/-1}
h2{margin:0;font-size:17px}.sub{margin-top:8px;font-size:15px;color:var(--deep)}
.big{font-size:24px;margin:0}.huge{font-size:48px;margin:0;line-height:1.1}
.note,.lab{margin:0;font-size:14px;color:#52708a}
.tank{position:relative;height:190px;width:130px;margin:4px auto;border:4px solid var(--ink);border-radius:14px 14px 22px 22px;overflow:hidden;background:#f6fbfc}
.tank i{position:absolute;left:0;right:0;bottom:0;height:50%;background:linear-gradient(#35c6d8,var(--deep));transition:height 1.2s,background .6s}
.tank b{position:absolute;inset:0;display:grid;place-items:center;font-size:30px;color:var(--ink);text-shadow:0 0 6px #fff}
.tank.low i{background:linear-gradient(#f8c15c,var(--amber))}
.tank.full i{background:linear-gradient(#f08a84,var(--coral))}
#ohL,#ugL{text-align:center;margin:0}
button{font:600 15px Manrope,sans-serif;background:var(--ink);color:#fff;border:0;border-radius:12px;padding:11px 16px;cursor:pointer}
button:hover{background:var(--deep)}button:focus-visible,input:focus-visible{outline:3px solid var(--aqua);outline-offset:2px}
input[type=text],form input{width:100%;padding:11px 12px;border:2px solid #cfe0e6;border-radius:10px;font:inherit}
.row{display:flex;gap:12px;flex-wrap:wrap}.row label{font-size:14px}
.row input{width:64px;padding:6px;border:2px solid #cfe0e6;border-radius:8px}
.chk{display:flex;gap:8px;align-items:center;font-weight:600}
form{display:flex;flex-direction:column;gap:10px}
ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px}
#alerts,#tkL,#rN,#iss{list-style:none;padding:0;max-height:220px;overflow:auto}
#alerts li,#rN li,#iss li{padding:9px 12px;border-radius:10px;background:var(--foam);font-size:14px}
#alerts li.warn{border-left:5px solid var(--amber)}#alerts li.bad{border-left:5px solid var(--coral)}#alerts li.ok{border-left:5px solid var(--ok)}
#chart{display:flex;align-items:flex-end;gap:12px;height:150px}
#chart div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;height:100%;font-size:12px}
#chart i{width:100%;max-width:56px;background:var(--aqua);border-radius:8px 8px 0 0;transition:height .6s}
#chart div:last-child i{background:var(--ink)}
.stats{display:flex;gap:24px;flex-wrap:wrap;font-size:14px}.stats b{font-size:22px;margin-right:4px}
.sim{display:flex;gap:8px;flex-wrap:wrap}
.hero{background:var(--ink);color:#fff}.hero .note{color:#bcd}
.bar{height:14px;background:#dcebf0;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:var(--aqua);transition:width 1.2s}
.ok{color:var(--ok)}.warn{color:var(--amber)}.bad{color:var(--coral)}
.hero .ok{color:#6ee7b7}.hero .warn{color:#fcd34d}.hero .bad{color:#fca5a5}
#toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,120px);background:var(--ink);color:#fff;padding:12px 20px;border-radius:12px;transition:transform .3s;z-index:9;max-width:90vw}
#toast.show{transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}