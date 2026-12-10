/* Písmenka: zvířátka dne. Každý obrázek je scéna 480×360 rozdělená na části (class="p"),
   které se vybarvují po jedné. data-g: b = okolí, a = zvířátko, e = oči (vždy poslední).
   Zvířátko kouká doprava (běží k dvířkům vpravo). Pro běh: data-sw = kmitající noha (směr ±1, střed data-pv),
   data-wg = ocas (střed otáčení), data-hd = hlava. foot = bod u nohou, zs = měřítko v zoo. Jen ES5 (staré Safari). */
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

function count(s){ return s.split('class="p"').length - 1; }
var PICS = [
  {id:"lev",    name:"Lev",    bg:LION_BG, ani:LION, foot:[240,300], zs:0.42, pf:"#f6e3a1"},
  {id:"liska",  name:"Liška",  bg:FOX_BG,  ani:FOX,  foot:[236,300], zs:0.42, pf:"#c5ecaa"},
  {id:"tucnak", name:"Tučňák", bg:PEN_BG,  ani:PEN,  foot:[242,302], zs:0.36, pf:"#eef8ff"}
];
PICS.forEach(function(p){ p.total = count(p.bg) + count(p.ani); });
window.PISMENKA_PICS = PICS;
})();
