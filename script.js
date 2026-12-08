// Existing online artwork; no generated image assets.
const base = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
const sprites = {
    art: base + 'other/official-artwork/54.png',
    home: base + 'other/home/54.png',
    dream: base + 'other/dream-world/54.svg',
    front: base + '54.png',
    emerald: base + 'versions/generation-iii/emerald/54.png',
    platinum: base + 'versions/generation-iv/platinum/54.png'
};
document.querySelectorAll('[data-sprite]').forEach(img=>img.src=sprites[img.dataset.sprite]);
// Draw each carnation using layered, scalloped SVG paths.
const svg=document.querySelector('#flowers');
const ns='http://www.w3.org/2000/svg';
function shape(tag,attrs,parent=svg){const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));parent.append(el);return el;}
function path(d,fill,stroke='none',width=1,parent=svg){return shape('path',{d,fill,stroke,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round'},parent);}
// Deterministic botanical illustration: no raster or generated image assets.
const defs=shape('defs',{});
function gradient(id,stops,radial=false){const g=shape(radial?'radialGradient':'linearGradient',{id,...(radial?{cx:'38%',cy:'28%',r:'75%'}:{x1:'0%',y1:'0%',x2:'100%',y2:'100%'})},defs);stops.forEach(([offset,color])=>shape('stop',{offset,'stop-color':color},g));}
gradient('petal',[['0%','#fff8c5'],['38%','#ffe57d'],['80%','#edb735'],['100%','#bc801c']],true);
gradient('lightPetal',[['0%','#fffce0'],['55%','#ffe58a'],['100%','#e8ad2e']],true);
gradient('leaf',[['0%','#b2be79'],['50%','#738b50'],['100%','#405c38']]);
gradient('bouquetPaper',[['0%','#fff9df'],['45%','#f5e2ae'],['100%','#c9a46c']]);
gradient('ribbon',[['0%','#b68024'],['35%','#ffe59b'],['65%','#e0a532'],['100%','#a66b1e']]);
const blooms=[[125,155,49,-12],[205,104,53,12],[293,102,51,-5],[373,158,49,10],[96,235,43,8],[183,203,54,-8],[273,185,58,2],[352,235,51,-10],[235,267,48,9],[326,288,36,15],[156,283,34,-12]];
const buds=[[83,118,-25],[345,76,22],[413,213,35],[64,277,-28]];
path('M67 265 Q105 288 148 296 L250 490 L355 296 Q400 285 432 264 L282 525 L223 525Z','url(#bouquetPaper)','#b78e52',1.4);
[...blooms,...buds].forEach(([x,y])=>{path(`M${x} ${y} Q${x-12} 315 250 486`,'none','#526e40',4);path(`M${x+1} ${y} Q${x-10} 315 251 486`,'none','#a4b675',1);});
for(let i=0;i<14;i++){const y=235+i*5,x=115+(i*47%260),side=i%2?1:-1,len=35+i%5*9;path(`M${x} ${y+45} Q${x+side*len*.9} ${y+8} ${x+side*len} ${y-20} Q${x+side*12} ${y-1} ${x} ${y+45}`,'url(#leaf)','#617b43',.8);path(`M${x} ${y+45} Q${x+side*len*.65} ${y+5} ${x+side*len} ${y-20}`,'none','#c1ce91',.7);}
function petalOutline(w,h,phase){let d=`M0 3 Q${-w*.75} ${-h*.22} ${-w*.88} ${-h*.55}`;for(let k=0;k<=24;k++){const a=Math.PI-k*Math.PI/24;const r=1+.065*Math.sin(k*2.7+phase)+.028*Math.cos(k*4.1);d+=` L${(Math.cos(a)*w*.9*r).toFixed(2)} ${(-h*.55-Math.sin(a)*h*.46*r).toFixed(2)}`;}return d+` Q${w*.7} ${-h*.2} 0 3Z`;}
// Individual fan-shaped carnation petals with irregular, finely toothed edges.
function carnation(x, y, r, rot) {
    const g = shape('g', {transform: `translate(${x} ${y}) rotate(${rot}) scale(${r/50} ${r/50*.83})`});
    // Dense, overlapping fans with a ruffled edge, including the heart.
    // Offset their roots rather than converging into a daisy-like pinwheel.
    let seed = Math.round(x * 103 + y * 71);
    function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    const palettes = [ ['#dfac32','#f2c349','#f9d267'], ['#e8b63b','#f6ce59','#ffdf80'], ['#efbf46','#ffda70','#ffe79a'], ['#edbd46','#ffda72','#ffe9a4'] ];
    function fan(cx, cy, angle, w, h, layer) {
        const pg = shape('g', {transform: `translate(${cx} ${cy}) rotate(${angle})`}, g);
        const points = [];
        for (let k = 0; k <= 13; k++) {
            const t = k / 13;
            const xx = -w + 2*w*t;
            const yy = -h*(.55 + .45*Math.sin(Math.PI*t)) + (random()-.5)*h*.14;
            points.push([xx, yy]);
        }
        let d = `M ${-w*.22} 3 Q ${-w*.85} ${-h*.13} ${points[0][0]} ${points[0][1]}`;
        for (let k=1; k<points.length; k++) {
            const [px,py]=points[k-1], [qx,qy]=points[k];
            d += ` Q ${(px+qx)/2} ${Math.min(py,qy)-h*(.07+random()*.09)} ${qx} ${qy}`;
        }
        d += ` Q ${w*.87} ${-h*.12} ${w*.15} 3 Q 0 7 ${-w*.22} 3 Z`;
        const colors = palettes[layer];
        path(d, colors[Math.floor(random()*3)], '#bd8d30', .48, pg);
        // Short, curved folds fade into the next overlapping petal.
        path(`M ${-w*.12} 0 Q ${-w*.48} ${-h*.32} ${-w*.39} ${-h*.68} M ${w*.10} 0 Q ${w*.36} ${-h*.32} ${w*.28} ${-h*.65}`, 'none', '#b88b32', .5, pg).setAttribute('opacity', '.42');
    }
    // Outside petals give the bloom an asymmetric, fluffy silhouette.
    for (let i=0; i<13; i++) {
        const a=i*360/13+(random()-.5)*19;
        const rad=a*Math.PI/180;
        fan(Math.sin(rad)*13, -Math.cos(rad)*13, a, 15+random()*5, 31+random()*7, 0);
    }
    // Overlapping middle petals are deliberately staggered and offset.
    for (let i=0; i<15; i++) {
        const a=i*360/15+17+(random()-.5)*32, rad=a*Math.PI/180;
        fan(Math.sin(rad)*9+(random()-.5)*7, -Math.cos(rad)*9+(random()-.5)*7, a, 12+random()*5, 21+random()*10, 1);
    }
    for (let i=0; i<13; i++) {
        const a=i*137.5+random()*35, rad=a*Math.PI/180;
        fan(Math.sin(rad)*6, -Math.cos(rad)*6, a, 9+random()*5, 13+random()*9, 2);
    }
    // The heart is a compact bunch of curled petals, not a flat central disc.
    for (let i=0; i<11; i++) {
        const a=i*137.5+random()*45;
        fan((random()-.5)*12, (random()-.5)*10, a, 5+random()*4, 8+random()*7, 3);
    }
}

buds.forEach(([x,y,a])=>{const g=shape('g',{transform:`translate(${x} ${y}) rotate(${a})`});for(let j=0;j<3;j++){const pg=shape('g',{transform:`rotate(${(j-2)*12})`},g);path(petalOutline(9,27,j),'url(#lightPetal)','#c79532',.65,pg);}path('M-12 -9 Q-9 13 0 18 Q10 10 12 -9 L3 -2 L0 -12 L-4 -2Z','url(#leaf)','#587343',.7,g);});
blooms.forEach(b=>carnation(...b));
// Layered florist paper and satin ribbon.
path('M62 291 Q133 310 250 370 L224 523 Q172 443 62 291Z','url(#bouquetPaper)','#b99560',1.3);
path('M438 286 Q352 312 250 370 L280 523 Q344 421 438 286Z','url(#bouquetPaper)','#b99560',1.3);
path('M91 307 L225 363 L224 523 L160 395Z','#fff3ce','#d1b17b',1);
path('M405 304 L272 359 L280 523 L345 398Z','#e8cf9a','#c7a46b',1);
path('M118 320 Q190 347 250 374 L224 523 L205 397Z','#f1dca6','#c7a46b',.8);
path('M250 443 Q227 480 205 505 L223 499 L233 514 L253 452 Q275 484 288 506 L291 488 L309 491 Q278 464 257 443Z','url(#ribbon)','#b08030',1.2);
path('M251 444 C205 396 170 413 190 438 Q209 462 251 449 C297 398 335 412 314 440 Q291 461 251 449Z','url(#ribbon)','#a57326',1.6);
path('M249 445 Q212 416 193 429 Q216 436 249 445 M257 445 Q294 415 313 430 Q290 438 257 445','none','#fff1b0',2);
shape('ellipse',{cx:253,cy:445,rx:13,ry:11,fill:'url(#ribbon)',stroke:'#a57326','stroke-width':1.2});
// One transparent online Psyduck per large bloom. SVG coordinates keep the feet on the flower.
const duckArt = [sprites.art, sprites.home, sprites.dream, sprites.front, sprites.emerald, sprites.platinum];
blooms.filter(b => b[2] >= 43).forEach(([x, y, r], i) => {
    const size = r * 1.42;
    const img=shape('image',{href:duckArt[i%duckArt.length],x:x-size/2,y:y-size+5,width:size,height:size,preserveAspectRatio:'xMidYMax meet'});
    img.addEventListener('error',()=>{if(img.getAttribute('href')!==sprites.art) img.setAttribute('href',sprites.art);});
});

// Scatter small, individually ruffled carnation petals across all three sections.
document.querySelectorAll('main section').forEach((section,si)=>{const scatter=document.createElement('div');scatter.className='petal-scatter';scatter.setAttribute('aria-hidden','true');for(let i=0;i<20;i++){const p=document.createElementNS(ns,'svg');p.setAttribute('viewBox','-18 -30 36 36');p.style.cssText=`left:${(i*37+si*11)%98}%;top:${(i*23+si*17)%95}%;width:${12+i%5*4}px;transform:rotate(${i*71}deg);`;shape('path',{d:petalOutline(14,27,i),fill:i%2?'#f5ca58':'#ffe398',stroke:'#d4a039','stroke-width':.65},p);shape('path',{d:'M0 0 Q-3 -12 -6 -21 M0 0 Q4 -13 7 -20',fill:'none',stroke:'#c99530','stroke-width':.7,opacity:.55},p);scatter.append(p);}section.prepend(scatter);});
const open = document.querySelector('#openLetter');
const paper = document.querySelector('#paper');
const close = document.querySelector('#closeLetter');
const wrap = document.querySelector('.letter-wrap');
open.addEventListener('click', () => {
    if (open.getAttribute('aria-expanded') === 'true') return;
    open.setAttribute('aria-expanded','true');
    wrap.classList.add('unfolded');
    paper.hidden = false;
    requestAnimationFrame(() => {
        paper.scrollIntoView({behavior: "smooth", block: "center"});
        close.focus({preventScroll:true});
    });
});
close.addEventListener('click', () => {
    paper.hidden = true;
    wrap.classList.remove('unfolded');
    open.setAttribute('aria-expanded','false');
    open.focus({preventScroll:true});
});

// The ten original photographs, in filename order.
const photos = [
    "assets/0054B807-D49B-4299-9C85-E599C52A9D1D.jpeg",
    "assets/70D7DF9F-4679-4963-8251-B799DABF37BF.jpeg",
    "assets/8127491D-2968-47DF-B1E2-00554958DB65.jpeg",
    "assets/DC55556D-502D-4360-9921-49E6892D531B.jpeg",
    "assets/IMG_0608.jpeg",
    "assets/IMG_0820.jpeg",
    "assets/IMG_1538.jpeg",
    "assets/IMG_1675.jpeg",
    "assets/IMG_1866.jpeg",
    "assets/att.3sZoCUHPEeTjRWrv45Vb42xdLWIoKT6vP8Syi1nbSPs.jpeg"
];
const album = document.querySelector('#album');
const tilts = [-3,2,-2,3,-2,2,-1,2,-3,3];
const stickerSprites = [sprites.art,sprites.home,sprites.dream,sprites.front,sprites.emerald,sprites.platinum,sprites.art,sprites.home,sprites.front,sprites.emerald];
photos.forEach((src, i) => {
    const frame = document.createElement('article');
    frame.className = 'frame';
    frame.style.setProperty('--tilt', `${tilts[i]}deg`);
    const photo = document.createElement('div');
    photo.className = 'photo';
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Photo ${i + 1}`;
    img.loading = 'lazy';
    photo.append(img);
    const sticker = document.createElement('img');
    sticker.className = 'frame-sticker';
    sticker.src = stickerSprites[i];
    sticker.alt = '';
    frame.append(photo, sticker);
    album.append(frame);
});


// Splash screen enter animation.
const psyduckCry = new Audio('assets/sounds/cries_pokemon_legacy_54.ogg');
psyduckCry.preload = 'auto';
psyduckCry.volume = 0.8;
const splash = document.querySelector('#splash');
const enterDuck = document.querySelector('#enterDuck');
const enterButton = document.querySelector('#enterWorld');
if (splash && enterDuck && enterButton) {
    const burst = enterDuck.querySelector('.burst');
    // A large, playful burst of golden confetti, stars and tiny Psyducks.
    for (let i = 0; i < 72; i++) {
        const angle = i * Math.PI * 2 / 72;
        const distance = 0.22 + (i % 5) * 0.12;
        const piece = document.createElement(i % 9 === 0 ? 'img' : 'span');
        piece.className = 'burst-piece';
        if (piece.tagName === 'IMG') {
            piece.src = [sprites.art, sprites.home, sprites.dream, sprites.front][Math.floor(i/9)%4];
            piece.alt = '';
            piece.classList.add('mini-burst-duck');
        } else {
            piece.textContent = ['✦','♥','✧',''][i % 4];
            piece.classList.add('confetti-piece');
            if (i % 4 === 3) piece.classList.add('gold-dot');
        }
        piece.style.setProperty('--dx', Math.cos(angle) * distance * 100 + 'vmax');
        piece.style.setProperty('--dy', Math.sin(angle) * distance * 100 + 'vmax');
        piece.style.setProperty('--spin', (i % 2 ? 1 : -1) * (90 + i * 7) + 'deg');
        piece.style.animationDelay = (420 + (i % 8) * 25) + 'ms';
        burst.append(piece);
    }
    enterButton.addEventListener('click', () => {
        if (enterDuck.classList.contains('explode')) return;
        // Play directly on the tap so mobile browsers permit audio.
        psyduckCry.play().catch(() => { /* Continue silently if audio is unavailable. */ });
        enterDuck.classList.add('explode');
        enterButton.disabled = true;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.setTimeout(() => splash.classList.add('is-leaving'), reduced ? 0 : 1550);
        window.setTimeout(() => {
            splash.remove();
            document.body.classList.remove('pre-enter');
        }, reduced ? 30 : 2350);
    });
}
