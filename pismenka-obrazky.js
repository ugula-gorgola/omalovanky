/* Písmenka: zvířátka dne. Každý obrázek je scéna 480×360 rozdělená na části (class="p"),
   které se vybarvují po jedné. data-g: b = okolí, a = zvířátko, e = oči (vždy poslední).
   Zvířátko kouká doprava (běží k dvířkům vpravo). Pro běh: data-sw = kmitající noha (směr ±1, střed data-pv),
   data-wg = ocas (střed otáčení), data-hd = hlava. foot = bod u nohou, zs = měřítko v zoo. */
(function(){
"use strict";
function part(g, f, s){ return '<g class="p" data-g="' + g + '" data-f="' + f + '">' + s + '</g>'; }
function b(f, s){ return part("b", f, s); }
function a(f, s){ return part("a", f, s); }
function eyes(s){ return part("e", "#2b2140", s); }
function sw(dir, x, y, s){ return '<g data-sw="' + dir + '" data-pv="' + x + ' ' + y + '">' + s + '</g>'; }
function cloud(x, y, k){ return b("#ffffff", '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 26 q-18 0 -16 -14 q2 -14 20 -12 q6 -16 26 -12 q16 -10 28 6 q20 0 20 16 q0 16 -18 16z"/>'); }
function sun(x, y, c1, c2){
  var r = "", i;
  for (i = 0; i < 8; i++) r += '<rect x="' + (x-4) + '" y="' + (y-50) + '" width="8" height="14" rx="4" transform="rotate(' + (i*45) + ' ' + x + ' ' + y + ')"/>';
  return b(c1, '<circle cx="' + x + '" cy="' + y + '" r="30"/>') + b(c2, r);
}
function flower(x, y, r, c){
  var d = r*1.35, p = [[0,-d],[-d*0.95,-d*0.3],[d*0.95,-d*0.3],[-d*0.6,d*0.8],[d*0.6,d*0.8]], s = "", i;
  for (i = 0; i < 5; i++) s += '<circle cx="' + (x+p[i][0]).toFixed(1) + '" cy="' + (y+p[i][1]).toFixed(1) + '" r="' + r + '"/>';
  return '<path d="M' + x + ' ' + (y+d+r) + ' v' + (r*2.4).toFixed(0) + '" fill="none"/>' + b(c, s) + '<circle cx="' + x + '" cy="' + y + '" r="' + (r*0.65).toFixed(1) + '" fill="#ffe14d" stroke-width="2"/>';
}
function grass(pts){ var s = "", i; for (i = 0; i < pts.length; i++) s += '<path d="M' + pts[i][0] + ' ' + pts[i][1] + ' l5 -16 5 12 5 -15 6 19z"/>'; return b("#3f9f56", s); }
function butterfly(x, y){
  return b("#ff8a5b", '<path d="M' + (x-1) + ' ' + y + ' q-20 -22 -24 2 q-2 16 24 12z"/>') + b("#ffb14d", '<path d="M' + (x+1) + ' ' + y + ' q20 -22 24 2 q2 16 -24 12z"/>') +
    '<path d="M' + x + ' ' + (y-6) + ' v24 M' + x + ' ' + (y-6) + ' q-4 -8 -8 -8 M' + x + ' ' + (y-6) + ' q4 -8 8 -8" fill="none" stroke-width="2.5"/>';
}
function bird(x, y, c){ return b(c, '<path d="M' + x + ' ' + y + ' q10 -12 22 -4 q10 -8 20 2 q-12 0 -18 8 q-8 -8 -24 -6z"/>'); }
function pine(x, y, k){
  return b("#8a5a33", '<rect x="' + (x-6*k) + '" y="' + (y-22*k) + '" width="' + (12*k) + '" height="' + (22*k) + '"/>') +
    b("#3f9f56", '<path transform="translate(' + x + ' ' + (y-20*k) + ') scale(' + k + ')" d="M-34 0 L-14 -30 L-26 -30 L-8 -58 L-18 -58 L0 -90 L18 -58 L8 -58 L26 -30 L14 -30 L34 0Z"/>');
}

/* ---------- 1) LEV na savaně ---------- */
var mane = "", i, ang;
for (i = 0; i < 13; i++){ ang = i/13*Math.PI*2; mane += '<circle cx="' + (322+52*Math.cos(ang)).toFixed(1) + '" cy="' + (168+52*Math.sin(ang)).toFixed(1) + '" r="17"/>'; }
var LION_BG =
  b("#aee3ff", '<rect x="-2" y="-2" width="484" height="364"/>') +
  b("#b9a6e0", '<path d="M250 215 L330 110 L372 160 L400 132 L470 215Z"/>') +
  b("#ffffff", '<path d="M330 110 L312 134 L324 142 L334 132 L346 142 L352 136Z"/>') +
  sun(70, 62, "#ffd84d", "#ffb93a") + cloud(150, 52, 1) + cloud(344, 38, 0.8) + bird(236, 52, "#5c6fd6") +
  b("#cfe89a", '<path d="M-2 232 Q110 176 232 224 T482 206 V362 H-2Z"/>') +
  b("#8a5a33", '<path d="M40 270 Q52 214 44 156 L60 156 Q64 214 62 270Z"/>') +
  b("#4fae5c", '<ellipse cx="14" cy="164" rx="32" ry="14"/>') + b("#4fae5c", '<ellipse cx="94" cy="162" rx="36" ry="15"/>') + b("#6cc65c", '<ellipse cx="52" cy="138" rx="54" ry="21"/>') +
  b("#57b85f", '<path d="M396 266 q-8 -24 16 -24 q6 -20 28 -10 q24 -6 24 20 q14 6 6 18z"/>') +
  b("#57b85f", '<path d="M112 266 q-6 -18 12 -18 q8 -14 24 -5 q16 -3 14 14 q7 6 0 11z"/>') +
  b("#9ed67a", '<path d="M-2 278 Q120 252 250 272 T482 264 V362 H-2Z"/>') +
  b("#6ec3f0", '<ellipse cx="84" cy="326" rx="62" ry="17"/>') +
  b("#b9b3c9", '<path d="M368 316 q4 -26 30 -24 q24 0 26 24z"/>') +
  grass([[150,312],[430,330],[296,338],[20,300]]) +
  flower(206, 324, 7, "#ff6b8b") + flower(340, 329, 6, "#a66cf0") + flower(452, 286, 5.5, "#ffb14d") + butterfly(419, 120);
var LION =
  sw(-1, 210, 240, a("#e09a2c", '<rect x="198" y="236" width="24" height="56" rx="11"/>') + a("#ffe2a3", '<ellipse cx="214" cy="294" rx="16" ry="9"/>')) +
  sw(1, 304, 240, a("#e09a2c", '<rect x="292" y="236" width="24" height="56" rx="11"/>') + a("#ffe2a3", '<ellipse cx="308" cy="294" rx="16" ry="9"/>')) +
  '<g data-wg="178 202" data-wo="100% 100%">' + a("#f6b443", '<path d="M176 208 Q136 198 126 164 L138 160 Q148 188 180 196Z"/>') + a("#b86a1f", '<ellipse cx="128" cy="152" rx="13" ry="18" transform="rotate(-18 128 152)"/>') + '</g>' +
  a("#f6b443", '<ellipse cx="236" cy="226" rx="76" ry="43"/>') + a("#ffe2a3", '<ellipse cx="232" cy="246" rx="44" ry="18"/>') +
  sw(1, 187, 240, a("#f6b443", '<rect x="174" y="236" width="26" height="60" rx="12"/>') + a("#ffe2a3", '<ellipse cx="190" cy="298" rx="17" ry="9.5"/>')) +
  sw(-1, 279, 240, a("#f6b443", '<rect x="266" y="236" width="26" height="60" rx="12"/>') + a("#ffe2a3", '<ellipse cx="282" cy="298" rx="17" ry="9.5"/>')) +
  '<g data-hd="322 200">' + a("#b86a1f", mane) + a("#d5852b", '<circle cx="322" cy="168" r="52"/>') +
    a("#f6b443", '<circle cx="288" cy="124" r="15"/>') + a("#f6b443", '<circle cx="356" cy="124" r="15"/>') + a("#ffb6a3", '<circle cx="288" cy="125" r="7"/><circle cx="356" cy="125" r="7"/>') +
    a("#f9c15a", '<circle cx="322" cy="170" r="41"/>') + a("#fff0cf", '<ellipse cx="322" cy="187" rx="23" ry="16"/>') +
    a("#ff9eb5", '<circle cx="293" cy="182" r="7" stroke-width="2"/><circle cx="351" cy="182" r="7" stroke-width="2"/>') +
    a("#7a3e1d", '<path d="M313 176 h18 q2 0 1 3 l-8 8 q-2 2 -4 0 l-8 -8 q-1 -3 1 -3z"/>') +
    '<path d="M322 188 v5 M322 193 q-8 8 -14 1 M322 193 q8 8 14 1" fill="none" stroke-width="2.5"/>' +
    eyes('<ellipse cx="306" cy="160" rx="5.5" ry="6.5"/><ellipse cx="338" cy="160" rx="5.5" ry="6.5"/>') +
    '<g stroke="none" fill="#fff"><circle cx="308" cy="157.5" r="2"/><circle cx="340" cy="157.5" r="2"/></g>' +
  '</g>';

/* ---------- 2) LIŠKA v lese ---------- */
var FOX_BG =
  b("#bfe6ff", '<rect x="-2" y="-2" width="484" height="364"/>') +
  sun(410, 58, "#ffd84d", "#ffb93a") + cloud(60, 44, 1) + cloud(230, 30, 0.75) + bird(150, 96, "#7a5cc9") +
  b("#8fcf9a", '<path d="M-2 210 Q60 150 130 196 Q200 140 280 190 Q360 150 482 200 V362 H-2Z"/>') +
  b("#b7e3a0", '<path d="M-2 240 Q120 204 250 232 T482 222 V362 H-2Z"/>') +
  pine(52, 262, 1.25) + pine(128, 240, 0.8) + pine(440, 250, 1.05) +
  b("#8fd17f", '<path d="M-2 282 Q120 258 250 276 T482 268 V362 H-2Z"/>') +
  b("#a8733f", '<path d="M372 318 V290 h44 v28z"/>') + b("#e8c48f", '<ellipse cx="394" cy="290" rx="22" ry="8"/>') +
  '<path d="M80 334 v-14 h12 v14z" fill="#fff8ea"/>' + b("#e8423f", '<path d="M68 322 q18 -30 36 0z"/>') +
  '<path d="M300 344 v-12 h10 v12z" fill="#fff8ea"/>' + b("#e8423f", '<path d="M290 334 q15 -26 30 0z"/>') +
  b("#57b85f", '<path d="M150 300 q-6 -18 12 -18 q8 -14 24 -5 q16 -3 14 14 q7 6 0 11z"/>') +
  b("#b9b3c9", '<path d="M430 338 q4 -22 26 -20 q20 0 22 20z"/>') +
  grass([[20,316],[236,330],[344,312],[130,340]]) +
  flower(200, 330, 6, "#ffb14d") + flower(36, 340, 5.5, "#a66cf0") + flower(456, 300, 5.5, "#ff6b8b") + butterfly(330, 110);
var FOX =
  sw(-1, 205, 246, a("#d97428", '<rect x="196" y="240" width="18" height="44" rx="8"/>') + a("#5a3320", '<rect x="196" y="274" width="18" height="24" rx="8"/>')) +
  sw(1, 285, 246, a("#d97428", '<rect x="276" y="240" width="18" height="44" rx="8"/>') + a("#5a3320", '<rect x="276" y="274" width="18" height="24" rx="8"/>')) +
  '<g data-wg="182 224" data-wo="100% 70%">' + a("#f08a3c", '<path d="M184 236 Q124 256 92 206 Q112 166 150 192 Q168 204 188 210Z"/>') + a("#ffffff", '<path d="M92 206 Q100 180 126 182 Q112 198 120 220 Q102 220 92 206Z"/>') + '</g>' +
  a("#f08a3c", '<ellipse cx="236" cy="230" rx="66" ry="34"/>') + a("#fff3e0", '<ellipse cx="240" cy="246" rx="40" ry="15"/>') +
  sw(1, 187, 246, a("#f08a3c", '<rect x="178" y="240" width="19" height="46" rx="8"/>') + a("#6b3a1f", '<rect x="178" y="276" width="19" height="24" rx="8"/>')) +
  sw(-1, 267, 246, a("#f08a3c", '<rect x="258" y="240" width="19" height="46" rx="8"/>') + a("#6b3a1f", '<rect x="258" y="276" width="19" height="24" rx="8"/>')) +
  '<g data-hd="318 214">' +
    a("#f08a3c", '<path d="M284 166 L278 112 L316 148Z"/>') + a("#f08a3c", '<path d="M352 166 L360 112 L322 148Z"/>') +
    a("#5a3320", '<path d="M288 152 L286 126 L304 144Z"/><path d="M348 152 L352 126 L334 144Z"/>') +
    a("#f08a3c", '<path d="M270 170 Q274 136 318 136 Q362 136 366 170 Q364 196 318 218 Q272 196 270 170Z"/>') +
    a("#ffffff", '<path d="M272 178 Q296 174 318 196 L318 218 Q280 202 272 178Z"/><path d="M364 178 Q340 174 318 196 L318 218 Q356 202 364 178Z"/>') +
    a("#ff9eb5", '<circle cx="288" cy="188" r="6" stroke-width="2"/><circle cx="348" cy="188" r="6" stroke-width="2"/>') +
    a("#3d2b56", '<ellipse cx="318" cy="198" rx="8" ry="6"/>') +
    eyes('<ellipse cx="301" cy="170" rx="5.5" ry="6.5"/><ellipse cx="335" cy="170" rx="5.5" ry="6.5"/>') +
    '<g stroke="none" fill="#fff"><circle cx="303" cy="167.5" r="2"/><circle cx="337" cy="167.5" r="2"/></g>' +
  '</g>';

/* ---------- 3) TUČŇÁK na ledu ---------- */
var flakes = "", fp = [[40,150],[120,96],[206,128],[300,70],[372,140],[450,104],[190,40]];
for (i = 0; i < fp.length; i++) flakes += '<circle cx="' + fp[i][0] + '" cy="' + fp[i][1] + '" r="5" stroke-width="2"/>';
var PEN_BG =
  b("#cfeeff", '<rect x="-2" y="-2" width="484" height="364"/>') +
  sun(64, 60, "#ffe9a3", "#ffd15c") + cloud(150, 40, 0.9) + cloud(350, 30, 1) + bird(250, 100, "#7f97c9") +
  b("#c9c2ef", '<path d="M-2 200 L70 120 L120 170 L160 140 L230 200Z"/>') + b("#b9a6e0", '<path d="M250 200 L340 104 L390 160 L420 136 L482 196 V204Z"/>') +
  b("#7cc4ee", '<path d="M-2 196 H482 V250 H-2Z"/>') +
  b("#e3f3ff", '<path d="M40 232 L60 198 L84 214 L100 196 L124 232Z"/>') + b("#e3f3ff", '<path d="M372 230 L392 190 L414 212 L432 200 L452 230Z"/>') +
  b("#f4fbff", '<ellipse cx="222" cy="232" rx="42" ry="8"/>') + b("#ff9a4d", '<path d="M300 224 q14 -22 30 -6 l12 -8 v20 l-12 -6 q-14 14 -30 0z"/>') +
  b("#e6f4ff", '<path d="M-2 262 Q120 236 250 254 T482 246 V362 H-2Z"/>') +
  b("#d7ecfb", '<path d="M26 300 Q26 244 76 244 Q126 244 126 300Z"/>') + b("#5f7fa8", '<path d="M60 300 V282 Q60 268 76 268 Q92 268 92 282 V300Z"/>') +
  pine(430, 296, 0.9) +
  b("#ffffff", '<circle cx="388" cy="300" r="20"/>') + b("#ffffff", '<circle cx="388" cy="268" r="14"/>') +
  b("#3d2b56", '<path d="M374 258 h28 v-4 h-6 v-16 h-16 v16 h-6z"/>') + b("#e8423f", '<path d="M374 278 q14 8 28 0 l2 8 q-16 9 -32 0z"/>') +
  '<path d="M388 268 l12 3 -12 3z" fill="#ff9a4d" stroke-width="2"/>' +
  b("#f8fcff", '<path d="M-2 300 Q120 278 250 292 T482 284 V362 H-2Z"/>') +
  b("#e8423f", '<path d="M136 318 h54 l10 -10 v18 h-64z"/>') + '<path d="M132 334 h74 M146 326 v8 M190 326 v8" fill="none"/>' +
  '<path d="M330 344 v-40" fill="none"/>' + b("#ffd84d", '<path d="M330 304 l30 8 -30 10z"/>') +
  b("#d7ecfb", '<path d="M20 344 q6 -20 28 -18 q20 0 24 18z"/>') + b("#d7ecfb", '<path d="M430 346 q4 -16 22 -14 q16 0 20 14z"/>') +
  b("#9fd3f5", flakes);
var PEN =
  sw(1, 224, 288, a("#ff9a4d", '<ellipse cx="226" cy="296" rx="18" ry="8"/>')) +
  sw(-1, 258, 288, a("#ff9a4d", '<ellipse cx="260" cy="296" rx="18" ry="8"/>')) +
  sw(-1, 204, 206, a("#3b4a6b", '<ellipse cx="198" cy="234" rx="12" ry="36" transform="rotate(16 198 234)"/>')) +
  a("#3b4a6b", '<ellipse cx="240" cy="232" rx="46" ry="62"/>') + a("#ffffff", '<ellipse cx="248" cy="244" rx="30" ry="46"/>') +
  sw(1, 280, 206, a("#4c5f88", '<ellipse cx="286" cy="236" rx="12" ry="36" transform="rotate(-20 286 236)"/>')) +
  '<g data-hd="244 200">' +
    a("#3b4a6b", '<circle cx="244" cy="160" r="38"/>') + a("#ffffff", '<ellipse cx="254" cy="166" rx="25" ry="23"/>') +
    a("#2fb7a8", '<path d="M204 190 Q244 208 286 190 L288 204 Q244 224 202 204Z"/><path d="M212 204 l-6 34 h18 l4 -30z"/>') +
    a("#e8423f", '<path d="M206 152 Q244 92 284 152 Q244 138 206 152Z"/>') + a("#ffd84d", '<circle cx="245" cy="108" r="11"/>') +
    a("#ff9a4d", '<path d="M270 164 L298 172 L270 181Z"/>') + a("#ff9eb5", '<circle cx="262" cy="182" r="6" stroke-width="2"/>') +
    eyes('<ellipse cx="246" cy="158" rx="5" ry="6"/><ellipse cx="266" cy="158" rx="5" ry="6"/>') +
    '<g stroke="none" fill="#fff"><circle cx="248" cy="155.5" r="1.8"/><circle cx="268" cy="155.5" r="1.8"/></g>' +
  '</g>';


/* ================= ZÁSOBA DALŠÍCH ZVÍŘÁTEK (2026-12-10) =================
   Stavebnice: quad() = čtyřnožec (tělo, 4 nohy, ocas, hlava), scene() = okolí. */
function C(x,y,r,ex){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+(ex||'')+'/>'; }
function E(x,y,rx,ry,rot){ return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+(rot ? ' transform="rotate('+rot+' '+x+' '+y+')"' : '')+'/>'; }
function R(x,y,w,h,r){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'"/>'; }
function P(d){ return '<path d="'+d+'"/>'; }
function L(d,w){ return '<path d="'+d+'" fill="none" stroke-width="'+(w||2.5)+'"/>'; }
function dots(c, s){ return '<g stroke="none" fill="'+c+'">'+s+'</g>'; }
function tl(px,py,s){ return '<g data-wg="'+px+' '+py+'">'+s+'</g>'; }
function hd(px,py,s){ return '<g data-hd="'+px+' '+py+'">'+s+'</g>'; }
function ey(x1,x2,y,r){ r = r||5.5; return eyes(E(x1,y,r,r+1)+E(x2,y,r,r+1)) + dots("#fff", C(x1+2,y-2.5,(r*0.36).toFixed(1))+C(x2+2,y-2.5,(r*0.36).toFixed(1))); }
function chk(x1,x2,y,r){ r = r||7; return a("#ff9eb5", C(x1,y,r,' stroke-width="2"')+(x2 !== x1 ? C(x2,y,r,' stroke-width="2"') : "")); }
function smile(x,y){ return L('M'+x+' '+y+' v5 M'+x+' '+(y+5)+' q-8 8 -14 1 M'+x+' '+(y+5)+' q8 8 14 1'); }
function leg(dir, x, o, col){
  var w = o.lw, h = o.lh, y = o.ly, s = a(col, R(x,y,w,h,w/2-1));
  if (o.hoof === "paw") s += a(o.f, E(x+w/2+4, y+h, (w*0.66).toFixed(1), 9));
  else s += a(o.f, R(x, y+h-o.hh, w, o.hh, Math.min(7, w/2-1)));
  return sw(dir, x+w/2, y+4, s);
}
function quad(o){
  o.lw = o.lw||24; o.lh = o.lh||60; o.ly = o.ly||238; o.hh = o.hh||16; o.d = o.d||o.c; o.f = o.f||o.c;
  var bx = 236, by = o.by||226, rx = o.rx||74, ry = o.ry||42, x1 = o.x1||176, x2 = o.x2||268, g = o.gap||22;
  var far = {lw:o.lw-2, lh:o.lh-4, ly:o.ly, hh:o.hh, hoof:o.hoof, f:o.f2||o.f};
  return leg(-1, x1+g, far, o.d) + leg(1, x2+g, far, o.d) + (o.tail||"") + (o.under||"") +
    (o.body || a(o.c, E(bx,by,rx,ry))) + (o.bl ? a(o.bl, E(bx-4, (by+ry*0.45).toFixed(0), (rx*0.58).toFixed(0), (ry*0.42).toFixed(0))) : "") + (o.over||"") +
    leg(1, x1, o, o.lc||o.c) + leg(-1, x2, o, o.lc||o.c) + (o.head||"");
}

/* ---- kulisy ---- */
function bush(x,y,c){ return b(c||"#57b85f", P("M"+x+" "+y+" q-8 -24 16 -24 q6 -20 28 -10 q24 -6 24 20 q14 6 6 18z")); }
function rock(x,y,c){ return b(c||"#b9b3c9", P("M"+x+" "+y+" q4 -26 30 -24 q24 0 26 24z")); }
function pond(x,y,rx,ry,c){ return b(c||"#6ec3f0", E(x,y,rx,ry)); }
function tree(x,y,k,c,ap){
  k = k||1;
  return b("#8a5a33", R(x-7*k, y-44*k, 14*k, 44*k)) + b(c||"#4fae5c", C(x-20*k,y-58*k,24*k)+C(x+20*k,y-58*k,24*k)+C(x,y-80*k,28*k)) +
    (ap ? b(ap, C(x-18*k,y-60*k,6*k)+C(x+16*k,y-54*k,6*k)+C(x+2*k,y-86*k,6*k)) : "");
}
function acacia(x){
  return b("#8a5a33", P("M"+(x-12)+" 270 Q"+x+" 214 "+(x-8)+" 156 L"+(x+8)+" 156 Q"+(x+12)+" 214 "+(x+10)+" 270Z")) +
    b("#4fae5c", E(x-38,164,32,14)) + b("#4fae5c", E(x+42,162,36,15)) + b("#6cc65c", E(x,138,54,21));
}
function mush(x,y,c){ return '<path d="M'+(x-6)+' '+y+' v-14 h12 v14z" fill="#fff8ea"/>' + b(c||"#e8423f", P("M"+(x-18)+" "+(y-12)+" q18 -30 36 0z")); }
function palm(x,y){
  var tx = x+2, ty = y-104;
  return b("#a8733f", P("M"+(x-7)+" "+y+" Q"+(x+4)+" "+(y-50)+" "+(x-4)+" "+ty+" L"+(x+8)+" "+ty+" Q"+(x+18)+" "+(y-50)+" "+(x+9)+" "+y+"Z")) +
    b("#3f9f56", P("M"+tx+" "+ty+" q-40 -26 -62 6 q34 -12 62 6z")+P("M"+tx+" "+ty+" q40 -26 62 6 q-34 -12 -62 6z")) +
    b("#6cc65c", P("M"+tx+" "+ty+" q-26 -44 -52 -30 q30 2 52 34z")+P("M"+tx+" "+ty+" q26 -44 52 -30 q-30 2 -52 34z"));
}
function cactus(x,y){ return b("#57b85f", P("M"+(x-8)+" "+y+" v-28 h-10 q-8 0 -8 -8 v-18 h10 v14 h8 v-26 q0 -8 8 -8 q8 0 8 8 v18 h8 v-12 h10 v16 q0 8 -8 8 h-10 v36z")); }
function barn(x,y,c1,c2){
  return b(c1||"#e8423f", R(x,y-50,70,50)) + b(c2||"#8a5a33", P("M"+(x-8)+" "+(y-50)+" L"+(x+35)+" "+(y-84)+" L"+(x+78)+" "+(y-50)+"Z")) + b("#ffe9b0", R(x+24,y-30,22,30));
}
function fenceP(x,y,n){ var s = "", i; for (i = 0; i < n; i++) s += R(x+i*16, y-26, 9, 26, 3); return b("#f1e3b6", s + R(x-4, y-18, n*16+2, 6, 2)); }
function hay(x,y){ return b("#ffd84d", P("M"+x+" "+y+" q-4 -40 30 -40 q34 0 30 40z")); }
function reeds(x,y){ return L("M"+x+" "+y+" v-30 M"+(x+12)+" "+y+" v-22") + b("#8a5a33", R(x-3.5,y-46,7,18,3)+R(x+8.5,y-38,7,18,3)); }
function lily(x,y){ return b("#57b85f", E(x,y,16,6)) + b("#ff9eb5", C(x,y-4,5)); }
function iceb(x,y){ return b("#e3f3ff", P("M"+x+" "+y+" l20 -34 l24 16 l16 -18 l24 36z")); }
function mount(x,y,c){ return b(c||"#b9a6e0", P("M"+x+" "+y+" l80 -105 l42 50 l28 -28 l70 83z")) + b("#ffffff", P("M"+(x+80)+" "+(y-105)+" l-18 24 l12 8 l10 -10 l12 10 l6 -6z")); }
function stump(x,y){ return b("#a8733f", P("M"+x+" "+y+" v-28 h44 v28z")) + b("#e8c48f", E(x+22,y-28,22,8)); }
function snowf(pts){ var s = "", i; for (i = 0; i < pts.length; i++) s += C(pts[i][0], pts[i][1], 5, ' stroke-width="2"'); return b("#9fd3f5", s); }
function stars(pts){ var s = "", i; for (i = 0; i < pts.length; i++) s += P("M"+pts[i][0]+" "+(pts[i][1]-8)+" l2.5 5.5 6 0.5 -4.5 4 1.5 6 -5.5 -3.2 -5.5 3.2 1.5 -6 -4.5 -4 6 -0.5z"); return b("#ffd84d", s); }
function bamboo(x,y,h){
  var s = "", i, n = Math.round(h/30);
  for (i = 0; i < n; i++) s += R(x-6, y-(i+1)*30, 12, 30, 3);
  return b("#7cc47a", s) + b("#3f9f56", P("M"+(x+6)+" "+(y-h+34)+" q26 -16 40 -4 q-22 10 -40 4z")+P("M"+(x-6)+" "+(y-h+14)+" q-26 -16 -40 -4 q22 10 40 4z"));
}
function ball(x,y,r,c){ return b(c, C(x,y,r)); }
var FR = [
  function(){ return grass([[150,312],[430,330],[296,338],[20,300]]) + flower(206,324,7,"#ff6b8b") + flower(340,329,6,"#a66cf0") + flower(452,286,5.5,"#ffb14d") + butterfly(419,120); },
  function(){ return grass([[20,316],[236,330],[344,312],[130,340]]) + flower(200,330,6,"#ffb14d") + flower(36,340,5.5,"#a66cf0") + flower(456,300,5.5,"#ff6b8b") + butterfly(206,116); },
  function(){ return grass([[60,330],[180,340],[420,318],[310,334]]) + flower(110,326,6,"#ff6b8b") + flower(250,340,6,"#6ec3f0") + flower(400,340,5.5,"#a66cf0") + butterfly(190,108); }
];
function scene(o){
  var cl = o.cl || [150,52,344,38,236,52];
  return b(o.sky||"#aee3ff", '<rect x="-2" y="-2" width="484" height="364"/>') + (o.back||"") +
    sun(o.sun||70, 62, o.s1||"#ffd84d", o.s2||"#ffb93a") + cloud(cl[0], cl[1], 1) + cloud(cl[2], cl[3], 0.8) + bird(cl[4], cl[5], o.bc||"#5c6fd6") +
    b(o.g1, P("M-2 232 Q110 176 232 224 T482 206 V362 H-2Z")) + (o.mid||"") +
    b(o.g2, P("M-2 278 Q120 252 250 272 T482 264 V362 H-2Z")) + (o.front||"") + (o.fr === -1 ? "" : FR[o.fr||0]());
}
var CL2 = [60,44,230,30,150,96], CL3 = [120,40,300,56,210,100];
var SAV1 = "#e9dc9a", SAV2 = "#cfe08a", LES1 = "#8fcf9a", LES2 = "#8fd17f", LOU1 = "#b7e3a0", LOU2 = "#9ed67a";

/* ---- 4) SLON ---- */
var SLON = quad({c:"#a9b4c8", d:"#93a0b8", f:"#7f8ca6", lw:30, lh:54, ly:244, hh:13, rx:82, ry:50, by:218, x1:170, x2:262, gap:24,
  tail: tl(158,214, a("#93a0b8", P("M160 208 Q138 226 138 256 L146 258 Q148 232 166 218Z")) + a("#7f8ca6", E(141,262,7,10))),
  head: hd(322,200,
    a("#c3cce0", E(270,160,28,42)) + a("#c3cce0", E(374,160,28,42)) + a("#ffb6c8", E(272,162,14,26)+E(372,162,14,26)) +
    a("#ffffff", P("M298 192 q-12 24 2 40 q6 -16 10 -36z")+P("M346 192 q12 24 -2 40 q-6 -16 -10 -36z")) +
    a("#a9b4c8", C(322,164,44)) +
    a("#b7c1d6", P("M308 176 Q304 240 330 256 Q356 262 360 236 L346 232 Q344 244 334 240 Q328 230 336 176Z")) +
    L("M312 206 h14 M314 222 h13", 2) + chk(290,354,180) + ey(304,340,154)) });
var SLON_BG = scene({g1:SAV1, g2:SAV2, back: mount(250,215), mid: palm(52,268) + bush(396,266,"#8fc46a") + bush(112,266,"#8fc46a"),
  front: pond(84,326,62,17) + rock(368,316) + bird(214,100,"#ff8a5b")});

/* ---- 5) MEDVĚD a jeho příbuzní ---- */
function bear(o){
  var ex = o.ex||36, ey0 = o.ey||128, er = o.er||18;
  return quad({c:o.c, d:o.d, lc:o.lc, f:o.f, hoof:"paw", bl:o.bl, lw:28, lh:54, ly:244, rx:78, ry:46, by:224, x1:172, x2:264, gap:22,
    tail: tl(160,216, a(o.d, C(160,214,13))), over:o.over,
    head: hd(322,202, a(o.e||o.c, C(322-ex,ey0,er)) + a(o.e||o.c, C(322+ex,ey0,er)) + a(o.ei, C(322-ex,ey0+1,er/2)+C(322+ex,ey0+1,er/2)) + a(o.c, C(322,166,46)) + (o.pre||"") +
      a(o.m, E(322,186,25,19)) + a(o.n||"#3d2b56", E(322,178,o.nr||9,o.nr ? o.nr*1.25 : 6.5)) + L("M322 186 v6 M322 192 q-8 8 -14 1 M322 192 q8 8 14 1") + chk(286,358,186) + ey(305,339,158) + (o.post||"")) });
}
var MEDVED = bear({c:"#9a6a44", d:"#85573a", f:"#e8c9a0", bl:"#c99a6b", ei:"#e8c9a0", m:"#e8c9a0"});
var MEDVED_BG = scene({sky:"#bfe6ff", sun:410, cl:CL2, bc:"#7a5cc9", g1:LES1, g2:LES2,
  mid: pine(52,262,1.25) + pine(128,240,0.8) + pine(440,250,1.05) + bush(150,300),
  front: stump(372,318) + mush(80,334) + mush(300,344,"#ffb14d") + b("#ffb14d", P("M30 300 h30 v-22 q-15 -10 -30 0z")) + b("#8a5a33", R(26,272,38,8,3)), fr:1});
var LEDNI = bear({c:"#eaf3ff", d:"#d3e3f7", f:"#ffffff", bl:"#ffffff", ei:"#ffc2d1", m:"#ffffff",
  post: a("#e8423f", P("M286 206 Q322 224 358 206 L360 218 Q322 238 284 218Z")+P("M294 218 l-6 30 h16 l4 -26z"))});
var LEDNI_BG = b("#cfeeff", '<rect x="-2" y="-2" width="484" height="364"/>') +
  sun(410, 60, "#ffe9a3", "#ffd15c") + cloud(60, 40, 0.9) + cloud(230, 30, 1) + bird(150, 100, "#7f97c9") +
  mount(-10,200,"#c9c2ef") + b("#b9a6e0", P("M250 200 L340 104 L390 160 L420 136 L482 196 V204Z")) +
  b("#7cc4ee", P("M-2 196 H482 V250 H-2Z")) + iceb(40,232) + iceb(360,230) +
  b("#ff9a4d", P("M190 226 q14 -22 30 -6 l12 -8 v20 l-12 -6 q-14 14 -30 0z")) +
  b("#e6f4ff", P("M-2 262 Q120 236 250 254 T482 246 V362 H-2Z")) +
  b("#d7ecfb", P("M26 300 Q26 244 76 244 Q126 244 126 300Z")) + b("#5f7fa8", P("M60 300 V282 Q60 268 76 268 Q92 268 92 282 V300Z")) +
  b("#f8fcff", P("M-2 300 Q120 278 250 292 T482 284 V362 H-2Z")) +
  L("M340 344 v-40") + b("#e8423f", P("M340 304 l30 8 -30 10z")) +
  b("#d7ecfb", P("M20 344 q6 -20 28 -18 q20 0 24 18z")) + b("#d7ecfb", P("M410 346 q4 -16 22 -14 q16 0 20 14z")) +
  b("#6ec3f0", E(160,336,34,10)) + b("#ff9a4d", P("M150 334 q10 -8 18 0 l6 -4 v10 l-6 -4 q-8 6 -18 -2z")) +
  snowf([[40,150],[120,96],[206,128],[300,70],[372,140],[450,104],[190,40]]);
var PANDA = bear({c:"#f7f7fb", d:"#3d3d55", lc:"#55556b", f:"#3d3d55", e:"#3d3d55", ei:"#6b6b82", m:"#ffffff",
  pre: a("#8a8aa3", E(304,158,13,16,-15)+E(340,158,13,16,15))});
var PANDA_BG = scene({sky:"#bfe6ff", sun:410, cl:CL2, g1:"#8fd9a0", g2:"#a8e08f", back: mount(-20,215,"#c9c2ef"),
  mid: bamboo(40,270,180) + bamboo(86,262,150) + bamboo(440,266,170) + bush(130,300,"#3f9f56"),
  front: rock(360,322) + b("#7cc47a", R(60,318,60,11,5)) + b("#3f9f56", P("M120 322 q22 -14 34 -2 q-18 10 -34 2z")), fr:2});
var KOALA = bear({c:"#aab3c2", d:"#959fb0", f:"#7f8a9c", bl:"#dfe4ec", ei:"#ffd0dc", m:"#c5ccd8", er:26, ex:44, ey:136, nr:10,
  post: ""});
var KOALA_BG = scene({g1:"#d9d38a", g2:"#c4dc8a", cl:CL3, back: b("#e8a070", P("M250 215 Q270 150 330 146 Q400 150 430 215Z")) + b("#f3bd8f", P("M286 168 q40 -16 90 0 q-44 -6 -90 0z")),
  mid: tree(56,262,1.25,"#8fc4a0") + tree(140,246,0.8,"#a8d6b4") + bush(396,266,"#8fc4a0"),
  front: rock(380,322) + rock(20,330,"#e8a070") + pond(150,332,40,11), fr:1});

/* ---- ŽIRAFA ---- */
var ZIRAFA = quad({c:"#f9cf5a", d:"#e3b23e", f:"#8a5a33", lw:18, lh:74, ly:226, hh:13, rx:60, ry:30, by:212, x1:186, x2:262, gap:16,
  tail: tl(180,206, a("#e3b23e", P("M182 202 Q160 214 158 240 L165 242 Q168 220 186 210Z")) + a("#8a5a33", E(160,248,6,10))),
  under: a("#f9cf5a", P("M262 216 L306 92 L340 100 L300 232Z")),
  over: a("#c9822b", C(206,204,9)+C(232,220,10)+C(258,202,9)+C(286,192,8)+C(298,160,7)+C(312,128,7)) + a("#c9822b", C(222,194,6)+C(250,226,6)+C(200,222,6)+C(304,186,5)+C(316,150,5)),
  head: hd(322,110, a("#c9822b", R(307,34,7,24,3)+R(332,34,7,24,3)+C(310.5,32,6)+C(335.5,32,6)) +
    a("#f9cf5a", E(288,70,14,8,-20)+E(358,70,14,8,20)) +
    a("#f9cf5a", E(323,84,30,34)) + a("#fff0cf", E(323,104,22,16)) + chk(298,348,94,6) +
    dots("#7a3e1d", C(316,101,2.5)+C(330,101,2.5)) + L("M313 110 q10 7 20 0") + ey(310,336,78,5)) });
var ZIRAFA_BG = scene({sun:410, cl:CL2, g1:SAV1, g2:SAV2, back: mount(-30,215,"#d9c2a8"),
  mid: acacia(52) + bush(396,266,"#8fc46a") + rock(118,268,"#d9c2a8"),
  front: pond(70,328,52,15) + rock(380,320) + bush(130,318,"#8fc46a"), fr:1});

/* ---- ZEBRA ---- */
var ZEBRA = quad({c:"#f7f7fb", d:"#e3e3ee", f:"#3d3d55", lw:20, lh:60, ly:238, hh:13, rx:70, ry:38, by:226,
  tail: tl(168,214, a("#f7f7fb", P("M170 210 Q148 222 146 248 L153 250 Q156 228 174 218Z")) + a("#3d3d55", E(148,256,7,11))),
  under: a("#f7f7fb", P("M270 214 L296 150 L340 160 L306 236Z")),
  over: a("#3d3d55", P("M196 198 q6 26 0 54 l8 2 q6 -30 0 -58z")+P("M222 190 q6 30 0 72 l8 0 q6 -40 0 -74z")) + a("#3d3d55", P("M250 190 q6 30 0 72 l8 -2 q6 -38 0 -70z")+P("M278 196 q4 22 0 52 l8 -4 q4 -24 0 -50z")),
  head: hd(322,196, a("#3d3d55", P("M298 126 L294 96 L310 112 L322 90 L334 112 L350 96 L346 126Z")) +
    a("#f7f7fb", E(290,134,10,18,-28)+E(354,134,10,18,28)) +
    a("#f7f7fb", E(322,164,34,42)) + a("#3d3d55", P("M308 130 q14 8 28 0 l0 7 q-14 8 -28 0z")+P("M303 143 q19 9 38 0 l0 7 q-19 9 -38 0z")) +
    a("#6b6b82", E(322,194,24,15)) + dots("#f7f7fb", C(314,192,2.5)+C(330,192,2.5)) + chk(296,348,180,6) + ey(308,336,166,5)) });
var ZEBRA_BG = scene({cl:CL3, g1:SAV1, g2:"#d9e08a",
  mid: tree(60,262,1.2,"#8fc46a") + bush(396,266,"#8fc46a") + bush(120,266,"#a8cf6a") + rock(440,300,"#d9c2a8"),
  front: pond(380,330,56,15) + rock(40,326) + bird(120,110,"#ff8a5b"), fr:2});

/* ---- HROCH ---- */
var HROCH = quad({c:"#b9a3dc", d:"#a48fc9", f:"#8f79b5", bl:"#d9c9f0", lw:30, lh:40, ly:258, hh:11, rx:84, ry:48, by:228, x1:170, x2:262, gap:24,
  tail: tl(156,222, a("#a48fc9", P("M158 216 q-18 8 -18 28 l9 2 q2 -14 15 -20z"))),
  head: hd(322,206, a("#b9a3dc", C(290,124,13)) + a("#b9a3dc", C(354,124,13)) + a("#ffb6c8", C(290,125,6)+C(354,125,6)) + a("#b9a3dc", C(322,158,44)) +
    a("#ffffff", R(302,204,11,14,2)+R(331,204,11,14,2)) + a("#d9c9f0", E(322,188,42,26)) +
    dots("#7a5fa8", E(310,180,4,5)+E(334,180,4,5)) + L("M302 198 q20 10 40 0") + chk(282,362,166) + ey(306,338,144)) });
var HROCH_BG = scene({sun:410, cl:CL2, g1:"#b7e3a0", g2:"#9ed67a", back: mount(-30,215),
  mid: b("#6ec3f0", P("M-2 236 Q120 220 250 240 T482 232 V270 H-2Z")) + reeds(40,262) + reeds(430,258) + lily(120,250) + lily(380,252) + bush(60,300),
  front: rock(380,322) + mush(120,338,"#ffb14d"), fr:0});

/* ---- TYGR ---- */
var TYGR = quad({c:"#f79a3c", d:"#e08427", f:"#fff0cf", hoof:"paw", bl:"#fff3e0",
  tail: tl(178,202, a("#f79a3c", P("M176 208 Q136 198 126 164 L138 160 Q148 188 180 196Z")) + a("#3d2b56", E(128,152,12,17,-18))),
  over: a("#3d2b56", P("M202 188 l6 30 l7 -33z")+P("M232 184 l5 34 l8 -34z")+P("M262 186 l5 30 l8 -27z")),
  head: hd(322,200, a("#f79a3c", C(288,126,16)) + a("#f79a3c", C(356,126,16)) + a("#ffb6a3", C(288,127,8)+C(356,127,8)) + a("#f9a94a", C(322,168,44)) +
    a("#3d2b56", P("M315 126 l7 22 l7 -22z")+P("M296 134 l14 14 l-7 4z")+P("M348 134 l-14 14 l7 4z")+P("M279 166 l16 3 l-15 7z")+P("M365 166 l-16 3 l15 7z")) +
    a("#fff3e0", E(322,188,24,17)) + a("#ff7d9a", P("M314 178 h16 q2 0 1 3 l-7 7 q-2 2 -4 0 l-7 -7 q-1 -3 1 -3z")) + smile(322,189) + chk(292,352,184) + ey(306,338,162)) });
var TYGR_BG = scene({sun:410, cl:CL2, g1:"#7cc47a", g2:"#8fd17f", back: mount(-30,215),
  mid: palm(48,268) + bush(396,266,"#3f9f56") + bush(112,266,"#3f9f56") + b("#3f9f56", P("M150 300 q-30 -50 -4 -70 q24 26 4 70z")) + b("#57b85f", P("M150 300 q30 -40 60 -30 q-20 30 -60 30z")),
  front: rock(376,322) + mush(40,338), fr:2});

/* ---- OPICE ---- */
var OPICE = quad({c:"#a9713f", d:"#8f5d31", f:"#e8c39a", hoof:"paw", bl:"#e8c39a", lw:22, lh:56, ly:242, rx:62, ry:38, by:230, x1:184, x2:262, gap:18,
  tail: tl(184,212, a("#8f5d31", P("M184 218 Q140 212 134 172 Q132 138 158 134 Q182 136 178 158 Q174 172 160 166 L162 155 Q168 156 167 150 Q158 144 147 168 Q150 198 188 206Z"))),
  head: hd(318,204, a("#a9713f", C(272,166,18)) + a("#a9713f", C(364,166,18)) + a("#e8c39a", C(272,166,10)+C(364,166,10)) + a("#a9713f", C(318,164,44)) +
    a("#8f5d31", P("M306 124 q12 -16 24 0 q-12 -5 -24 0z")) +
    a("#f0d2a8", P("M318 142 q-26 -16 -32 10 q-4 22 12 34 q20 16 40 0 q16 -12 12 -34 q-6 -26 -32 -10z")) +
    dots("#7a3e1d", C(313,176,2.5)+C(323,176,2.5)) + L("M304 186 q14 10 28 0") + chk(294,342,180,6) + ey(306,330,160)) });
var OPICE_BG = scene({cl:CL3, g1:"#7cc47a", g2:"#8fd17f", back: mount(250,215),
  mid: palm(56,268) + bush(396,266,"#3f9f56") + bush(118,268,"#57b85f"),
  front: b("#ffd84d", P("M90 322 q16 14 36 0 q-4 16 -20 16 q-14 0 -16 -16z")) + b("#ffd84d", P("M370 330 q16 14 36 0 q-4 16 -20 16 q-14 0 -16 -16z")) + rock(20,330) + bird(214,100,"#e8423f"), fr:0});

/* ---- ZAJÍC ---- */
var ZAJIC = quad({c:"#cdb9a2", d:"#b8a48d", f:"#fff3e0", hoof:"paw", bl:"#fff3e0", lw:22, lh:40, ly:258, rx:60, ry:38, by:238, x1:184, x2:262, gap:18,
  tail: tl(176,232, a("#ffffff", C(172,230,15))),
  head: hd(318,224, a("#cdb9a2", E(300,122,12,42,-8)) + a("#cdb9a2", E(338,122,12,42,8)) + a("#ffb6c8", E(300,124,5.5,30,-8)+E(338,124,5.5,30,8)) +
    a("#cdb9a2", C(319,188,40)) + a("#ffffff", R(314,212,10,12,2)) + a("#fff3e0", E(319,204,22,15)) + a("#ff7d9a", P("M313 195 h12 l-6 7z")) +
    L("M300 204 h-22 M300 210 l-20 6 M338 204 h22 M338 210 l20 6", 2) + chk(290,348,196,6) + ey(304,334,180)) });
var ZAJIC_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:LOU2,
  mid: tree(56,262,1.2,null,"#e8423f") + bush(396,266) + bush(118,268,"#6cc65c"),
  front: b("#ff9a4d", P("M84 318 l10 30 l10 -30z")) + b("#3f9f56", P("M94 318 q-12 -18 -2 -22 q4 10 2 22z M94 318 q12 -18 2 -22 q-4 10 -2 22z")) +
    b("#ff9a4d", P("M364 322 l10 30 l10 -30z")) + b("#3f9f56", P("M374 322 q-12 -18 -2 -22 q4 10 2 22z M374 322 q12 -18 2 -22 q-4 10 -2 22z")) + mush(430,332), fr:0});

/* ---- JEŽEK ---- */
var JEZEK =
  sw(-1, 204,290, a("#c99a6b", E(206,296,13,7))) + sw(1, 286,290, a("#c99a6b", E(288,296,13,7))) +
  a("#7a4f2e", P("M150 284 L138 254 L158 250 L150 220 L174 226 L176 194 L198 210 L210 178 L228 202 L250 174 L262 202 L288 184 L290 212 L316 206 L308 234 L328 242 L312 262 L314 286Z")) +
  a("#a8733f", P("M168 286 Q170 228 234 216 Q298 224 306 286Z")) +
  L("M196 250 l6 -12 M220 240 l6 -12 M246 238 l6 -12 M210 268 l6 -12 M236 262 l6 -12", 2.5) +
  a("#f0d9b5", P("M258 294 Q250 238 300 232 Q334 234 368 266 Q352 294 310 296Z")) +
  sw(1, 232,290, a("#e0b88a", E(234,298,14,7.5))) + sw(-1, 306,290, a("#e0b88a", E(308,298,14,7.5))) +
  hd(310,270, a("#e0b88a", C(284,236,11)) + a("#ffb6c8", C(284,237,5.5)) + a("#3d2b56", C(366,266,7.5)) + L("M338 278 q8 5 16 -1") + chk(324,324,274,6) + ey(312,334,254,5) +
    a("#e8423f", C(236,196,15)) + a("#3f9f56", P("M238 182 q8 -12 18 -6 q-6 10 -18 6z")));
var JEZEK_BG = scene({sky:"#cfe9ff", cl:CL3, g1:"#e3cf8a", g2:"#d9c46a",
  mid: tree(60,262,1.25,"#ffb14d") + tree(140,244,0.8,"#e8703f") + tree(440,256,1,"#ffd84d") + bush(380,300,"#e8954a"),
  front: mush(80,334) + mush(408,340,"#a66cf0") + b("#e8423f", C(40,326,9)+C(140,338,9)) + b("#e8703f", P("M330 336 q10 -14 22 -4 q-8 12 -22 4z")+P("M180 330 q10 -14 22 -4 q-8 12 -22 4z")), fr:1});

/* ---- VEVERKA ---- */
var VEVERKA = quad({c:"#d9772e", d:"#c26422", f:"#8a4a1c", hoof:"paw", bl:"#fff3e0", lw:20, lh:38, ly:260, rx:54, ry:36, by:240, x1:190, x2:262, gap:16,
  tail: tl(196,250, a("#e8863a", P("M198 262 Q120 270 112 200 Q108 140 160 130 Q204 128 204 170 Q202 196 176 192 Q190 176 176 164 Q150 160 150 200 Q156 236 200 236Z")) +
    a("#f9b877", P("M176 164 Q150 160 150 200 Q156 230 190 236 Q164 222 164 198 Q164 178 182 178Z"))),
  head: hd(318,226, a("#d9772e", P("M290 162 L284 114 L312 146Z")) + a("#d9772e", P("M346 162 L352 114 L324 146Z")) + a("#ffb6c8", P("M292 152 L290 130 L304 146Z")+P("M344 152 L346 130 L332 146Z")) +
    a("#d9772e", C(318,188,40)) + a("#fff3e0", E(318,204,24,17)) + a("#7a3e1d", E(318,196,6,4.5)) + L("M318 201 v4 M318 205 q-7 7 -12 1 M318 205 q7 7 12 1") + chk(290,346,198,6) + ey(303,333,180)) });
var VEVERKA_BG = scene({sky:"#bfe6ff", cl:CL3, g1:LES1, g2:LES2, back: mount(250,215),
  mid: pine(50,264,1.2) + tree(124,250,0.9,"#6cc65c") + pine(440,252,1),
  front: stump(20,330) + b("#a8733f", E(370,330,9,11)+E(396,336,9,11)) + b("#5a3320", P("M361 326 q9 -10 18 0z")+P("M387 332 q9 -10 18 0z")) + mush(140,340), fr:2});

/* ---- SOVA (noc) ---- */
var SOVA =
  sw(1, 226,290, a("#ff9a4d", E(226,298,16,7))) + sw(-1, 262,290, a("#ff9a4d", E(262,298,16,7))) +
  sw(-1, 200,214, a("#85573a", E(194,240,14,40,14))) +
  a("#9a6a44", E(244,236,50,62)) + a("#f0d9b5", E(244,250,32,44)) +
  L("M230 232 q6 6 12 0 M246 232 q6 6 12 0 M238 250 q6 6 12 0 M230 268 q6 6 12 0 M246 268 q6 6 12 0", 2) +
  sw(1, 288,214, a("#85573a", E(294,240,14,40,-14))) +
  hd(244,196, a("#85573a", P("M204 136 L200 96 L232 122Z")) + a("#85573a", P("M284 136 L288 96 L256 122Z")) + a("#9a6a44", E(244,156,48,42)) + a("#f0d9b5", C(224,156,21)) + a("#f0d9b5", C(264,156,21)) +
    a("#ff9a4d", P("M236 168 h16 l-8 14z")) + eyes(C(224,156,9)+C(264,156,9)) + dots("#fff", C(227,152,3.2)+C(267,152,3.2)));
var SOVA_BG = scene({sky:"#7f8fdc", sun:410, s1:"#fff3b8", s2:"#ffe07a", cl:CL2, bc:"#3d2b56", g1:"#5fa878", g2:"#6fbf7f",
  back: stars([[40,40],[130,110],[200,60],[300,100],[340,30],[456,130]]),
  mid: pine(52,262,1.25) + pine(128,240,0.8) + pine(440,250,1.05) + bush(150,300,"#3f9f56"),
  front: stump(360,322) + mush(80,334) + mush(420,344,"#ffb14d"), fr:0});

/* ---- JELEN ---- */
var ANT = "M306 128 L298 90 L284 76 L290 70 L300 82 L300 58 L308 58 L308 86 L318 72 L324 78 L312 96 L316 126Z";
var JELEN = quad({c:"#b8793f", d:"#a0652f", f:"#5a3320", bl:"#fff3e0", lw:18, lh:66, ly:232, hh:13, rx:66, ry:34, by:220, x1:184, x2:264, gap:16,
  tail: tl(178,206, a("#fff3e0", P("M180 206 q-20 -4 -22 -24 q18 0 28 14z"))),
  under: a("#b8793f", P("M272 210 L296 150 L338 160 L306 232Z")),
  over: a("#fff3e0", C(206,204,5)+C(226,196,5)+C(246,204,5)+C(216,214,4)+C(262,196,4)),
  head: hd(322,190, a("#8a5a33", '<path transform="translate(-10 0)" d="'+ANT+'"/>') + a("#8a5a33", '<path transform="translate(654 0) scale(-1 1)" d="'+ANT+'"/>') +
    a("#b8793f", E(284,138,18,9,-25)+E(360,138,18,9,25)) +
    a("#b8793f", E(322,160,34,38)) + a("#fff3e0", E(322,184,20,15)) + a("#3d2b56", E(322,178,8,6)) + L("M322 184 v4 M322 188 q-7 7 -12 1 M322 188 q7 7 12 1") + chk(296,348,174,6) + ey(308,336,154)) });
var JELEN_BG = scene({sky:"#bfe6ff", cl:CL3, g1:LES1, g2:LES2, back: mount(-30,215,"#c9c2ef"),
  mid: pine(50,264,1.2) + pine(120,244,0.85) + bush(396,266),
  front: pond(80,328,56,15) + rock(380,320) + mush(160,342), fr:0});

/* ---- psovité: VLK ---- */
function canid(o){
  return sw(-1, 205, 246, a(o.d, R(196,240,18,44,8)) + a(o.s1, R(196,274,18,24,8))) +
    sw(1, 285, 246, a(o.d, R(276,240,18,44,8)) + a(o.s1, R(276,274,18,24,8))) +
    '<g data-wg="182 224">' + a(o.c, P("M184 236 Q124 256 92 206 Q112 166 150 192 Q168 204 188 210Z")) + a(o.w, P("M92 206 Q100 180 126 182 Q112 198 120 220 Q102 220 92 206Z")) + '</g>' +
    a(o.c, E(236,230,66,34)) + a(o.bl, E(240,246,40,15)) +
    sw(1, 187, 246, a(o.c, R(178,240,19,46,8)) + a(o.s2, R(178,276,19,24,8))) +
    sw(-1, 267, 246, a(o.c, R(258,240,19,46,8)) + a(o.s2, R(258,276,19,24,8))) +
    hd(318,214, a(o.c, P("M284 166 L278 112 L316 148Z")) + a(o.c, P("M352 166 L360 112 L322 148Z")) +
      a(o.ei, P("M288 152 L286 126 L304 144Z")+P("M348 152 L352 126 L334 144Z")) +
      a(o.c, P("M270 170 Q274 136 318 136 Q362 136 366 170 Q364 196 318 218 Q272 196 270 170Z")) +
      a(o.w, P("M272 178 Q296 174 318 196 L318 218 Q280 202 272 178Z")+P("M364 178 Q340 174 318 196 L318 218 Q356 202 364 178Z")) +
      chk(288,348,188,6) + a("#3d2b56", E(318,198,8,6)) + ey(301,335,170) + (o.post||""));
}
var VLK = canid({c:"#8f9bb0", d:"#7a879d", s1:"#5e6a80", s2:"#6b778d", w:"#ffffff", ei:"#5e6a80", bl:"#e8edf5"});
var VLK_BG = b("#b9c8f0", '<rect x="-2" y="-2" width="484" height="364"/>') + stars([[40,150],[200,40],[300,96],[456,60]]) +
  sun(70, 62, "#fff3b8", "#ffe07a") + cloud(150, 52, 1) + cloud(344, 38, 0.8) + mount(250,215,"#c9c2ef") +
  b("#dcebfa", P("M-2 232 Q110 176 232 224 T482 206 V362 H-2Z")) +
  pine(52,262,1.25) + pine(128,240,0.8) + pine(440,250,1.05) +
  b("#eef6ff", P("M-2 278 Q120 252 250 272 T482 264 V362 H-2Z")) +
  rock(372,320) + b("#ffffff", P("M372 300 q14 -12 30 -6 q12 2 16 10z")) + b("#d7ecfb", P("M20 344 q6 -20 28 -18 q20 0 24 18z")) + b("#d7ecfb", P("M130 338 q4 -16 22 -14 q16 0 20 14z")) +
  stump(290,340) + snowf([[90,110],[220,130],[380,150],[430,110],[260,70]]);

/* ---- KRÁVA ---- */
var KRAVA = quad({c:"#fdfdfd", d:"#ececf2", f:"#3d3d55", lw:22, lh:58, ly:240, hh:13, rx:76, ry:42, by:224,
  tail: tl(162,212, a("#fdfdfd", P("M164 208 Q142 222 140 250 L147 252 Q150 228 168 216Z")) + a("#3d3d55", E(142,258,7,11))),
  under: a("#ffb6c8", E(228,268,20,14)),
  over: a("#3d3d55", P("M186 206 q10 -20 30 -12 q14 10 4 26 q-16 12 -30 2 q-8 -8 -4 -16z")) + a("#3d3d55", P("M240 232 q14 -10 28 0 q8 12 -4 22 q-18 6 -26 -6 q-4 -8 2 -16z")),
  head: hd(322,198, a("#f1e3b6", P("M296 132 q-16 -8 -14 -28 q12 6 22 18z")+P("M348 132 q16 -8 14 -28 q-12 6 -22 18z")) +
    a("#fdfdfd", E(280,148,18,10,-15)+E(364,148,18,10,15)) +
    a("#fdfdfd", E(322,160,38,40)) + a("#3d3d55", P("M324 121 q22 2 32 24 q-14 8 -26 -2 q-8 -10 -6 -22z")) +
    a("#ffd84d", P("M312 204 h20 l5 20 h-30z")) +
    a("#ffc2cf", E(322,188,28,18)) + dots("#c9788d", E(312,186,3.5,5)+E(332,186,3.5,5)) + L("M312 198 q10 6 20 0") + ey(306,338,162)) });
var KRAVA_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:LOU2,
  mid: barn(24,262) + tree(150,250,0.85,null,"#e8423f") + fenceP(380,268,6),
  front: hay(20,340) + b("#c9d6e8", P("M370 340 v-26 q0 -8 12 -8 q12 0 12 8 v26z")) + bush(110,318), fr:0});

/* ---- PRASÁTKO ---- */
var PRASE = quad({c:"#ffb3c4", d:"#f79db2", f:"#e0708d", bl:"#ffd0dc", lw:24, lh:40, ly:258, hh:11, rx:74, ry:44, by:232,
  tail: tl(162,224, L("M164 226 q-16 -2 -14 -14 q2 -10 12 -6 q6 4 0 10 q-8 2 -10 -8", 4)),
  head: hd(322,208, a("#f79db2", P("M288 150 L280 110 L314 134Z")) + a("#f79db2", P("M356 150 L364 110 L330 134Z")) + a("#ffb3c4", C(322,170,44)) +
    a("#ff9db4", E(322,186,22,16)) + dots("#b8506d", E(314,186,4,6)+E(330,186,4,6)) + L("M308 208 q14 8 28 0") + chk(286,358,186) + ey(305,339,160)) });
var PRASE_BG = scene({cl:CL3, g1:LOU1, g2:LOU2,
  mid: barn(24,262) + tree(150,250,0.85) + fenceP(380,268,6) + hay(384,300),
  front: pond(90,330,60,16,"#b98a5a") + b("#e8423f", C(360,330,9)+C(384,338,9)) + b("#3f9f56", P("M360 321 q6 -8 12 -4 q-4 6 -12 4z")+P("M384 329 q6 -8 12 -4 q-4 6 -12 4z")) + rock(420,340), fr:2});

/* ---- OVCE ---- */
var wool = "", wp = [[184,228,26],[206,202,26],[240,194,28],[274,204,26],[292,230,26],[270,252,26],[238,258,28],[204,252,26],[238,226,34]];
for (i = 0; i < wp.length; i++) wool += C(wp[i][0], wp[i][1], wp[i][2]);
var OVCE = quad({c:"#fff3dc", lc:"#6b5a70", d:"#5a4a5f", f:"#3d2b56", lw:16, lh:44, ly:254, hh:10, x1:194, x2:262, gap:16,
  tail: tl(170,226, a("#fff3dc", C(166,226,14))),
  body: a("#fff3dc", wool),
  head: hd(322,208, a("#f3c9b0", E(284,170,18,9,20)+E(360,170,18,9,-20)) + a("#f3d9c4", E(322,178,32,36)) + a("#fff3dc", C(302,148,13)+C(322,142,15)+C(342,148,13)) +
    a("#c9788d", P("M316 190 h12 l-6 7z")) + L("M322 197 v4 M322 201 q-6 6 -11 1 M322 201 q6 6 11 1") + chk(300,344,190,6) + ey(308,336,174)) });
var OVCE_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:"#a8e08f", back: mount(-30,215),
  mid: tree(56,262,1.2,null,"#e8423f") + bush(118,268,"#6cc65c") + fenceP(380,268,6),
  front: pond(70,330,50,14) + rock(380,322) + cloud(180,110,0.6), fr:1});

/* ---- KŮŇ ---- */
var KUN = quad({c:"#a8693a", d:"#925a30", f:"#3d2b56", lw:20, lh:62, ly:236, hh:12, rx:72, ry:38, by:222,
  tail: tl(168,204, a("#5a3320", P("M170 200 Q134 204 128 262 Q146 268 152 250 Q154 226 176 216Z"))),
  under: a("#a8693a", P("M268 212 L294 142 L342 154 L308 236Z")),
  over: a("#5a3320", P("M292 138 Q264 160 260 206 L276 210 Q282 174 304 150Z")) + a("#e8423f", P("M214 186 h44 l6 30 q-28 8 -56 0z")),
  head: hd(322,186, a("#a8693a", P("M298 120 L296 88 L314 110Z")+P("M346 120 L348 88 L330 110Z")) + a("#a8693a", E(322,150,32,40)) +
    a("#5a3320", P("M310 112 q12 -12 24 0 q-2 16 -12 22 q-10 -6 -12 -22z")) + a("#e8c9a0", E(322,178,22,16)) +
    dots("#7a3e1d", E(314,176,3,4)+E(330,176,3,4)) + L("M312 186 q10 6 20 0") + chk(294,350,164,6) + ey(308,336,146)) });
var KUN_BG = scene({cl:CL3, g1:LOU1, g2:LOU2, back: mount(250,215),
  mid: barn(24,262,"#f1c27a","#e8423f") + fenceP(110,268,5) + fenceP(380,268,6),
  front: hay(30,340) + hay(380,344) + b("#ff9a4d", P("M150 326 l10 26 l10 -26z")) + b("#3f9f56", P("M160 326 q-12 -18 -2 -22 q4 10 2 22z M160 326 q12 -18 2 -22 q-4 10 -2 22z")), fr:0});

/* ---- PES ---- */
var PES = quad({c:"#e8b56a", d:"#d39f52", f:"#fff3e0", hoof:"paw", bl:"#fff3e0", lw:22, lh:52, ly:246, rx:66, ry:38, by:230,
  tail: tl(180,214, a("#e8b56a", P("M178 222 Q150 200 152 160 L164 160 Q166 190 190 206Z"))),
  head: hd(322,206, a("#e8b56a", C(322,170,42)) + a("#a8693a", P("M288 140 Q262 148 266 196 Q284 206 294 176Z")) + a("#a8693a", P("M356 140 Q382 148 378 196 Q360 206 350 176Z")) +
    a("#ff7d9a", P("M315 196 h14 v10 q-7 8 -14 0z")) + a("#fff3e0", E(322,186,24,16)) + a("#3d2b56", E(322,178,9,6.5)) + L("M322 185 v5 M322 190 q-8 8 -14 1 M322 190 q8 8 14 1") +
    chk(296,348,180,6) + ey(306,338,158) + a("#e8423f", P("M292 208 Q322 224 352 208 L354 218 Q322 236 290 218Z")) + a("#ffd84d", C(322,232,7))) });
var PES_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:LOU2,
  mid: b("#f1e3b6", R(24,214,70,50)) + b("#e8423f", P("M14 216 L59 176 L104 216Z")) + b("#5a3320", P("M44 264 v-24 q0 -14 15 -14 q15 0 15 14 v24z")) + tree(150,250,0.85) + fenceP(380,268,6),
  front: ball(380,330,13,"#6ec3f0") + b("#fff8ea", P("M70 326 q-8 -8 0 -12 q6 -2 8 4 h26 q2 -6 8 -4 q8 4 0 12 q8 8 0 12 q-6 2 -8 -4 h-26 q-2 6 -8 4 q-8 -4 0 -12z")) + bush(420,330), fr:1});

/* ---- KOČKA ---- */
var KOCKA = quad({c:"#8e97ab", d:"#7a8398", f:"#ffffff", hoof:"paw", bl:"#ffffff", lw:20, lh:50, ly:248, rx:62, ry:36, by:232, x1:184, x2:262, gap:18,
  tail: tl(184,222, a("#8e97ab", P("M184 228 Q134 226 132 170 Q132 150 146 146 L152 156 Q144 162 146 176 Q150 206 190 212Z")) + a("#ffffff", P("M146 148 q-12 -12 0 -24 q14 2 14 16 q-2 10 -8 16z"))),
  over: a("#6f788d", P("M206 200 l5 24 l6 -26z")+P("M232 196 l5 28 l6 -28z")+P("M258 198 l4 24 l7 -22z")),
  head: hd(320,210, a("#8e97ab", P("M286 150 L280 104 L316 134Z")) + a("#8e97ab", P("M354 150 L360 104 L324 134Z")) + a("#ffb6c8", P("M290 140 L288 118 L306 134Z")+P("M350 140 L352 118 L334 134Z")) +
    a("#8e97ab", E(320,172,44,40)) + a("#ffffff", E(320,190,22,15)) + a("#ff7d9a", P("M314 182 h12 l-6 7z")) + L("M320 189 v4 M320 193 q-7 7 -12 1 M320 193 q7 7 12 1") +
    L("M298 190 h-24 M298 196 l-22 6 M342 190 h24 M342 196 l22 6", 2) + chk(290,350,184,6) + ey(304,336,166)) });
var KOCKA_BG = scene({cl:CL3, g1:LOU1, g2:LOU2,
  mid: barn(24,262,"#ffd0a3","#e8423f") + tree(150,250,0.85,"#6cc65c") + fenceP(380,268,6) + bush(110,300),
  front: ball(380,330,14,"#ff6b8b") + L("M392 336 q16 10 30 -2 q10 -8 22 2", 2.5) + b("#6ec3f0", P("M40 340 h44 l-6 -16 h-32z")) + b("#ffffff", E(62,324,16,4)), fr:2});

/* ---- SLEPICE ---- */
var SLEPICE =
  sw(1, 228,280, L("M228 270 v26", 4) + a("#ff9a4d", P("M214 302 l14 -8 l14 8z"))) + sw(-1, 258,280, L("M258 270 v26", 4) + a("#ff9a4d", P("M244 302 l14 -8 l14 8z"))) +
  tl(200,226, a("#c26422", P("M202 240 Q160 232 150 186 Q172 190 180 204 Q176 180 186 166 Q204 184 212 214Z"))) +
  a("#e8954a", E(244,234,54,46)) + a("#fff3dc", E(256,252,30,22)) +
  sw(-1, 226,216, a("#c26422", P("M206 218 Q250 212 262 244 Q236 262 206 244Z"))) +
  hd(282,196, a("#e8423f", P("M270 126 q4 -18 14 -4 q6 -18 14 -2 q10 -12 12 6 l-2 10 h-36z")) + a("#e8423f", P("M304 184 q10 0 8 14 q-4 12 -12 6 q-4 -10 4 -20z")) + a("#e8954a", C(288,160,34)) +
    a("#ffd84d", P("M314 160 L342 168 L314 178Z")) + chk(296,296,180,6) + ey(284,304,152,5));
var SLEPICE_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:LOU2,
  mid: barn(24,262) + hay(110,268) + fenceP(380,268,6) + tree(180,240,0.7,null,"#e8423f"),
  front: b("#ffd84d", P("M60 344 q-6 -18 30 -18 q36 0 30 18z")) + b("#fff8ea", E(76,326,8,10)+E(92,322,8,10)+E(106,327,8,10)) + b("#ffd84d", C(380,326,9)) + b("#ffd84d", C(410,338,9)), fr:0});

/* ---- KACHNA ---- */
var KACHNA =
  sw(1, 230,290, a("#ff9a4d", P("M212 304 l16 -14 l16 14z"))) + sw(-1, 262,290, a("#ff9a4d", P("M246 304 l16 -14 l16 14z"))) +
  tl(200,236, a("#f5c23e", P("M202 248 Q168 238 158 204 Q186 208 206 226Z"))) +
  a("#ffe07a", E(244,246,56,44)) + a("#fff3b8", E(254,262,30,20)) +
  sw(-1, 224,230, a("#f5c23e", P("M204 232 Q248 224 262 254 Q236 272 206 256Z"))) +
  hd(284,208, a("#f5c23e", P("M280 132 q-4 -16 8 -20 q-2 12 8 16z")) + a("#ffe07a", C(288,166,36)) + a("#ff9a4d", P("M306 170 Q336 162 348 176 Q336 192 306 186Z")) + chk(294,294,190,6) + ey(282,304,158));
var POND_MID = b("#6ec3f0", P("M-2 240 Q120 222 250 242 T482 234 V272 H-2Z"));
var KACHNA_BG = scene({cl:CL3, g1:LOU1, g2:LOU2, back: mount(250,215),
  mid: POND_MID + reeds(40,262) + reeds(430,258) + lily(120,252) + lily(370,254) + bush(60,304),
  front: rock(380,322) + mush(130,340) + b("#ffe07a", E(420,338,13,10)+C(432,326,8)), fr:0});

/* ---- ŽELVA ---- */
var ZELVA =
  sw(-1, 204,284, a("#7cc47a", R(194,272,20,28,9))) + sw(1, 282,284, a("#7cc47a", R(272,272,20,28,9))) +
  tl(168,274, a("#8fd17f", P("M172 268 q-22 2 -28 16 q16 4 30 -4z"))) +
  a("#3f9f56", P("M160 280 Q164 196 236 192 Q308 196 312 280Z")) +
  a("#6cc65c", P("M214 206 h44 l14 26 l-14 26 h-44 l-14 -26z")) + a("#8fd17f", P("M176 244 l20 -8 l12 22 l-8 16 h-26z")) + a("#8fd17f", P("M296 244 l-20 -8 l-12 22 l8 16 h26z")) +
  a("#f1e3b6", R(150,274,172,16,8)) +
  sw(1, 184,286, a("#8fd17f", R(174,276,22,26,10))) + sw(-1, 262,286, a("#8fd17f", R(252,276,22,26,10))) +
  hd(310,262, a("#8fd17f", P("M298 264 Q314 250 322 232 L352 250 Q332 284 302 284Z")) + a("#8fd17f", C(344,228,30)) + chk(326,362,240,6) + L("M334 244 q10 7 20 0") + ey(334,354,222,5));
var ZELVA_BG = scene({sun:410, cl:CL2, g1:"#8fd17f", g2:"#f9e2a8", back: mount(-30,215),
  mid: b("#6ec3f0", P("M-2 236 Q120 222 250 240 T482 232 V274 H-2Z")) + palm(52,270) + b("#ffffff", P("M150 250 q10 -8 20 0 q10 -8 20 0 q-20 6 -40 0z")) + b("#e8423f", P("M330 246 h40 l-8 12 h-24z")) + b("#ffffff", P("M350 244 v-30 l18 26z")),
  front: rock(380,322) + b("#ffb6c8", P("M60 340 q0 -22 18 -22 q18 0 18 22z")) + b("#ff9a4d", P("M150 326 l4 10 l11 1 l-8 7 l3 11 l-10 -6 l-10 6 l3 -11 l-8 -7 l11 -1z")) + b("#ffd84d", C(420,338,10)) + b("#ffb6c8", P("M300 346 q0 -18 15 -18 q15 0 15 18z")) + b("#3f9f56", P("M20 316 l5 -16 5 12 5 -15 6 19z")+P("M440 300 l5 -16 5 12 5 -15 6 19z")) + flower(120,300,5.5,"#ff6b8b") + flower(250,336,6,"#a66cf0") + butterfly(190,108), fr:-1});

/* ---- ŽÁBA ---- */
var ZABA =
  sw(-1, 190,268, a("#3f9f56", E(184,274,28,24)) + a("#7cc47a", E(176,298,24,7))) +
  sw(1, 296,268, a("#3f9f56", E(304,274,28,24)) + a("#7cc47a", E(312,298,24,7))) +
  a("#57b85f", E(244,254,62,42)) + a("#e3f5b8", E(246,270,40,24)) +
  sw(1, 226,276, a("#57b85f", R(218,262,16,36,7)) + a("#7cc47a", E(226,299,15,6))) + sw(-1, 266,276, a("#57b85f", R(258,262,16,36,7)) + a("#7cc47a", E(266,299,15,6))) +
  hd(244,234, a("#57b85f", C(214,170,20)) + a("#57b85f", C(274,170,20)) + a("#57b85f", E(244,202,58,38)) + a("#ffffff", C(214,170,12)+C(274,170,12)) +
    L("M208 208 Q244 236 280 208", 3) + chk(200,288,206,7) + eyes(C(215,171,6.5)+C(275,171,6.5)) + dots("#fff", C(217,168.5,2.2)+C(277,168.5,2.2)) +
    a("#ffd84d", P("M226 166 l4 -18 l8 10 l6 -14 l6 14 l8 -10 l4 18z")));
var ZABA_BG = scene({sun:410, cl:CL2, g1:LOU1, g2:"#8fd17f",
  mid: POND_MID + reeds(60,262) + reeds(410,260) + lily(150,254) + lily(340,252) + bush(396,304,"#3f9f56"),
  front: rock(20,330) + mush(120,340) + mush(420,344,"#a66cf0"), fr:2});

/* ---- VELBLOUD ---- */
var VELBLOUD = quad({c:"#d9a860", d:"#c4934b", f:"#8a5a33", lw:18, lh:66, ly:232, hh:12, rx:68, ry:32, by:220, x1:184, x2:264, gap:16,
  tail: tl(172,208, a("#c4934b", P("M172 206 Q152 218 150 242 L157 244 Q160 224 176 214Z")) + a("#8a5a33", E(152,250,6,10))),
  under: a("#d9a860", P("M270 214 Q300 200 304 150 L336 156 Q334 220 296 240Z")) + a("#e3b672", P("M186 208 Q206 106 232 204Z")) + a("#e3b672", P("M236 204 Q258 106 280 208Z")),
  head: hd(322,176, a("#d9a860", E(296,116,8,12)+E(348,116,8,12)) + a("#d9a860", E(322,142,28,34)) + a("#8a5a33", P("M312 112 q10 -12 20 0 q-10 6 -20 0z")) + a("#f0d2a8", E(322,164,22,15)) +
    dots("#7a3e1d", C(315,162,2.5)+C(329,162,2.5)) + L("M312 171 q10 6 20 0") + chk(298,346,154,5) + ey(310,334,136,5)) });
var VELBLOUD_BG = scene({sky:"#bfe6ff", cl:CL3, g1:"#f3d08a", g2:"#f9e2a8",
  back: b("#e8b860", P("M250 215 L330 116 L410 215Z")) + b("#d9a34d", P("M330 116 L410 215 L366 215Z")) + b("#e8b860", P("M130 220 L180 160 L230 220Z")),
  mid: palm(52,268) + cactus(128,264) + cactus(420,262),
  front: pond(86,328,56,15) + rock(376,320,"#d9c2a8") + cactus(430,344) + b("#3f9f56", P("M150 322 l5 -16 5 12 5 -15 6 19z")+P("M296 340 l5 -16 5 12 5 -15 6 19z")) + bird(214,100,"#ff8a5b") + butterfly(419,120), fr:-1});

/* ================= OBLAST MOŘE (2026-12-28): 6 zvířátek, ar:5 ================= */
function weed(x,y,h,c){ return b(c||"#3f9f56", P("M"+(x-7)+" "+y+" Q"+(x-22)+" "+(y-h*0.5)+" "+x+" "+(y-h)+" Q"+(x+18)+" "+(y-h*0.5)+" "+(x+7)+" "+y+"Z")); }
function coral(x,y,c){ return b(c||"#ff8fa8", P("M"+(x-8)+" "+y+" v-18 q-20 0 -20 -26 q0 -8 7 -8 q7 0 7 8 q0 12 6 12 v-28 q0 -8 8 -8 q8 0 8 8 v22 q8 0 8 -14 q0 -8 7 -8 q7 0 7 8 q0 26 -22 28 v24z")); }
function shellS(x,y,c){ return b(c||"#ffb6c8", P("M"+(x-6)+" "+y+" L"+(x-18)+" "+(y-14)+" Q"+x+" "+(y-38)+" "+(x+18)+" "+(y-14)+" L"+(x+6)+" "+y+"Z")) + L("M"+x+" "+(y-2)+" v-22 M"+(x-3)+" "+(y-2)+" l-8 -16 M"+(x+3)+" "+(y-2)+" l8 -16",2); }
function starf(x,y,c){ return b(c||"#ff9a4d", P("M"+x+" "+(y-15)+" l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-11 6 l3 -11 l-8 -7 l11 -1z")); }
function fishS(x,y,c,c2){ return b(c2, P("M"+(x-12)+" "+y+" l-16 -11 v22z")) + b(c, E(x,y,17,10)) + dots("#3d2b56", C(x+8,y-2,2)); }
function bubs(pts){ var s = "", i; for (i = 0; i < pts.length; i++) s += C(pts[i][0], pts[i][1], pts[i][2]||6, ' stroke-width="2"'); return b("#ffffff", s); }
function under(o){
  return b("#8fd3f5", '<rect x="-2" y="-2" width="484" height="364"/>') +
    b("#d3f1ff", P("M-2 -2 H482 V34 Q422 52 362 34 T242 34 T122 34 T-2 34Z")) +
    b("#6ec3f0", P("M-2 176 Q120 146 240 176 T482 166 V362 H-2Z")) + (o.back||"") +
    b("#f3d08a", P("M-2 258 Q110 226 232 250 T482 240 V362 H-2Z")) + (o.mid||"") +
    b("#f9e2a8", P("M-2 290 Q120 266 250 284 T482 276 V362 H-2Z")) + (o.front||"");
}
function shore(o){
  return scene({cl:o.cl||CL2, sun:o.sun||410, g1:"#6ec3f0", g2:"#f9e2a8", back:o.back, bc:"#ffffff", fr:-1,
    mid: b("#a5dcf7", P("M-2 254 Q120 232 250 250 T482 242 V280 H-2Z")) + (o.mid||""), front:o.front});
}
function boatS(x,y,c){ return b(c, P("M"+(x-24)+" "+y+" h48 l-9 14 h-30z")) + b("#ffffff", P("M"+x+" "+(y-3)+" v-36 l22 32z")); }
function eye1(x,y,r){ return eyes(E(x,y,r,r+1)) + dots("#fff", C(x+2,y-2.5,(r*0.36).toFixed(1))); }

/* ---- DELFÍN ---- */
var DELFIN =
  tl(140,236, a("#4f93c9", P("M146 226 Q112 220 84 190 Q82 214 98 234 Q84 250 88 276 Q118 262 148 248Z"))) +
  sw(-1, 262,250, a("#4f93c9", P("M250 244 Q252 282 226 296 Q270 294 280 248Z"))) +
  a("#4f93c9", P("M206 172 Q208 134 176 116 Q236 116 258 166Z")) +
  a("#6cb2e6", P("M128 238 Q168 160 272 154 Q336 152 356 196 Q360 226 330 246 Q290 274 226 270 Q164 264 128 238Z")) +
  a("#e3f3ff", P("M148 246 Q236 252 352 214 Q350 234 330 246 Q290 274 226 270 Q178 266 148 246Z")) +
  sw(1, 236,246, a("#5aa3da", P("M222 238 Q220 280 192 292 Q240 296 254 244Z"))) +
  a("#6cb2e6", P("M344 186 Q388 188 398 202 Q396 212 352 214Z")) + a("#e3f3ff", P("M348 214 Q392 214 398 204 Q396 224 340 230Z")) +
  chk(312,312,216,8) + L("M326 222 Q340 226 350 216",3) + eye1(322,192,7);
var DELFIN_BG = under({
  back: fishS(70,96,"#ffd84d","#ff9a4d") + fishS(420,110,"#ff8a5b","#e8423f") + b("#b9a6e0", P("M300 252 Q316 178 366 190 Q392 160 430 196 Q466 200 482 250Z")),
  mid: weed(40,292,96) + weed(70,290,66,"#57b85f") + weed(442,284,90) + coral(404,286),
  front: shellS(70,336) + starf(150,328) + rock(384,336) + shellS(330,346,"#fff0cf") + starf(446,312,"#e8423f") + coral(24,346,"#a66cf0") + ball(238,336,8,"#ffffff") + bubs([[410,170],[424,146,8],[414,70],[150,70,8],[164,96,5]]) + grass([[196,350],[290,322]])});

/* ---- KRAB ---- */
function cleg(x, m, dir, c){ return sw(dir, x, 254, a(c, P("M"+(x-m*6)+" 250 Q"+(x+m*26-m*6)+" 262 "+(x+m*20)+" 302 L"+(x+m*20+m*9)+" 302 Q"+(x+m*42)+" 256 "+(x+m*6)+" 242Z"))); }
var KRAB =
  cleg(184,-1,1,"#d5402f") + cleg(204,-1,-1,"#e8573f") + cleg(222,-1,1,"#d5402f") + cleg(258,1,-1,"#d5402f") + cleg(276,1,1,"#e8573f") + cleg(296,1,-1,"#d5402f") +
  '<g data-wg="182 214">' + a("#e8573f", P("M190 222 Q156 216 146 184 L160 178 Q168 200 196 204Z")) + a("#ff7a5c", P("M152 190 Q108 178 118 128 Q132 112 146 122 L144 150 L168 124 Q190 156 152 190Z")) + '</g>' +
  sw(1, 298,214, a("#e8573f", P("M290 222 Q324 216 334 184 L320 178 Q312 200 284 204Z")) + a("#ff7a5c", P("M328 190 Q372 178 362 128 Q348 112 334 122 L336 150 L312 124 Q290 156 328 190Z"))) +
  a("#ff7a5c", E(240,228,76,48)) + a("#ffc2a8", E(240,254,48,18)) + a("#e8573f", C(196,204,7)+C(284,204,7)+C(240,192,7)) +
  hd(240,192, a("#e8573f", R(214,150,9,40,4)+R(257,150,9,40,4)) + a("#ffffff", C(218,142,17)) + a("#ffffff", C(262,142,17)) + eyes(C(221,142,7)+C(265,142,7)) + dots("#fff", C(223,139.5,2.4)+C(267,139.5,2.4))) +
  chk(200,280,228,8) + L("M224 218 Q240 232 256 218",3);
var KRAB_BG = shore({cl:CL3, sun:70, back: b("#b7e3a0", P("M330 216 Q372 168 430 190 Q466 196 484 216Z")),
  mid: boatS(120,232,"#e8423f") + palm(50,286) + palm(440,282),
  front: shellS(80,332) + shellS(400,330,"#fff0cf") + starf(140,340) + starf(330,336,"#a66cf0") + b("#ffb14d", P("M424 348 v-26 h8 v-8 h10 v8 h12 v-8 h10 v8 h8 v26z")) + rock(12,344) + b("#6ec3f0", P("M196 326 h28 l-4 24 h-20z")) + L("M198 326 q12 -20 24 0",3) + ball(286,344,9,"#ff6b8b") + grass([[356,350]])});

/* ---- CHOBOTNICE ---- */
function tent(x, m, dir, c){ return sw(dir, x, 214, a(c, P("M"+(x-m*12)+" 204 Q"+(x-m*12+m*4)+" 256 "+(x+m*18)+" 286 Q"+(x+m*36)+" 296 "+(x+m*38)+" 280 Q"+(x+m*56)+" 300 "+(x+m*26)+" 304 Q"+(x+m*2)+" 302 "+(x-m*6)+" 276 Q"+(x+m*12)+" 250 "+(x+m*12)+" 204Z"))); }
var CHOBOT =
  tent(204,-1,-1,"#8650c4") + tent(276,1,1,"#8650c4") + tent(228,-1,1,"#8650c4") + tent(252,1,-1,"#8650c4") +
  tent(188,-1,1,"#a66cf0") + tent(292,1,-1,"#a66cf0") + tent(214,-1,-1,"#a66cf0") + tent(266,1,1,"#a66cf0") +
  hd(240,214, a("#a66cf0", P("M172 212 Q150 90 240 86 Q330 90 308 212 Q240 238 172 212Z")) +
    a("#c9a4f7", C(204,122,9)+C(226,106,6)) + a("#c9a4f7", C(282,128,10)+C(262,108,5)) + a("#ff8fc0", P("M206 100 L172 74 L176 112Z M206 100 L238 78 L232 112Z")) + a("#ffd84d", C(206,98,8)) +
    a("#ffffff", E(214,160,15,18)) + a("#ffffff", E(266,160,15,18)) + chk(192,288,186,8) + L("M224 188 Q240 204 256 188",3) +
    eyes(E(217,162,7,8.5)+E(269,162,7,8.5)) + dots("#fff", C(220,158,2.6)+C(272,158,2.6)));
var CHOBOT_BG = under({
  back: fishS(80,120,"#ff8a5b","#e8423f") + fishS(410,84,"#ffd84d","#ff9a4d") + b("#8fa8d9", P("M-2 262 Q10 190 60 200 Q100 170 140 212 Q160 230 166 260Z")),
  mid: weed(446,286,110) + weed(414,284,70,"#57b85f") + coral(66,288) + weed(26,290,70),
  front: b("#a8733f", R(376,306,62,34,4)) + b("#c98f52", P("M374 308 Q376 284 407 284 Q438 284 440 308Z")) + b("#ffd84d", R(400,300,14,16,3)) + shellS(110,340) + starf(70,338,"#ff6b8b") + rock(8,352) + starf(316,340,"#ff9a4d") + bubs([[140,90],[152,66,8],[336,110],[350,84,8],[338,60,5]]) + b("#ffd84d", C(356,344,7)+C(340,350,7)) + grass([[180,344],[450,344]])});

/* ---- VELRYBA ---- */
var VELRYBA =
  tl(128,214, a("#3f78b8", P("M142 232 Q108 214 104 176 Q78 178 64 152 Q92 140 112 156 Q126 134 154 142 Q148 168 130 178 Q136 196 164 204Z"))) +
  sw(-1, 262,262, a("#3f78b8", P("M250 256 Q256 288 236 304 Q280 300 286 258Z"))) +
  a("#a5dcf7", P("M246 134 Q238 96 208 98 Q198 104 204 112 Q226 106 234 134Z")) + a("#a5dcf7", P("M250 134 Q258 96 288 98 Q298 104 292 112 Q270 106 262 134Z")) +
  a("#5b9bd9", P("M126 226 Q134 132 250 128 Q374 130 378 216 Q372 288 254 290 Q158 288 126 226Z")) +
  a("#e3f3ff", P("M140 246 Q250 256 376 226 Q366 288 254 290 Q176 288 140 246Z")) + L("M206 256 Q210 272 220 284 M240 256 Q244 274 252 286 M310 250 Q308 270 298 284 M340 244 Q338 260 330 272",2.5) +
  sw(1, 212,248, a("#4a88c9", P("M196 236 Q192 282 160 298 Q214 304 230 244Z"))) +
  a("#7fb4e8", C(190,176,9)+C(214,158,7)+C(222,184,5)) + chk(312,312,212,9) + L("M330 220 Q350 226 364 208",3) + a("#ffffff", E(326,184,13,15)) + eye1(329,185,7);
var VELRYBA_BG = under({
  back: fishS(60,82,"#ff6b8b","#e8423f") + fishS(420,100,"#57b85f","#3f9f56") + fishS(376,64,"#ffd84d","#ff9a4d") + b("#b9a6e0", P("M320 250 Q336 196 384 206 Q420 170 482 214 V250Z")),
  mid: weed(446,286,90) + weed(30,292,84) + coral(66,292,"#ff9a4d") + coral(410,284),
  front: shellS(100,342,"#fff0cf") + starf(328,336,"#ff6b8b") + rock(384,340) + starf(44,334) + shellS(280,348) + coral(462,350,"#a66cf0") + ball(150,334,8,"#ffffff") + bubs([[156,110],[142,84,8],[330,80],[342,106,5]]) + grass([[196,348],[354,320]])});

/* ---- TULEŇ ---- */
var TULEN =
  tl(150,270, a("#7f8ca6", P("M166 262 Q130 250 112 222 Q100 246 116 264 Q96 274 98 298 Q136 300 168 284Z"))) +
  sw(-1, 300,262, a("#7f8ca6", P("M290 254 Q316 270 326 296 Q300 306 280 298Z"))) +
  a("#a9b4c8", P("M150 296 Q142 246 206 232 Q256 220 274 184 L352 190 Q362 268 318 294 Q240 306 150 296Z")) +
  a("#e6ebf5", P("M262 296 Q250 246 292 214 Q346 222 342 262 Q336 286 316 295Z")) +
  a("#8f9bb3", C(186,262,7)+C(212,250,6)+C(206,274,5)) +
  sw(1, 254,268, a("#93a0b8", P("M242 258 Q232 286 204 298 Q246 312 274 272Z"))) +
  hd(318,206, a("#a9b4c8", C(318,164,44)) + a("#8f9bb3", C(302,132,5)+C(320,128,5)+C(336,133,4)) + a("#ffffff", E(304,184,17,13)) + a("#ffffff", E(332,184,17,13)) + a("#3d2b56", E(318,174,9,6.5)) +
    L("M288 182 l-20 -4 M288 188 l-20 4 M348 182 l20 -4 M348 188 l20 4",2) + chk(284,352,172,6) + ey(302,334,156,6) +
    a("#ff6b8b", C(318,98,24)) + a("#ffd84d", P("M318 74 Q300 98 318 122 Q336 98 318 74Z")));
var TULEN_BG = shore({sun:70, cl:[150,52,400,60,232,52], back: b("#c9c2ef", P("M-2 224 L60 150 L110 190 L150 160 L210 224Z")),
  mid: boatS(420,226,"#ff9a4d") + iceb(20,254) + rock(402,270,"#93a0b8"),
  front: rock(376,330) + shellS(56,336) + starf(424,340) + shellS(340,350,"#fff0cf") + b("#e8423f", P("M20 296 Q48 254 76 296Z")) + b("#fff3e0", P("M38 296 Q48 254 58 296Z")) + b("#ffd84d", R(78,318,46,22,4)) + starf(178,340,"#a66cf0") + b("#6ec3f0", E(250,336,34,10)) + grass([[456,316],[140,350]])});

/* ---- MOŘSKÝ KONÍK ---- */
var KONIK =
  tl(206,214, a("#ffb14d", P("M212 190 Q170 176 158 204 Q174 210 160 226 Q178 230 172 248 Q200 248 216 232Z"))) +
  a("#ff9a4d", P("M228 262 Q214 300 246 304 Q282 304 280 276 Q276 256 256 264 Q250 274 260 278 Q262 288 248 286 Q240 280 254 256Z")) +
  a("#ffc04d", P("M222 146 Q196 200 214 244 Q222 270 246 276 Q286 258 284 210 Q282 176 262 150Z")) +
  a("#ffe9b0", P("M258 164 Q284 186 283 214 Q280 246 256 262 Q240 214 258 164Z")) + L("M250 192 L280 188 M247 212 L284 210 M250 234 L278 236",2.5) +
  sw(1, 232,200, a("#ff9a4d", P("M224 192 Q200 204 206 232 Q230 232 242 208Z"))) +
  hd(246,160, a("#ff7a5c", P("M206 118 L190 96 L214 98 L212 72 L234 86 L246 62 L258 86 L280 76 L276 104Z")) +
    a("#ffc04d", C(246,126,40)) + a("#ffc04d", P("M276 118 L322 126 Q330 138 322 150 L272 148Z")) + a("#ff9a4d", E(322,138,7,13)) +
    a("#ff9a4d", C(222,104,5)+C(236,97,4)+C(218,120,4)) + chk(258,258,146,8) + L("M250 156 Q262 166 274 156",3) + a("#ffffff", E(262,120,12,14)) + eye1(265,121,7));
var KONIK_BG = under({
  back: fishS(400,92,"#a66cf0","#7a5cc9") + fishS(74,84,"#6cc65c","#3f9f56") + b("#8fa8d9", P("M330 250 Q340 196 380 204 Q420 172 482 216 V250Z")),
  mid: weed(110,290,150) + weed(140,288,100,"#57b85f") + weed(70,292,90,"#57b85f") + weed(436,284,120) + weed(406,284,80,"#57b85f") + coral(24,292),
  front: coral(368,322,"#ff9a4d") + shellS(80,340) + starf(150,338,"#e8423f") + rock(400,346) + shellS(320,348,"#fff0cf") + starf(456,318) + bubs([[350,130],[362,106,8],[352,76],[180,80,8],[192,60,5]]) + ball(200,344,8,"#ffffff") + grass([[262,344],[30,340]])});

function count(s){ return s.split('class="p"').length - 1; }
// ar = oblast zoo (0 savana, 1 les, 2 statek, 3 louka a rybník, 4 daleké kraje, 5 moře), v každé nejvýš 6 (tolik je výběhů); pořadí v poli = pořadí dnů
var PICS = [
  {id:"lev",    name:"Lev",    bg:LION_BG, ani:LION, foot:[240,300], zs:0.42, pf:"#f6e3a1", ar:0},
  {id:"liska",  name:"Liška",  bg:FOX_BG,  ani:FOX,  foot:[236,300], zs:0.42, pf:"#c5ecaa", ar:1},
  {id:"tucnak", name:"Tučňák", bg:PEN_BG,  ani:PEN,  foot:[242,302], zs:0.36, pf:"#eef8ff", ar:4},
  {id:"slon",   name:"Slon",   bg:SLON_BG,   ani:SLON,   foot:[240,300], zs:0.40, pf:"#f6e3a1", ar:0},
  {id:"medved", name:"Medvěd", bg:MEDVED_BG, ani:MEDVED, foot:[240,300], zs:0.40, pf:"#c5ecaa", ar:1},
  {id:"krava",  name:"Kráva",  bg:KRAVA_BG,  ani:KRAVA,  foot:[240,300], zs:0.42, pf:"#d9f0c4", ar:2},
  {id:"zaba",   name:"Žába",   bg:ZABA_BG,   ani:ZABA,   foot:[244,304], zs:0.36, pf:"#bfe6f5", ar:3},
  {id:"panda",  name:"Panda",  bg:PANDA_BG,  ani:PANDA,  foot:[240,300], zs:0.40, pf:"#cdeec0", ar:4},
  {id:"zirafa", name:"Žirafa", bg:ZIRAFA_BG, ani:ZIRAFA, foot:[236,300], zs:0.34, th:285, pf:"#f6e3a1", ar:0},
  {id:"zajic",  name:"Zajíc",  bg:ZAJIC_BG,  ani:ZAJIC,  foot:[240,300], zs:0.40, pf:"#c5ecaa", ar:1},
  {id:"prase",  name:"Prasátko", bg:PRASE_BG, ani:PRASE, foot:[240,300], zs:0.42, pf:"#e6d3b0", ar:2},
  {id:"kachna", name:"Kachna", bg:KACHNA_BG, ani:KACHNA, foot:[246,304], zs:0.38, pf:"#bfe6f5", ar:3},
  {id:"tygr",   name:"Tygr",   bg:TYGR_BG,   ani:TYGR,   foot:[240,300], zs:0.42, pf:"#cdeec0", ar:4},
  {id:"zebra",  name:"Zebra",  bg:ZEBRA_BG,  ani:ZEBRA,  foot:[240,300], zs:0.40, pf:"#f6e3a1", ar:0},
  {id:"veverka",name:"Veverka",bg:VEVERKA_BG,ani:VEVERKA,foot:[236,300], zs:0.40, pf:"#c5ecaa", ar:1},
  {id:"ovce",   name:"Ovce",   bg:OVCE_BG,   ani:OVCE,   foot:[240,300], zs:0.42, pf:"#d9f0c4", ar:2},
  {id:"sova",   name:"Sova",   bg:SOVA_BG,   ani:SOVA,   foot:[244,304], zs:0.38, pf:"#c5ecaa", ar:3},
  {id:"lednimedved", name:"Lední medvěd", bg:LEDNI_BG, ani:LEDNI, foot:[240,300], zs:0.40, pf:"#eef8ff", ar:4},
  {id:"hroch",  name:"Hroch",  bg:HROCH_BG,  ani:HROCH,  foot:[240,300], zs:0.40, pf:"#bfe6f5", ar:0},
  {id:"jezek",  name:"Ježek",  bg:JEZEK_BG,  ani:JEZEK,  foot:[250,302], zs:0.40, pf:"#e9dca0", ar:3},
  {id:"kun",    name:"Kůň",    bg:KUN_BG,    ani:KUN,    foot:[240,300], zs:0.40, pf:"#d9f0c4", ar:2},
  {id:"zelva",  name:"Želva",  bg:ZELVA_BG,  ani:ZELVA,  foot:[240,302], zs:0.40, pf:"#f9e2a8", ar:3},
  {id:"opice",  name:"Opice",  bg:OPICE_BG,  ani:OPICE,  foot:[240,300], zs:0.42, pf:"#cdeec0", ar:4},
  {id:"velbloud", name:"Velbloud", bg:VELBLOUD_BG, ani:VELBLOUD, foot:[240,300], zs:0.38, pf:"#f9e2a8", ar:0},
  {id:"jelen",  name:"Jelen",  bg:JELEN_BG,  ani:JELEN,  foot:[240,300], zs:0.38, th:250, pf:"#c5ecaa", ar:1},
  {id:"pes",    name:"Pes",    bg:PES_BG,    ani:PES,    foot:[240,300], zs:0.42, pf:"#d9f0c4", ar:2},
  {id:"slepice",name:"Slepice",bg:SLEPICE_BG,ani:SLEPICE,foot:[244,302], zs:0.38, pf:"#e9dca0", ar:3},
  {id:"koala",  name:"Koala",  bg:KOALA_BG,  ani:KOALA,  foot:[240,300], zs:0.40, pf:"#cdeec0", ar:4},
  {id:"vlk",    name:"Vlk",    bg:VLK_BG,    ani:VLK,    foot:[236,300], zs:0.42, pf:"#eef8ff", ar:1},
  {id:"kocka",  name:"Kočka",  bg:KOCKA_BG,  ani:KOCKA,  foot:[240,300], zs:0.42, pf:"#d9f0c4", ar:2},
  {id:"delfin", name:"Delfín", bg:DELFIN_BG, ani:DELFIN, foot:[240,290], zs:0.40, th:180, pf:"#8fd3f5", ar:5},
  {id:"krab",   name:"Krab",   bg:KRAB_BG,   ani:KRAB,   foot:[240,300], zs:0.40, th:185, pf:"#f9e2a8", ar:5},
  {id:"chobotnice", name:"Chobotnice", bg:CHOBOT_BG, ani:CHOBOT, foot:[240,300], zs:0.38, th:230, pf:"#8fd3f5", ar:5},
  {id:"velryba", name:"Velryba", bg:VELRYBA_BG, ani:VELRYBA, foot:[240,300], zs:0.40, th:205, pf:"#6ec3f0", ar:5},
  {id:"tulen",  name:"Tuleň",  bg:TULEN_BG,  ani:TULEN,  foot:[240,300], zs:0.40, th:230, pf:"#d3f1ff", ar:5},
  {id:"konik",  name:"Mořský koník", bg:KONIK_BG, ani:KONIK, foot:[246,302], zs:0.38, th:240, pf:"#8fd3f5", ar:5}
];
PICS.forEach(function(p){ p.total = count(p.bg) + count(p.ani); });
window.PISMENKA_PICS = PICS;
})();
