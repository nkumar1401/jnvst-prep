// ================================================================
// JNVST CLASS 6 — VISUAL FIGURE QUESTION BANK
// MAT questions use inline SVG figures (like real paper)
// Each question has: q (text), svg (inline SVG), opts, ans, exp
// Arithmetic & Language: Marathi medium text questions
// ================================================================

// SVG helper constants
const S = {
  w: 320, h: 80,
  box: (x,y,w,h,fill='none',stroke='#222',sw=2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
  circle: (cx,cy,r,fill='none',stroke='#222',sw=2) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
  tri: (pts,fill='none',stroke='#222',sw=2) =>
    `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
  line: (x1,y1,x2,y2,stroke='#222',sw=2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`,
  dot: (cx,cy,r=4) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#222"/>`,
  text: (x,y,t,fs=13,anchor='middle') =>
    `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${anchor}" fill="#222" font-family="Arial">${t}</text>`,
  arrow: (x1,y1,x2,y2,col='#222') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2" marker-end="url(#arr)"/>`,
  wrap: (content, w=380, h=110) =>
    `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;min-height:90px;max-width:100%;display:block;background:transparent">
      <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#222"/></marker></defs>
      ${content}</svg>`
};

// ── SVG FIGURE GENERATORS ────────────────────────────────────────

function figureMatchSVG(shapes) {
  // shapes = [{type, x, cx, cy, ...}, ...]
  // Render 4 labeled options (A B C D) each in a 70x70 box
  let out = '';
  const labels = ['A','B','C','D'];
  shapes.forEach((s, i) => {
    const ox = 10 + i*78;
    out += S.box(ox, 5, 70, 70, '#f8f8f8', '#888', 1);
    out += S.text(ox+35, 85, labels[i], 12);
    if(s.type==='circle') out += S.circle(ox+35, 40, s.r||22, s.fill||'none', '#222', 2);
    if(s.type==='square') out += S.box(ox+s.px, s.py, s.sz, s.sz, s.fill||'none', '#222', 2);
    if(s.type==='triangle') out += S.tri(`${ox+35},${s.ty1} ${ox+s.tx2},${s.ty2} ${ox+s.tx3},${s.ty3}`, s.fill||'none', '#222', 2);
    if(s.dot) out += S.dot(ox+s.dot[0], s.dot[1]);
    if(s.dot2) out += S.dot(ox+s.dot2[0], s.dot2[1]);
    if(s.cross) {
      out += S.line(ox+s.cross[0], s.cross[1], ox+s.cross[2], s.cross[3]);
      out += S.line(ox+s.cross[4], s.cross[5], ox+s.cross[6], s.cross[7]);
    }
    if(s.inner) {
      if(s.inner==='circle') out += S.circle(ox+35, 40, 10, '#222');
      if(s.inner==='square') out += S.box(ox+27, 32, 16, 16, '#222');
    }
    if(s.line) out += S.line(ox+s.line[0], s.line[1], ox+s.line[2], s.line[3]);
    if(s.diag) out += S.line(ox+s.diag[0], s.diag[1], ox+s.diag[2], s.diag[3], '#222', 1.5);
    if(s.label) out += S.text(ox+35, 44, s.label, 16);
  });
  return S.wrap(out, 332, 92);
}

function seriesSVG(frames) {
  // frames = array of SVG content strings (each 60x60)
  const n = frames.length;
  let out = '';
  frames.forEach((f, i) => {
    const ox = 8 + i*72;
    if(i < n-1) {
      out += f(ox);
      out += S.text(ox+30, 85, (i+1).toString(), 11);
    } else {
      // Last is the question mark
      out += S.box(ox, 5, 62, 62, '#fffbe6', '#e0a000', 2);
      out += S.text(ox+31, 44, '?', 28);
      out += S.text(ox+31, 82, '?', 11);
    }
  });
  return S.wrap(out, 8 + n*72 + 4, 92);
}

function mirrorSVG(original, mirrored) {
  let out = '';
  // Original (left)
  out += S.text(80, 14, 'दिलेली आकृती', 11);
  out += original(10, 18);
  // Mirror line
  out += S.line(158, 10, 158, 82, '#aaa', 2);
  out += S.text(159, 8, '↕ आरसा', 10);
  // Options right side
  out += S.text(240, 14, 'आरसा प्रतिबिंब', 11);
  // A B C D options
  const opts = mirrored;
  opts.forEach((fn, i) => {
    const ox = 168 + i*38;
    out += fn(ox, 18);
    out += S.text(ox+18, 85, ['A','B','C','D'][i], 11);
  });
  return S.wrap(out, 340, 92);
}

function oddOneSVG(items) {
  // 4 items, one is different
  let out = '';
  items.forEach((item, i) => {
    const ox = 10 + i*78;
    out += S.box(ox, 5, 68, 68, '#f8f8f8', '#888', 1);
    out += item(ox);
    out += S.text(ox+34, 84, ['A','B','C','D'][i], 12);
  });
  return S.wrap(out, 330, 90);
}

function patternSVG(cells) {
  // 3x3 grid, last cell is ?
  let out = '';
  for(let r=0; r<3; r++) {
    for(let c=0; c<3; c++) {
      const idx = r*3+c;
      const x = 8 + c*88, y = 5 + r*82;
      out += S.box(x, y, 80, 74, '#fafafa', '#999', 1);
      if(idx===8) {
        out += S.box(x, y, 80, 74, '#fffbe6', '#e0a000', 2);
        out += S.text(x+40, y+44, '?', 30);
      } else {
        out += cells[idx](x, y);
      }
    }
  }
  return S.wrap(out, 272, 256);
}

// ═══════════════════════════════════════════════════════════════
// MENTAL ABILITY — ALL WITH SVG FIGURES
// ═══════════════════════════════════════════════════════════════

const MAT = [

// ── FIGURE MATCHING (8 questions) ───────────────────────────────
{
  q:"कोणती आकृती दिलेल्या आकृतीशी (★) तंतोतंत जुळते?",
  svg: figureMatchSVG([
    {type:'square',px:8,py:8,sz:54,label:'★'},
    {type:'circle',r:27,label:'★'},
    {type:'square',px:8,py:8,sz:54,label:'✦'},
    {type:'square',px:8,py:8,sz:54,label:'★'},
    {type:'square',px:8,py:8,sz:54,label:'✶'},
  ]).replace('figureMatchSVG',''),
  svg: (() => {
    const labels = ['★','★','✦','★','✶'];
    const fills = ['none','none','none','none','none'];
    let out='';
    [{shape:'sq',lbl:'★'},{shape:'ci',lbl:'★'},{shape:'sq',lbl:'✦'},{shape:'sq',lbl:'★'},{shape:'sq',lbl:'✶'}].slice(1).forEach((s,i)=>{
      const ox=10+i*78;
      out+=S.box(ox,5,70,70,'#f8f8f8','#888',1);
      if(s.shape==='sq') out+=S.box(ox+5,10,60,60,'none','#222',2);
      else out+=S.circle(ox+35,40,28,'none','#222',2);
      out+=S.text(ox+35,44,s.lbl,20);
      out+=S.text(ox+35,84,['A','B','C','D'][i],12);
    });
    return S.wrap(`
      <text x="10" y="14" font-size="11" fill="#555" font-family="Arial">दिलेली: चौकोनात ★</text>
      <rect x="10" y="18" width="55" height="55" fill="#e8f4ff" stroke="#222" stroke-width="2"/>
      <text x="37" y="52" font-size="22" text-anchor="middle" fill="#222" font-family="Arial">★</text>
      <line x1="78" y1="5" x2="78" y2="80" stroke="#bbb" stroke-width="1"/>
      ${out}
    `, 340, 90);
  })(),
  opts:["A) वर्तुळात ★","B) चौकोनात ✦","C) चौकोनात ★","D) चौकोनात ✶"],
  ans:"C",
  exp:"चौकोन (आकार) + ★ (चिन्ह) — दोन्ही तंतोतंत जुळणे आवश्यक. पर्याय C = चौकोनात ★."
},
{
  q:"दिलेल्या आकृतीशी जुळणारी आकृती कोणती? (वर्तुळात उजवीकडे ठिपका)",
  svg: (() => {
    let out = `<text x="10" y="13" font-size="11" fill="#555" font-family="Arial">दिलेली:</text>`;
    out += S.circle(45,45,28,'none','#222',2);
    out += S.dot(62,45,5);
    out += `<line x1="82" y1="5" x2="82" y2="80" stroke="#bbb" stroke-width="1"/>`;
    const opts2 = [
      ()=>{ let s=''; s+=S.circle(0,0,0); return s; }, // placeholder
    ];
    const configs = [
      {dot:[14,30]}, // dot top-left = wrong position
      {dot:[35,45]}, // dot centre = wrong
      {dot:[52,45]}, // dot right = CORRECT
      {dot:[35,58]}, // dot bottom = wrong
    ];
    configs.forEach((c,i)=>{
      const ox=90+i*62;
      out+=S.circle(ox+24,45,22,'none','#222',2);
      out+=S.dot(ox+c.dot[0],c.dot[1],4);
      out+=S.text(ox+24,82,['A','B','C','D'][i],12);
    });
    return S.wrap(out,340,88);
  })(),
  opts:["A) ठिपका वरच्या डावीकडे","B) ठिपका मध्यभागी","C) ठिपका उजवीकडे","D) ठिपका खालच्या बाजूला"],
  ans:"C",
  exp:"दिलेल्या आकृतीत वर्तुळाच्या उजव्या बाजूला ठिपका आहे. पर्याय C जुळतो."
},
{
  q:"खालीलपैकी कोणती आकृती दिलेल्याशी जुळते? (आत कर्ण असलेला चौकोन)",
  svg: (() => {
    let out=`<text x="4" y="13" font-size="11" fill="#555" font-family="Arial">दिलेली:</text>`;
    out+=S.box(8,18,52,52);
    out+=S.line(8,18,60,70,'#222',1.5);
    out+=`<line x1="82" y1="5" x2="82" y2="80" stroke="#bbb" stroke-width="1"/>`;
    // A: rect + diag correct
    out+=S.box(90,18,52,52);out+=S.line(90,18,142,70,'#222',1.5);out+=S.text(116,82,'A',12);
    // B: rect + wrong diag (other way)
    out+=S.box(155,18,52,52);out+=S.line(207,18,155,70,'#222',1.5);out+=S.text(181,82,'B',12);
    // C: rect + vertical line
    out+=S.box(220,18,52,52);out+=S.line(246,18,246,70,'#222',1.5);out+=S.text(246,82,'C',12);
    // D: rect + horizontal line
    out+=S.box(285,18,52,52);out+=S.line(285,44,337,44,'#222',1.5);out+=S.text(311,82,'D',12);
    return S.wrap(out,342,88);
  })(),
  opts:["A) चौकोन + कर्ण (वर डावे→खाली उजवे)","B) चौकोन + कर्ण (वर उजवे→खाली डावे)","C) चौकोन + उभी रेषा","D) चौकोन + आडवी रेषा"],
  ans:"A",
  exp:"दिलेल्या आकृतीत कर्ण रेषा वरच्या डाव्या कोपऱ्यापासून खालच्या उजव्या कोपऱ्याकडे आहे. पर्याय A जुळतो."
},

// ── ODD ONE OUT (8 questions) ────────────────────────────────────
{
  q:"खालील 4 आकृत्यांपैकी विषम (वेगळी) कोणती?",
  svg: (() => {
    let out='';
    // A,B,C = triangles pointing UP; D = triangle pointing DOWN
    const tris=[
      {pts:'35,12 12,62 58,62'},
      {pts:'35,12 12,62 58,62'},
      {pts:'35,12 12,62 58,62'},
      {pts:'35,62 12,12 58,12'}, // inverted
    ];
    tris.forEach((t,i)=>{
      const ox=10+i*78;
      out+=S.box(ox,5,68,68,'#f8f8f8','#888',1);
      const pts2=t.pts.split(' ').map(p=>{const[a,b]=p.split(',');return `${parseInt(a)+ox},${parseInt(b)+5}`;}).join(' ');
      out+=`<polygon points="${pts2}" fill="none" stroke="#222" stroke-width="2"/>`;
      out+=S.text(ox+34,84,['A','B','C','D'][i],12);
    });
    return S.wrap(out,330,90);
  })(),
  opts:["A) त्रिकोण","B) त्रिकोण","C) त्रिकोण","D) उलटा त्रिकोण"],
  ans:"D",
  exp:"A, B, C — सर्व वरच्या दिशेचे त्रिकोण. D — खालच्या दिशेचा (उलटा) त्रिकोण. म्हणून D विषम."
},
{
  q:"खालीलपैकी विषम आकृती कोणती? (आतील आकाराच्या आधारावर)",
  svg: (() => {
    let out='';
    // A,B,C = large shape with dot; D = large shape with square inside
    const configs=[
      {outer:'circle',inner:'dot'},
      {outer:'square',inner:'dot'},
      {outer:'triangle',inner:'dot'},
      {outer:'square',inner:'square'},
    ];
    configs.forEach((c,i)=>{
      const ox=10+i*78;
      out+=S.box(ox,5,68,68,'#f8f8f8','#888',1);
      if(c.outer==='circle') out+=S.circle(ox+34,38,26,'none','#222',2);
      else if(c.outer==='square') out+=S.box(ox+8,12,52,52,'none','#222',2);
      else out+=`<polygon points="${ox+34},${10} ${ox+8},${65} ${ox+60},${65}" fill="none" stroke="#222" stroke-width="2"/>`;
      if(c.inner==='dot') out+=S.dot(ox+34,38,5);
      else out+=S.box(ox+26,30,16,16,'#222');
      out+=S.text(ox+34,84,['A','B','C','D'][i],12);
    });
    return S.wrap(out,330,90);
  })(),
  opts:["A) वर्तुळात ठिपका","B) चौकोनात ठिपका","C) त्रिकोणात ठिपका","D) चौकोनात चौकोन"],
  ans:"D",
  exp:"A, B, C — मोठ्या आकृतीत ठिपका आहे. D — मोठ्या चौकोनात लहान चौकोन आहे (ठिपका नाही). विषम = D."
},
{
  q:"विषम आकृती शोधा: (रंगाच्या आधारावर)",
  svg: (() => {
    let out='';
    // A,B,C = filled black; D = empty/white
    const configs=[
      {fill:'#222'},{fill:'#222'},{fill:'#222'},{fill:'none'}
    ];
    configs.forEach((c,i)=>{
      const ox=10+i*78;
      out+=S.box(ox,5,68,68,'#f8f8f8','#888',1);
      out+=S.circle(ox+34,38,24,c.fill,'#222',2);
      out+=S.text(ox+34,84,['A','B','C','D'][i],12);
    });
    return S.wrap(out,330,90);
  })(),
  opts:["A) भरलेले वर्तुळ","B) भरलेले वर्तुळ","C) भरलेले वर्तुळ","D) रिकामे वर्तुळ"],
  ans:"D",
  exp:"A, B, C — सर्व काळ्या रंगाने भरलेली वर्तुळे. D — रिकामे (पांढरे) वर्तुळ. विषम = D."
},

// ── ANALOGY (8 questions) ────────────────────────────────────────
{
  q:"□ : ■ :: ○ : ? (रिकामे : भरलेले)",
  svg: (() => {
    let out='';
    out+=S.box(8,20,50,50,'none','#222',2); out+=S.text(33,52,'□',11);
    out+=S.text(70,48,':',18); 
    out+=S.box(85,20,50,50,'#222','#222',2); out+=S.text(110,52,'■',11);
    out+=S.text(145,48,'::',18);
    out+=S.circle(175,45,22,'none','#222',2); out+=S.text(175,52,'○',11);
    out+=S.text(207,48,':',18);
    // options
    const opts2=[['#222','●'],['none','○'],['#555','◑'],['#888','◔']];
    opts2.forEach(([f,l],i)=>{
      const ox=220+i*28;
      out+=S.circle(ox+10,45,11,f,'#222',2);
      out+=S.text(ox+10,72,['A','B','C','D'][i],10);
    });
    return S.wrap(out,340,78);
  })(),
  opts:["A) ● (भरलेले)","B) ○ (रिकामे)","C) अर्धे भरलेले","D) थोडे भरलेले"],
  ans:"A",
  exp:"□ (रिकामे) → ■ (भरलेले). तसेच ○ (रिकामे) → ● (भरलेले). उत्तर A."
},
{
  q:"↑ : ↓ :: → : ? (विरुद्ध दिशा)",
  svg: (() => {
    let out='';
    const arrowSVG=(x,y,dir,lbl)=>{
      const cx=x+20, cy=y+20;
      const map={up:[cx,y+4,cx,y+34],dn:[cx,y+34,cx,y+4],rt:[x+4,cy,x+38,cy],lt:[x+38,cy,x+4,cy]};
      const [x1,y1,x2,y2]=map[dir];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2.5" marker-end="url(#arr)"/>
              <text x="${cx}" y="${y+54}" font-size="11" text-anchor="middle" fill="#555" font-family="Arial">${lbl}</text>`;
    };
    out+=arrowSVG(10,15,'up','↑');
    out+=S.text(52,38,':',18);
    out+=arrowSVG(62,15,'dn','↓');
    out+=S.text(106,38,'::',18);
    out+=arrowSVG(120,15,'rt','→');
    out+=S.text(164,38,':',18);
    out+=S.text(185,38,'?',22);
    const dirs=[['dn','↓'],['up','↑'],['lt','←'],['rt','→']];
    dirs.forEach(([d,l],i)=>{
      out+=arrowSVG(215+i*30,15,d,['A','B','C','D'][i]);
    });
    return S.wrap(`<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#222"/></marker></defs>${out}`,460,100);
  })(),
  opts:["A) ↓","B) ↑","C) ←","D) →"],
  ans:"C",
  exp:"↑ चे विरुद्ध ↓. तसेच → चे विरुद्ध ← (डावा बाण). उत्तर C."
},
{
  q:"△ : ▽ :: □ : ? (आकृती उलटवणे)",
  svg: (() => {
    let out='';
    out+=`<polygon points="30,65 5,65 17,20" fill="none" stroke="#222" stroke-width="2"/>`;
    out+=S.text(18,80,':',14); out+=S.text(22,82,'△',10);
    out+=S.text(44,50,':',18);
    out+=`<polygon points="70,20 95,20 82,65" fill="none" stroke="#222" stroke-width="2"/>`;
    out+=S.text(72,82,'▽',10);
    out+=S.text(104,50,'::',18);
    out+=S.box(118,22,42,42,'none','#222',2); out+=S.text(126,82,'□',10);
    out+=S.text(168,50,':',18);
    // options: A=diamond (rotated sq), B=same sq, C=rect, D=triangle
    out+=`<polygon points="200,62 185,42 200,22 215,42" fill="none" stroke="#222" stroke-width="2"/>`;
    out+=S.text(200,78,'A',11);
    out+=S.box(225,22,42,42,'none','#222',2); out+=S.text(246,78,'B',11);
    out+=S.box(278,28,42,30,'none','#222',2); out+=S.text(299,78,'C',11);
    out+=`<polygon points="336,62 321,22 351,22" fill="none" stroke="#222" stroke-width="2"/>`;
    out+=S.text(336,78,'D',11);
    return S.wrap(`<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#222"/></marker></defs>${out}`,490,110);
  })(),
  opts:["A) हिरा (◇ — 45° फिरवलेला चौकोन)","B) चौकोन (तसाच)","C) आयत","D) त्रिकोण"],
  ans:"B",
  exp:"△ वरून खाली उलटवल्यास ▽ होतो. परंतु □ (चौकोन) वरून खाली उलटवला तरी तोच □ दिसतो — कारण चौकोन चारही बाजूंनी सारखा असतो. उत्तर B."
},

// ── FIGURE SERIES (8 questions) ──────────────────────────────────
{
  q:"आकृती मालिका पूर्ण करा: (ठिपके वाढत आहेत)",
  svg: (() => {
    let out='';
    const frames=[1,2,3,4];
    frames.forEach((n,i)=>{
      const ox=10+i*80;
      out+=S.box(ox,8,66,66,'#fafafa','#888',1);
      if(i<3){
        // draw n dots in a grid
        for(let d=0;d<n;d++){
          const dx=ox+16+d*14, dy=40;
          out+=S.dot(dx,dy,5);
        }
        out+=S.text(ox+33,82,(i+1).toString(),11);
      } else {
        out+=S.box(ox,8,66,66,'#fffbe6','#e0a000',2);
        out+=S.text(ox+33,48,'?',28);
        out+=S.text(ox+33,82,'?',11);
      }
    });
    return S.wrap(out,340,88);
  })(),
  opts:["A) 3 ठिपके","B) 4 ठिपके","C) 5 ठिपके","D) 6 ठिपके"],
  ans:"B",
  exp:"1→2→3→? : प्रत्येक पायरीत 1 ठिपका वाढतो. पुढे 4 ठिपके."
},
{
  q:"आकृती मालिका: (आकार 90° फिरतो प्रत्येक वेळी)",
  svg: (() => {
    let out='';
    // Frame 1: arrow UP, Frame 2: arrow RIGHT, Frame 3: arrow DOWN, Frame 4: ?
    const dirs=[
      {x1:43,y1:68,x2:43,y2:14}, // UP
      {x1:14,y1:40,x2:68,y2:40}, // RIGHT
      {x1:43,y1:14,x2:43,y2:68}, // DOWN
    ];
    dirs.forEach(({x1,y1,x2,y2},i)=>{
      const ox=i*82;
      out+=S.box(ox+8,8,66,66,'#fafafa','#888',1);
      out+=`<line x1="${ox+x1}" y1="${y1}" x2="${ox+x2}" y2="${y2}" stroke="#222" stroke-width="2.5" marker-end="url(#arr)"/>`;
      out+=S.text(ox+41,82,(i+1).toString(),11);
    });
    out+=S.box(254,8,66,66,'#fffbe6','#e0a000',2);
    out+=S.text(287,48,'?',28); out+=S.text(287,82,'?',11);
    return S.wrap(`<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#222"/></marker></defs>${out}`,450,120);
  })(),
  opts:["A) ↑ (वरचा बाण)","B) ↓ (खालचा बाण)","C) → (उजवा बाण)","D) ← (डावा बाण)"],
  ans:"D",
  exp:"↑→→→↓→? : प्रत्येक पायरीत 90° उजवीकडे फिरतो. ↓ नंतर ← (डावा बाण) येतो."
},
{
  q:"मालिका पूर्ण करा: (चौकोनात रेषा वाढत आहेत)",
  svg: (() => {
    let out='';
    for(let i=0;i<4;i++){
      const ox=10+i*80;
      out+=S.box(ox,8,66,66,'#fafafa','#888',1);
      if(i<3){
        const n=i+1;
        for(let r=0;r<n;r++){
          const yy=22+r*16;
          out+=S.line(ox+12,yy,ox+58,yy,'#222',2);
        }
        out+=S.text(ox+33,82,(i+1).toString(),11);
      } else {
        out+=S.box(ox,8,66,66,'#fffbe6','#e0a000',2);
        out+=S.text(ox+33,48,'?',28);out+=S.text(ox+33,82,'?',11);
      }
    }
    return S.wrap(out,338,88);
  })(),
  opts:["A) 2 रेषा","B) 3 रेषा","C) 4 रेषा","D) 5 रेषा"],
  ans:"C",
  exp:"1→2→3→? : प्रत्येक पायरीत 1 रेषा वाढते. पुढे 4 रेषा."
},

// ── MIRROR IMAGE (8 questions) ───────────────────────────────────
{
  q:"दिलेल्या अक्षराचे उभ्या आरशातील प्रतिबिंब कोणते?",
  svg: (() => {
    let out='';
    // Original: 'b' — loop opens to RIGHT side
    // Vertical mirror flips left-right → loop goes to LEFT = 'd'
    out+=`<text x="4" y="14" font-size="12" fill="#185FA5" font-family="Arial" font-weight="bold">दिलेले अक्षर →</text>`;
    out+=`<rect x="10" y="18" width="70" height="70" fill="#e8f4ff" stroke="#185FA5" stroke-width="2"/>`;
    out+=`<text x="24" y="76" font-size="56" font-family="serif" fill="#222">b</text>`;
    out+=`<line x1="90" y1="5" x2="90" y2="95" stroke="#ccc" stroke-width="2" stroke-dasharray="5,3"/>`;
    out+=`<text x="96" y="14" font-size="11" fill="#555" font-family="Arial">आरसा प्रतिबिंब कोणते?</text>`;
    // A=d (CORRECT: b mirrored = d), B=p, C=b (same, wrong), D=q
    [['d','#e8ffe8','#2d6a1f'],['p','#f8f8f8','#888'],['b','#f8f8f8','#888'],['q','#f8f8f8','#888']].forEach(([c,bg,br],i)=>{
      const ox=96+i*64;
      out+=`<rect x="${ox}" y="18" width="58" height="70" fill="${bg}" stroke="${br}" stroke-width="${i===0?2:1}"/>`;
      out+=`<text x="${ox+12}" y="${76}" font-size="52" font-family="serif" fill="#222">${c}</text>`;
      out+=`<text x="${ox+29}" y="${96}" font-size="12" text-anchor="middle" fill="#333" font-family="Arial">${['A','B','C','D'][i]}</text>`;
    });
    return S.wrap(out,360,100);
  })(),
  opts:["A) d","B) p","C) b (तसाच)","D) q"],
  ans:"A",
  exp:"'b' मध्ये गोल भाग उजव्या बाजूला आहे. उभ्या आरशात डावी-उजवी बदलते — गोल भाग डावीकडे जातो = 'd'. उत्तर A."
},
{
  q:"दिलेल्या बाणाचे आरशातील प्रतिबिंब कोणते?",
  svg: (() => {
    let out='';
    out+=`<text x="4" y="13" font-size="11" fill="#555" font-family="Arial">दिलेला बाण →</text>`;
    out+=`<line x1="10" y1="45" x2="65" y2="45" stroke="#222" stroke-width="3" marker-end="url(#arr)"/>`;
    out+=S.line(82,5,82,80,'#bbb',1.5);
    // Options: A=←, B=→, C=↑, D=↓
    const arrowDirs=[
      {x1:142,y1:45,x2:95,y2:45,lbl:'A'},
      {x1:165,y1:45,x2:210,y2:45,lbl:'B'},
      {x1:240,y1:72,x2:240,y2:20,lbl:'C'},
      {x1:300,y1:20,x2:300,y2:72,lbl:'D'},
    ];
    arrowDirs.forEach(({x1,y1,x2,y2,lbl},i)=>{
      out+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2.5" marker-end="url(#arr)"/>`;
      out+=S.text([118,188,240,300][i],82,lbl,12);
    });
    return S.wrap(`<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#222"/></marker></defs>${out}`,450,120);
  })(),
  opts:["A) ← (डावा बाण)","B) → (उजवा बाण)","C) ↑ (वरचा बाण)","D) ↓ (खालचा बाण)"],
  ans:"A",
  exp:"उजव्या बाणाचे (→) उभ्या आरशातील प्रतिबिंब डावा बाण (←) होतो."
},
{
  q:"खालील अक्षराचे उभ्या आरशातील प्रतिबिंब कोणते?",
  svg: (() => {
    let out='';
    out+=`<text x="4" y="13" font-size="11" fill="#555" font-family="Arial">दिलेले: 'b'</text>`;
    out+=`<text x="22" y="62" font-size="48" font-family="serif" fill="#222">b</text>`;
    out+=S.line(75,5,75,82,'#bbb',1.5);
    // Options
    const chars=['d','p','b','q'];
    chars.forEach((c,i)=>{
      const ox=85+i*60;
      out+=S.box(ox,15,52,58,'#f8f8f8','#888',1);
      out+=`<text x="${ox+10}" y="${62}" font-size="40" font-family="serif" fill="#222">${c}</text>`;
      out+=S.text(ox+26,82,['A','B','C','D'][i],12);
    });
    return S.wrap(out,335,88);
  })(),
  opts:["A) d","B) p","C) b (तसेच)","D) q"],
  ans:"A",
  exp:"'b' चे उभ्या आरशातील प्रतिबिंब 'd' होते — डावी-उजवी अदलाबदल."
},

// ── PATTERN COMPLETION (8 questions) ─────────────────────────────
{
  q:"3×3 नमुन्यातील ? जागी काय येईल?",
  svg: (() => {
    // Pattern: rows and cols alternate filled/empty
    // Row1: ■□■  Row2: □■□  Row3: ■□?
    const cells=[
      {f:'#222'},{f:'none'},{f:'#222'},
      {f:'none'},{f:'#222'},{f:'none'},
      {f:'#222'},{f:'none'},{f:'?'},
    ];
    let out='';
    cells.forEach(({f},i)=>{
      const c=i%3, r=Math.floor(i/3);
      const x=8+c*76, y=5+r*72;
      out+=S.box(x,y,68,64,'#fafafa','#999',1);
      if(f==='?'){
        out+=S.box(x,y,68,64,'#fffbe6','#e0a000',2);
        out+=S.text(x+34,y+38,'?',26);
      } else {
        out+=S.box(x+10,y+10,48,44,f,f==='none'?'#222':f,2);
      }
    });
    return S.wrap(out,236,222);
  })(),
  opts:["A) भरलेला ■","B) रिकामा □","C) अर्धा भरलेला","D) वर्तुळ"],
  ans:"A",
  exp:"नमुना: ■□■ / □■□ / ■□? — तिसऱ्या ओळीत ■□■ असायला हवे. ? = ■ (भरलेला)."
},
{
  q:"नमुना पूर्ण करा: (आकार बदलतो)",
  svg: (() => {
    const cells=[
      (x,y)=>{ let o=''; o+=S.circle(x+34,y+32,14,'none','#222',2); return o; },
      (x,y)=>{ let o=''; o+=S.box(x+18,y+16,32,32,'none','#222',2); return o; },
      (x,y)=>{ let o=''; o+=`<polygon points="${x+34},${y+10} ${x+12},${y+54} ${x+56},${y+54}" fill="none" stroke="#222" stroke-width="2"/>`; return o; },
      (x,y)=>{ let o=''; o+=S.circle(x+34,y+32,14,'none','#222',2); return o; },
      (x,y)=>{ let o=''; o+=S.box(x+18,y+16,32,32,'none','#222',2); return o; },
      (x,y)=>{ let o=''; o+=`<polygon points="${x+34},${y+10} ${x+12},${y+54} ${x+56},${y+54}" fill="none" stroke="#222" stroke-width="2"/>`; return o; },
      (x,y)=>{ let o=''; o+=S.circle(x+34,y+32,14,'none','#222',2); return o; },
      (x,y)=>{ let o=''; o+=S.box(x+18,y+16,32,32,'none','#222',2); return o; },
      null, // ?
    ];
    let out='';
    cells.forEach((fn,i)=>{
      const c=i%3, r=Math.floor(i/3);
      const x=8+c*76, y=5+r*72;
      out+=S.box(x,y,68,64,'#fafafa','#999',1);
      if(fn===null){
        out+=S.box(x,y,68,64,'#fffbe6','#e0a000',2);
        out+=S.text(x+34,y+38,'?',26);
      } else {
        out+=fn(x,y);
      }
    });
    return S.wrap(out,236,222);
  })(),
  opts:["A) वर्तुळ ○","B) चौकोन □","C) त्रिकोण △","D) ★"],
  ans:"C",
  exp:"नमुना: वर्तुळ→चौकोन→त्रिकोण हा क्रम वारंवार येतो. चौकोनानंतर त्रिकोण △ येतो."
},

// ── PUNCHED HOLE (6 questions) ───────────────────────────────────
{
  q:"कागद एकदा दुमडला (उजवी बाजू डाव्यावर). मध्यभागी छिद्र पाडले. उघडल्यावर?",
  svg: (() => {
    let out='';
    // Step 1: paper folded
    out+=`<text x="5" y="14" font-size="11" fill="#555" font-family="Arial">दुमडलेला कागद:</text>`;
    out+=S.box(8,18,80,55,'#e8f4ff','#185FA5',2);
    out+=S.text(48,30,'→ दुमडणे',10);
    // hole in center of folded paper
    out+=S.circle(48,50,6,'none','#e00',2);
    out+=`<text x="95" y="48" font-size="20" fill="#185FA5" font-family="Arial">→</text>`;
    out+=`<text x="115" y="14" font-size="11" fill="#555" font-family="Arial">उघडल्यावर:</text>`;
    // Options
    const optSVGs=[
      // A: 2 holes left-right
      (ox)=>{ let o=''; o+=S.box(ox,18,75,55,'#f8f8f8','#888',1); o+=S.circle(ox+18,46,5,'none','#e00',2); o+=S.circle(ox+57,46,5,'none','#e00',2); o+=S.text(ox+37,82,'A',12); return o; },
      // B: 1 hole centre
      (ox)=>{ let o=''; o+=S.box(ox,18,75,55,'#f8f8f8','#888',1); o+=S.circle(ox+37,46,5,'none','#e00',2); o+=S.text(ox+37,82,'B',12); return o; },
      // C: 4 holes corners
      (ox)=>{ let o=''; o+=S.box(ox,18,75,55,'#f8f8f8','#888',1); o+=S.circle(ox+15,28,5,'none','#e00',2); o+=S.circle(ox+60,28,5,'none','#e00',2); o+=S.circle(ox+15,62,5,'none','#e00',2); o+=S.circle(ox+60,62,5,'none','#e00',2); o+=S.text(ox+37,82,'C',12); return o; },
      // D: 2 holes up-down
      (ox)=>{ let o=''; o+=S.box(ox,18,75,55,'#f8f8f8','#888',1); o+=S.circle(ox+37,22,5,'none','#e00',2); o+=S.circle(ox+37,68,5,'none','#e00',2); o+=S.text(ox+37,82,'D',12); return o; },
    ];
    [120,200,280,360].forEach((ox,i)=>{ out+=optSVGs[i](ox); });
    return S.wrap(out,445,88);
  })(),
  opts:["A) 2 छिद्रे — डावे व उजवे","B) 1 छिद्र — मध्यभागी","C) 4 छिद्रे — कोपऱ्यांत","D) 2 छिद्रे — वर व खाली"],
  ans:"A",
  exp:"एकदा दुमडला (डावा-उजवा) → 2 थर → 1 छिद्र = 2 छिद्रे उघडल्यावर — डाव्या व उजव्या बाजूला सममितपणे."
},
{
  q:"कागद दोनदा दुमडला. 1 छिद्र पाडले. उघडल्यावर किती छिद्रे?",
  svg: (() => {
    let out='';
    out+=`<text x="5" y="14" font-size="11" fill="#555" font-family="Arial">2 वेळा दुमडा → 1 छिद्र → उघडा = ?</text>`;
    // Folding diagram
    out+=S.box(10,20,55,50,'#e8f4ff','#185FA5',2); out+=S.text(37,48,'1ली घडी',9);
    out+=S.text(70,48,'→',16);
    out+=S.box(82,20,40,50,'#c8e8ff','#185FA5',2); out+=S.text(102,48,'2री घडी',9);
    out+=S.text(128,48,'→',16);
    out+=S.box(144,20,30,50,'#a8d8ff','#185FA5',2); out+=S.circle(159,45,5,'none','#e00',2);
    out+=S.text(180,48,'→',16);
    out+=`<text x="196" y="14" font-size="11" fill="#555" font-family="Arial">उत्तर:</text>`;
    const counts=[4,2,8,1];
    const labels=['A','B','C','D'];
    counts.forEach((n,i)=>{
      const ox=196+i*36;
      out+=S.box(ox,22,30,44,'#f8f8f8','#888',1);
      out+=S.text(ox+15,48,n.toString(),18);
      out+=S.text(ox+15,76,labels[i],12);
    });
    return S.wrap(out,342,82);
  })(),
  opts:["A) 4 छिद्रे","B) 2 छिद्रे","C) 8 छिद्रे","D) 1 छिद्र"],
  ans:"A",
  exp:"2 घड्या = 4 थर. 1 छिद्र पाडले = उघडल्यावर 4 छिद्रे."
},

// ── EMBEDDED FIGURE (6 questions) ───────────────────────────────
{
  q:"खालील मोठ्या आकृतीत कोणती छुपी आकृती आहे?",
  svg: (() => {
    let out='';
    // Main figure: rectangle with diagonal = has triangle inside
    out+=`<text x="5" y="14" font-size="11" fill="#555" font-family="Arial">मुख्य आकृती:</text>`;
    out+=S.box(10,18,100,55,'none','#222',2);
    out+=S.line(10,18,110,73,'#222',1.5);
    out+=S.line(82,5,82,82,'#bbb',1.5);
    out+=`<text x="88" y="14" font-size="11" fill="#555" font-family="Arial">छुपी आकृती:</text>`;
    // Options
    const shapes=[
      (ox)=>{ return `<polygon points="${ox+10},${62} ${ox+10},${22} ${ox+55},${62}" fill="none" stroke="#e00" stroke-width="2"/>`; },
      (ox)=>{ return S.circle(ox+30,42,20,'none','#e00',2); },
      (ox)=>{ return S.box(ox+10,22,44,40,'none','#e00',2); },
      (ox)=>{ return `<polygon points="${ox+30},${22} ${ox+10},${62} ${ox+50},${62}" fill="none" stroke="#e00" stroke-width="2"/>`; },
    ];
    shapes.forEach((fn,i)=>{
      const ox=90+i*62;
      out+=S.box(ox,18,56,56,'#f8f8f8','#888',1);
      out+=fn(ox);
      out+=S.text(ox+28,82,['A','B','C','D'][i],12);
    });
    return S.wrap(out,342,88);
  })(),
  opts:["A) काटकोन त्रिकोण (कर्ण)","B) वर्तुळ","C) चौकोन","D) त्रिकोण (वर शिखर)"],
  ans:"A",
  exp:"आयतात कर्ण रेषा काढल्यास काटकोन त्रिकोण तयार होतो — तो आयतात लपलेला आहे."
},
{
  q:"3×3 चौकोनांच्या जाळ्यात एकूण किती चौकोन आहेत?",
  svg: (() => {
    let out='';
    // Draw 3x3 grid
    for(let r=0;r<3;r++) for(let c=0;c<3;c++) out+=S.box(10+c*44,8+r*44,44,44,'none','#222',2);
    // Label different sized squares
    out+=S.box(10,8,44,44,'none','#e00',1); // 1x1
    out+=S.box(98,8,88,88,'none','#185FA5',1); // 2x2 example
    out+=S.text(155,56,'1×1=9',11);
    out+=S.text(155,72,'2×2=4',11);
    out+=S.text(155,88,'3×3=1',11);
    out+=S.text(155,104,'एकूण=?',11);
    return S.wrap(out,230,110);
  })(),
  opts:["A) 9","B) 12","C) 14","D) 16"],
  ans:"C",
  exp:"1×1 चौकोन=9, 2×2=4, 3×3=1. एकूण=9+4+1=14 चौकोन."
},

// ── SPACE VISUALISATION (4 questions) ───────────────────────────
{
  q:"घनाला (Cube) किती फलक (faces), कडा (edges) आणि शिरोबिंदू (vertices) असतात?",
  svg: (() => {
    let out='';
    // Draw a cube in perspective
    out+=S.box(30,15,80,80,'none','#222',2.5); // front face
    out+=S.box(65,5,80,80,'none','#aaa',1.5); // back face (offset)
    // Connect corners
    out+=S.line(30,15,65,5,'#aaa',1.5);
    out+=S.line(110,15,145,5,'#aaa',1.5);
    out+=S.line(30,95,65,85,'#aaa',1.5);
    out+=S.line(110,95,145,85,'#aaa',1.5);
    out+=S.text(200,35,'फलक = 6',12);
    out+=S.text(200,55,'कडा = 12',12);
    out+=S.text(200,75,'शिरोबिंदू = 8',12);
    return S.wrap(out,300,100);
  })(),
  opts:["A) 6 फलक, 12 कडा, 8 शिरोबिंदू","B) 4 फलक, 8 कडा, 6 शिरोबिंदू","C) 8 फलक, 12 कडा, 6 शिरोबिंदू","D) 6 फलक, 8 कडा, 12 शिरोबिंदू"],
  ans:"A",
  exp:"घनाला 6 फलक, 12 कडा आणि 8 शिरोबिंदू असतात."
},
{
  q:"चौरस कागद एकदा कर्णावर दुमडला. कोणती आकृती तयार होते?",
  svg: (() => {
    let out='';
    out+=S.box(10,15,80,80,'#e8f4ff','#185FA5',2);
    out+=S.line(10,15,90,95,'#e00',2);
    out+=S.text(50,108,'चौरस',11);
    out+=S.text(105,55,'→',22);
    // Result: right triangle
    out+=`<polygon points="130,95 130,15 210,95" fill="#e8f4ff" stroke="#185FA5" stroke-width="2"/>`;
    out+=S.text(158,110,'?',11);
    out+=S.line(80,5,80,82,'#bbb',1); // separator before options
    // Options
    const shapes2=[
      ()=>`<polygon points="250,90 250,20 310,90" fill="none" stroke="#222" stroke-width="2"/>`,
      ()=>S.box(255,20,55,70,'none','#222',2),
      ()=>`<polygon points="280,20 255,90 305,90" fill="none" stroke="#222" stroke-width="2"/>`,
      ()=>S.circle(280,55,32,'none','#222',2),
    ];
    shapes2.forEach((fn,i)=>{
      out+=S.text(230+i*55,110,['A','B','C','D'][i],12);
    });
    out+=shapes2.map(fn=>fn()).join('');
    return S.wrap(out,440,115);
  })(),
  opts:["A) काटकोन त्रिकोण","B) आयत","C) समद्विबाहू त्रिकोण","D) वर्तुळ"],
  ans:"A",
  exp:"चौरस कर्णावर दुमडल्यास काटकोन त्रिकोण मिळतो."
},

// ── NUMBER SERIES (4 questions) ──────────────────────────────────
{
  q:"संख्या मालिका पूर्ण करा:",
  svg: (() => {
    const nums=[2,4,8,16,'?'];
    let out='';
    nums.forEach((n,i)=>{
      const ox=10+i*64;
      out+=S.box(ox,15,56,56,n==='?'?'#fffbe6':'#f0f0f0',n==='?'?'#e0a000':'#888',n==='?'?2:1);
      out+=S.text(ox+28,50,n.toString(),n==='?'?22:18);
    });
    out+=S.text(286,44,'×2 →',12);
    return S.wrap(out,340,78);
  })(),
  opts:["A) 24","B) 32","C) 30","D) 28"],
  ans:"B",
  exp:"×2 पॅटर्न: 2,4,8,16,32. प्रत्येक संख्या दुप्पट होते."
},
{
  q:"अक्षर मालिका पूर्ण करा:",
  svg: (() => {
    const letters=['A','C','E','G','?'];
    let out='';
    letters.forEach((l,i)=>{
      const ox=10+i*64;
      out+=S.box(ox,15,56,56,l==='?'?'#fffbe6':'#f0f0f0',l==='?'?'#e0a000':'#888',l==='?'?2:1);
      out+=S.text(ox+28,52,l,22);
      if(i<4) out+=S.text(ox+62,44,'+2',10);
    });
    return S.wrap(out,340,78);
  })(),
  opts:["A) H","B) I","C) J","D) K"],
  ans:"B",
  exp:"A(1)→C(3)→E(5)→G(7)→I(9). प्रत्येक वेळी 2 अक्षरे पुढे जातो. I येतो."
},
];

// ══════════════════════════════════════════════════════════════
// ARITHMETIC (Marathi medium — same as before, abbreviated)
// ══════════════════════════════════════════════════════════════
const ARITH = [
  {q:"'3,05,842' मधील 5 चे स्थानिक मान?",opts:["A) 5","B) 500","C) 5000","D) 50"],ans:"C",exp:"5 हजाराच्या स्थानावर: 5×1000=5000."},
  {q:"4567 जवळच्या शेकड्यात?",opts:["A) 4500","B) 4560","C) 4600","D) 4570"],ans:"C",exp:"दशकाचा अंक 6≥5, वर जातो: 4600."},
  {q:"पहिल्या 10 नैसर्गिक संख्यांची बेरीज?",opts:["A) 45","B) 50","C) 55","D) 60"],ans:"C",exp:"n(n+1)/2=55."},
  {q:"51 अविभाज्य आहे का?",opts:["A) होय","B) नाही, 51=3×17","C) होय, कारण विषम","D) माहीत नाही"],ans:"B",exp:"51=3×17 — विभाज्य आहे."},
  {q:"10 ते 20 दरम्यान अविभाज्य संख्या किती?",opts:["A) 2","B) 3","C) 4","D) 5"],ans:"C",exp:"11,13,17,19 — 4 अविभाज्य संख्या."},
  {q:"12 आणि 18 चा म.सा.वि.?",opts:["A) 3","B) 6","C) 9","D) 12"],ans:"B",exp:"म.सा.वि.(12,18)=6."},
  {q:"4 आणि 6 चा ल.सा.वि.?",opts:["A) 8","B) 10","C) 12","D) 24"],ans:"C",exp:"ल.सा.वि.(4,6)=12."},
  {q:"5 आणि 7 चा ल.सा.वि.?",opts:["A) 12","B) 30","C) 35","D) 70"],ans:"C",exp:"परस्पर अविभाज्य: ल.सा.वि.=5×7=35."},
  {q:"3/4 + 1/4 = ?",opts:["A) 3/8","B) 4/8","C) 1","D) 1/2"],ans:"C",exp:"3/4+1/4=1."},
  {q:"1/2 + 1/3 = ?",opts:["A) 2/5","B) 5/6","C) 1/6","D) 2/6"],ans:"B",exp:"ल.सा.वि.=6: 3/6+2/6=5/6."},
  {q:"25 च्या 3/5?",opts:["A) 12","B) 15","C) 18","D) 20"],ans:"B",exp:"3/5×25=15."},
  {q:"0.75 = सोपा अपूर्णांक?",opts:["A) 3/5","B) 7/10","C) 3/4","D) 7/8"],ans:"C",exp:"75/100=3/4."},
  {q:"0.5×0.5=?",opts:["A) 0.10","B) 0.25","C) 0.50","D) 1.00"],ans:"B",exp:"0.25."},
  {q:"200 च्या 25%?",opts:["A) 25","B) 40","C) 50","D) 75"],ans:"C",exp:"50."},
  {q:"300 च्या 15%?",opts:["A) 30","B) 40","C) 45","D) 50"],ans:"C",exp:"45."},
  {q:"80 पैकी 20 म्हणजे किती टक्के?",opts:["A) 20%","B) 25%","C) 30%","D) 40%"],ans:"B",exp:"(20/80)×100=25%."},
  {q:"संख्येत 20% वाढ केल्यास 120 मिळते. मूळ संख्या?",opts:["A) 80","B) 90","C) 100","D) 110"],ans:"C",exp:"x×1.2=120→x=100."},
  {q:"CP=₹80, SP=₹100. नफा?",opts:["A) ₹10","B) ₹15","C) ₹20","D) ₹25"],ans:"C",exp:"नफा=20."},
  {q:"CP=₹200, SP=₹160. तोटा?",opts:["A) ₹30","B) ₹40","C) ₹50","D) ₹60"],ans:"B",exp:"तोटा=40."},
  {q:"CP=₹500, नफा=20%. SP?",opts:["A) ₹550","B) ₹580","C) ₹600","D) ₹620"],ans:"C",exp:"SP=600."},
  {q:"₹200 वर ₹40 नफा. नफा टक्केवारी?",opts:["A) 15%","B) 20%","C) 25%","D) 30%"],ans:"B",exp:"20%."},
  {q:"₹1000 वर 5% × 2 वर्षे साधे व्याज?",opts:["A) ₹50","B) ₹100","C) ₹150","D) ₹200"],ans:"B",exp:"₹100."},
  {q:"₹500 वर 10% × 3 वर्षे व्याज?",opts:["A) ₹100","B) ₹125","C) ₹150","D) ₹175"],ans:"C",exp:"₹150."},
  {q:"P=₹2000, R=8%, T=1. व्याज?",opts:["A) ₹140","B) ₹160","C) ₹180","D) ₹200"],ans:"B",exp:"₹160."},
  {q:"8cm×5cm आयताचे क्षेत्रफळ?",opts:["A) 26","B) 30","C) 35","D) 40"],ans:"D",exp:"40 cm²."},
  {q:"7cm बाजू चौरसाचा परिघ?",opts:["A) 14","B) 21","C) 28","D) 49"],ans:"C",exp:"4×7=28 cm."},
  {q:"4cm बाजू घनाचे आयतन?",opts:["A) 16","B) 48","C) 64","D) 96"],ans:"C",exp:"4³=64 cm³."},
  {q:"त्रिकोण क्षेत्रफळ: पाया=10, उंची=6?",opts:["A) 20","B) 25","C) 30","D) 60"],ans:"C",exp:"½×10×6=30 cm²."},
  {q:"r=7cm वर्तुळाचा परिघ (π=22/7)?",opts:["A) 22","B) 44","C) 154","D) 66"],ans:"B",exp:"2×22/7×7=44 cm."},
  {q:"60km/h × 3.5h अंतर?",opts:["A) 180","B) 200","C) 210","D) 240"],ans:"C",exp:"60×3.5=210 km."},
  {q:"अंतर=150km, वेग=50km/h. वेळ?",opts:["A) 2h","B) 2.5h","C) 3h","D) 3.5h"],ans:"C",exp:"150/50=3h."},
  {q:"सायकल 30min मध्ये 10km. ताशी वेग?",opts:["A) 10","B) 15","C) 20","D) 25"],ans:"C",exp:"10/0.5=20 km/h."},
  {q:"2 तासांत किती सेकंद?",opts:["A) 120","B) 3600","C) 7200","D) 1440"],ans:"C",exp:"7200."},
  {q:"250 cm = ? मीटर",opts:["A) 0.25","B) 2.5","C) 25","D) 2500"],ans:"B",exp:"2.5 m."},
  {q:"15:25 सुलभ रूपात?",opts:["A) 1:2","B) 3:4","C) 3:5","D) 5:3"],ans:"C",exp:"3:5."},
  {q:"₹120 → 2:3 मध्ये वाटा.",opts:["A) ₹40,₹80","B) ₹48,₹72","C) ₹50,₹70","D) ₹60,₹60"],ans:"B",exp:"₹48 व ₹72."},
  {q:"5 पेन ₹75. 8 पेनची किंमत?",opts:["A) ₹100","B) ₹110","C) ₹120","D) ₹125"],ans:"C",exp:"₹120."},
  {q:"6 कामगार 12 दिवस. 9 कामगार किती दिवस?",opts:["A) 6","B) 7","C) 8","D) 9"],ans:"C",exp:"8 दिवस."},
  {q:"10,20,30,40,50 सरासरी?",opts:["A) 25","B) 30","C) 35","D) 40"],ans:"B",exp:"30."},
  {q:"दांडा आलेख: सोम=30,मंगळ=45,बुध=25. सर्वाधिक?",opts:["A) सोमवार","B) मंगळवार","C) बुधवार","D) सर्व समान"],ans:"B",exp:"45>30>25."},
  {q:"5 विद्यार्थ्यांचे गुण: 10,20,15,25,30. सरासरी?",opts:["A) 18","B) 20","C) 22","D) 25"],ans:"B",exp:"100/5=20."},
];

// ══════════════════════════════════════════════════════════════
// LANGUAGE — Marathi passages (official pattern: 4 passages × 5 Qs)
// ══════════════════════════════════════════════════════════════
const PASSAGES = [
  {id:"p1",passage:`झाडे आपले खरे मित्र आहेत. ते आपल्याला ऑक्सिजन देतात, त्यांच्या सावलीत आपण विश्रांती घेतो. झाडांपासून फळे, लाकूड आणि औषधे मिळतात. जंगले पावसाला आकर्षित करतात आणि जमिनीची धूप थांबवतात. म्हणूनच झाडे तोडणे म्हणजे निसर्गाशी द्रोह करणे होय. आपण प्रत्येकाने एक तरी झाड लावावे आणि त्याची काळजी घ्यावी.`,questions:[
    {q:"झाडे आपल्याला कोणता वायू देतात?",opts:["A) कार्बन डायऑक्साइड","B) नायट्रोजन","C) ऑक्सिजन","D) हायड्रोजन"],ans:"C",exp:"'ते आपल्याला ऑक्सिजन देतात.'"},
    {q:"जंगले कशाला आकर्षित करतात?",opts:["A) सूर्यप्रकाशाला","B) पावसाला","C) वाऱ्याला","D) थंडीला"],ans:"B",exp:"'जंगले पावसाला आकर्षित करतात.'"},
    {q:"झाडांपासून काय मिळत नाही?",opts:["A) फळे","B) लाकूड","C) पाणी","D) औषधे"],ans:"C",exp:"फळे, लाकूड, औषधे — पाण्याचा उल्लेख नाही."},
    {q:"'निसर्गाशी द्रोह' म्हणजे?",opts:["A) निसर्गावर प्रेम","B) निसर्गाशी विश्वासघात","C) झाडे लावणे","D) जंगलात फिरणे"],ans:"B",exp:"द्रोह = विश्वासघात."},
    {q:"उताऱ्याचा मुख्य संदेश?",opts:["A) झाडे तोडावीत","B) जंगलात राहावे","C) झाडे लावावीत व काळजी घ्यावी","D) फळे खावीत"],ans:"C",exp:"'आपण प्रत्येकाने एक तरी झाड लावावे.'"}
  ]},
  {id:"p2",passage:`स्वराने नवोदय विद्यालयात जाण्याचे स्वप्न पाहिले. ती रोज सकाळी 5 वाजता उठायची आणि 2 तास अभ्यास करायची. गणित आणि मानसिक क्षमता चाचणी हे तिचे आवडते विषय होते. तिने मागील वर्षांच्या प्रश्नपत्रिका सोडवल्या. परीक्षेच्या दिवशी ती शांत आणि आत्मविश्वासाने परीक्षा हॉलमध्ये गेली. तिला चांगले गुण मिळाले आणि तिचे स्वप्न पूर्ण झाले.`,questions:[
    {q:"स्वरा सकाळी किती वाजता उठायची?",opts:["A) 4 वाजता","B) 5 वाजता","C) 6 वाजता","D) 7 वाजता"],ans:"B",exp:"'रोज सकाळी 5 वाजता उठायची.'"},
    {q:"स्वरा किती वेळ अभ्यास करायची?",opts:["A) 1 तास","B) 1.5 तास","C) 2 तास","D) 3 तास"],ans:"C",exp:"'2 तास अभ्यास करायची.'"},
    {q:"स्वराचे आवडते विषय?",opts:["A) भाषा आणि विज्ञान","B) गणित आणि मानसिक क्षमता","C) इतिहास आणि भूगोल","D) चित्रकला"],ans:"B",exp:"'गणित आणि मानसिक क्षमता चाचणी हे तिचे आवडते विषय.'"},
    {q:"परीक्षेच्या दिवशी स्वरा कशी होती?",opts:["A) घाबरलेली","B) आजारी","C) शांत आणि आत्मविश्वासाने","D) उदास"],ans:"C",exp:"'ती शांत आणि आत्मविश्वासाने परीक्षा हॉलमध्ये गेली.'"},
    {q:"स्वराने तयारीसाठी काय सोडवले?",opts:["A) नवीन पुस्तके","B) मागील वर्षांच्या प्रश्नपत्रिका","C) वेळापत्रक","D) नोट्स"],ans:"B",exp:"'तिने मागील वर्षांच्या प्रश्नपत्रिका सोडवल्या.'"}
  ]},
  {id:"p3",passage:`पाणी हे जीवन आहे. पृथ्वीवरील सर्व सजीवांना पाण्याची गरज असते. शेतकरी पिकांसाठी पाण्यावर अवलंबून असतो. आपल्या देशात अनेक ठिकाणी पाण्याची टंचाई आहे. नळ उघडा सोडणे, पाणी वाया घालवणे हे आपण टाळले पाहिजे. पाऊस जमिनीत मुरण्यासाठी झाडे लावणे आवश्यक आहे. प्रत्येकाने पाण्याचा काटकसरीने वापर केला तर भविष्यात पाण्याची समस्या कमी होईल.`,questions:[
    {q:"शेतकरी कशावर अवलंबून असतो?",opts:["A) खते","B) पाणी","C) बी-बियाणे","D) यंत्रे"],ans:"B",exp:"'शेतकरी पिकांसाठी पाण्यावर अवलंबून.'"},
    {q:"देशात काय समस्या आहे?",opts:["A) अन्नाची टंचाई","B) पाण्याची टंचाई","C) वीजेची टंचाई","D) जागेची टंचाई"],ans:"B",exp:"'अनेक ठिकाणी पाण्याची टंचाई.'"},
    {q:"पाऊस जमिनीत मुरण्यासाठी काय करावे?",opts:["A) धरणे बांधावीत","B) विहिरी खणाव्यात","C) झाडे लावावीत","D) कालवे काढावेत"],ans:"C",exp:"'पाऊस जमिनीत मुरण्यासाठी झाडे लावणे.'"},
    {q:"'काटकसरीने' म्हणजे?",opts:["A) भरपूर","B) जपून/बचत करून","C) मोफत","D) वेगाने"],ans:"B",exp:"काटकसरीने = जपून वापरून."},
    {q:"उताऱ्याचा मुख्य विषय?",opts:["A) शेती","B) पाऊस","C) पाण्याचे महत्त्व व बचत","D) नद्या"],ans:"C",exp:"संपूर्ण उतारा पाण्याबद्दल आहे."}
  ]},
  {id:"p4",passage:`नवोदय विद्यालय म्हणजे भारत सरकारने ग्रामीण भागातील हुशार मुलांसाठी स्थापन केलेल्या निवासी शाळा आहेत. येथे प्रवेशासाठी JNVST परीक्षा द्यावी लागते. या परीक्षेत मानसिक क्षमता चाचणी (40 प्रश्न), अंकगणित (20 प्रश्न) आणि भाषा चाचणी (20 प्रश्न) असतात. एकूण 80 प्रश्न, 100 गुण आणि 2 तासांचा वेळ असतो. चुकीच्या उत्तरासाठी गुण कापले जात नाहीत. या शाळेत जेवण, राहणे, पुस्तके सर्व मोफत मिळते.`,questions:[
    {q:"नवोदय विद्यालय कोणासाठी?",opts:["A) शहरी श्रीमंत मुलांसाठी","B) ग्रामीण भागातील हुशार मुलांसाठी","C) सर्वांसाठी","D) फक्त मुलींसाठी"],ans:"B",exp:"'ग्रामीण भागातील हुशार मुलांसाठी.'"},
    {q:"JNVST मध्ये एकूण किती प्रश्न?",opts:["A) 60","B) 70","C) 80","D) 100"],ans:"C",exp:"'एकूण 80 प्रश्न.'"},
    {q:"मानसिक क्षमता चाचणीत किती प्रश्न?",opts:["A) 20","B) 30","C) 40","D) 50"],ans:"C",exp:"'मानसिक क्षमता चाचणी (40 प्रश्न).'"},
    {q:"परीक्षेसाठी किती वेळ?",opts:["A) 1 तास","B) 1.5 तास","C) 2 तास","D) 3 तास"],ans:"C",exp:"'2 तासांचा वेळ.'"},
    {q:"चुकीच्या उत्तराबद्दल?",opts:["A) 1 गुण कापतो","B) 0.5 गुण कापतो","C) गुण कापले जात नाहीत","D) प्रश्न रद्द"],ans:"C",exp:"'चुकीच्या उत्तरासाठी गुण कापले जात नाहीत.'"}
  ]},
  {id:"p5",passage:`महाराष्ट्र हे भारताच्या पश्चिमेस असलेले एक सुंदर राज्य आहे. मुंबई ही महाराष्ट्राची राजधानी असून ती भारताची आर्थिक राजधानी देखील आहे. सह्याद्री पर्वतरांग महाराष्ट्राच्या पश्चिमेस आहे. कृष्णा, गोदावरी, भीमा आणि तापी या महाराष्ट्रातील प्रमुख नद्या आहेत. छत्रपती शिवाजी महाराज हे महाराष्ट्राचे महान राजे होते. मराठी ही महाराष्ट्राची अधिकृत राज्यभाषा आहे.`,questions:[
    {q:"महाराष्ट्र भारताच्या कोणत्या दिशेस?",opts:["A) पूर्व","B) उत्तर","C) पश्चिम","D) दक्षिण"],ans:"C",exp:"'भारताच्या पश्चिमेस.'"},
    {q:"मुंबई कशाची राजधानी?",opts:["A) फक्त महाराष्ट्राची","B) महाराष्ट्राची + भारताची आर्थिक राजधानी","C) फक्त भारताची","D) कोणत्याच नाही"],ans:"B",exp:"'महाराष्ट्राची राजधानी... भारताची आर्थिक राजधानी.'"},
    {q:"सह्याद्री कुठे आहे?",opts:["A) उत्तरेस","B) पूर्वेस","C) दक्षिणेस","D) पश्चिमेस"],ans:"D",exp:"'पश्चिमेस.'"},
    {q:"महाराष्ट्रातील नदी नाही?",opts:["A) कृष्णा","B) गोदावरी","C) गंगा","D) भीमा"],ans:"C",exp:"गंगा महाराष्ट्रातील नाही."},
    {q:"महाराष्ट्राची राज्यभाषा?",opts:["A) हिंदी","B) इंग्रजी","C) मराठी","D) गुजराती"],ans:"C",exp:"'मराठी.'"}
  ]},
  {id:"p6",passage:`भारतातील शेतकरी हा देशाचा अन्नदाता आहे. तो कडक उन्हात, थंडीत आणि पावसात अखंड काम करतो. गहू, तांदूळ, कडधान्ये, भाजीपाला आणि फळे पिकवून तो सर्वांची भूक भागवतो. परंतु बऱ्याचदा निसर्गाच्या लहरीपणामुळे त्याला नुकसान सहन करावे लागते. सरकार शेतकऱ्यांसाठी विविध योजना राबवते. आपण शेतकऱ्याचा आदर केला पाहिजे.`,questions:[
    {q:"शेतकऱ्याला 'अन्नदाता' का म्हणतात?",opts:["A) तो पैसे देतो","B) तो अन्न पिकवतो","C) तो शाळा चालवतो","D) तो पाणी देतो"],ans:"B",exp:"तो धान्य, भाजीपाला पिकवतो."},
    {q:"शेतकरी कोणत्या परिस्थितीत काम करतो?",opts:["A) फक्त पावसाळ्यात","B) फक्त उन्हाळ्यात","C) उन्हात, थंडीत, पावसात","D) फक्त सकाळी"],ans:"C",exp:"'कडक उन्हात, थंडीत आणि पावसात.'"},
    {q:"शेतकऱ्याला नुकसान कशामुळे?",opts:["A) चोरी","B) निसर्गाच्या लहरीपणामुळे","C) बाजार","D) सरकार"],ans:"B",exp:"'निसर्गाच्या लहरीपणामुळे.'"},
    {q:"'लहरीपणा' म्हणजे?",opts:["A) स्थिर राहणे","B) सतत बदलणे/अनिश्चितता","C) वेगाने जाणे","D) शांत असणे"],ans:"B",exp:"लहरीपणा = अनिश्चितता."},
    {q:"उताऱ्याचा संदेश?",opts:["A) शेती सोडावी","B) शहरात राहावे","C) शेतकऱ्याचा आदर करावा","D) सरकारी नोकरी"],ans:"C",exp:"'आपण शेतकऱ्याचा आदर केला पाहिजे.'"}
  ]},
  {id:"p7",passage:`व्यायाम हे आरोग्याचे रहस्य आहे. रोज सकाळी व्यायाम केल्याने शरीर तंदुरुस्त राहते. धावणे, पोहणे, सायकल चालवणे, योगासने — हे सर्व व्यायामाचे प्रकार आहेत. व्यायाम केल्याने रोगप्रतिकारशक्ती वाढते आणि मन प्रसन्न राहते. मैदानी खेळ मुलांच्या सर्वांगीण विकासासाठी आवश्यक आहेत. म्हणून आपण दररोज किमान 30 मिनिटे व्यायाम केला पाहिजे.`,questions:[
    {q:"व्यायाम कशाचे रहस्य?",opts:["A) संपत्तीचे","B) आरोग्याचे","C) यशाचे","D) शिक्षणाचे"],ans:"B",exp:"'व्यायाम हे आरोग्याचे रहस्य.'"},
    {q:"व्यायामाचा प्रकार नाही?",opts:["A) धावणे","B) पोहणे","C) झोपणे","D) योगासने"],ans:"C",exp:"झोपणे व्यायाम नाही."},
    {q:"व्यायामामुळे काय वाढते?",opts:["A) वजन","B) उंची","C) रोगप्रतिकारशक्ती","D) झोप"],ans:"C",exp:"'रोगप्रतिकारशक्ती वाढते.'"},
    {q:"मैदानी खेळ कशासाठी?",opts:["A) परीक्षेसाठी","B) पैसे कमवण्यासाठी","C) सर्वांगीण विकासासाठी","D) घर बांधण्यासाठी"],ans:"C",exp:"'सर्वांगीण विकासासाठी.'"},
    {q:"दररोज किमान किती व्यायाम?",opts:["A) 10 min","B) 20 min","C) 30 min","D) 1 hour"],ans:"C",exp:"'किमान 30 मिनिटे.'"}
  ]},
  {id:"p8",passage:`डिजिटल युगात संगणक आणि मोबाईलचा वापर खूप वाढला आहे. विद्यार्थी शिक्षणासाठी इंटरनेटचा उपयोग करतात. परंतु मोबाईलचा अतिवापर आरोग्यासाठी हानिकारक आहे. डोळ्यांना त्रास होतो, झोप कमी होते आणि अभ्यासाकडे दुर्लक्ष होते. पालकांनी मुलांच्या मोबाईल वापरावर नियंत्रण ठेवले पाहिजे. तंत्रज्ञानाचा योग्य वापर केल्यास ते वरदान ठरते, अयोग्य वापर केल्यास ते शाप ठरते.`,questions:[
    {q:"विद्यार्थी इंटरनेट कशासाठी वापरतात?",opts:["A) खेळासाठी","B) शिक्षणासाठी","C) व्यापारासाठी","D) प्रवासासाठी"],ans:"B",exp:"'शिक्षणासाठी.'"},
    {q:"मोबाईल अतिवापराने काय होत नाही?",opts:["A) डोळ्यांना त्रास","B) झोप कमी","C) आरोग्य सुधारते","D) अभ्यासाकडे दुर्लक्ष"],ans:"C",exp:"आरोग्य सुधारण्याचा उल्लेख नाही."},
    {q:"पालकांनी काय करावे?",opts:["A) मुलांना मोबाईल द्यावा","B) वापरावर नियंत्रण","C) इंटरनेट बंद करावे","D) संगणक शिकवावे"],ans:"B",exp:"'मोबाईल वापरावर नियंत्रण.'"},
    {q:"तंत्रज्ञान 'वरदान' कधी?",opts:["A) अयोग्य वापर","B) योग्य वापर","C) जास्त वापर","D) वापर न करता"],ans:"B",exp:"'योग्य वापर केल्यास वरदान.'"},
    {q:"'शाप' आणि 'वरदान' संदर्भ?",opts:["A) देव आणि दानव","B) चांगला आणि वाईट परिणाम","C) पैसे आणि संपत्ती","D) युद्ध आणि शांती"],ans:"B",exp:"वरदान=चांगला, शाप=वाईट परिणाम."}
  ]},
];

function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function pick(a,n){return shuffle(a).slice(0,Math.min(n,a.length));}

function getLang(numP){
  const sel=shuffle(PASSAGES).slice(0,numP);
  const qs=[];
  sel.forEach(p=>{
    p.questions.forEach(q=>{
      qs.push({...q,q:`📖 उतारा वाचा:\n"${p.passage}"\n\nप्रश्न: ${q.q}`,section:'Language'});
    });
  });
  return qs;
}

export default function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(200).end();
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  const{prompt,count}=req.body||{};
  if(!prompt||!count)return res.status(400).json({error:'Missing'});
  const n=parseInt(count);
  let questions;
  if(n>=60||prompt.includes('Full Mock')){
    questions=[...pick(MAT,40).map(q=>({...q,section:'Mental Ability'})),...pick(ARITH,20).map(q=>({...q,section:'Arithmetic'})),...getLang(4)];
  } else if(n===20||prompt.includes('Daily')){
    questions=[...pick(MAT,8).map(q=>({...q,section:'Mental Ability'})),...pick(ARITH,6).map(q=>({...q,section:'Arithmetic'})),...getLang(1).slice(0,6)];
  } else if(prompt.includes('Arithmetic')){
    questions=pick(ARITH,n);
  } else if(prompt.includes('Language')||prompt.includes('भाषा')){
    questions=getLang(Math.ceil(n/5)).slice(0,n);
  } else {
    questions=pick(MAT,n).map(q=>({...q,section:'Mental Ability'}));
  }
  return res.status(200).json({questions});
}
