// JNVST MAT QUESTION BANK — FROM ACTUAL PYQ PAPERS 2025-2026
// Exact format: 5 sections, each 4 questions = 20 MAT questions per paper
// SVG figures match real paper style exactly

const S = {
  w:(c,w,h)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style="width:100%;max-width:100%;height:auto;display:block;min-height:80px">${c}</svg>`,
  r:(x,y,w,h,f='none',s='#111',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,
  c:(cx,cy,r,f='none',s='#111',sw=2)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,
  p:(pts,f='none',s='#111',sw=2)=>`<polygon points="${pts}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,
  l:(x1,y1,x2,y2,s='#111',w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}"/>`,
  t:(x,y,txt,sz=12,f='#111',a='middle')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" text-anchor="${a}" font-family="'Noto Sans Devanagari',Arial">${txt}</text>`,
  dot:(cx,cy,r=4,f='#111')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`,
  arr:(x1,y1,x2,y2,col='#111')=>{
    const dx=x2-x1,dy=y2-y1,d=Math.sqrt(dx*dx+dy*dy)||1;
    const ux=dx/d,uy=dy/d,px=-uy*5,py=ux*5;
    const hx=x2-ux*9,hy=y2-uy*9;
    return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${col}" stroke-width="2"/><polygon points="${x2},${y2} ${hx+px},${hy+py} ${hx-px},${hy-py}" fill="${col}"/>`;
  }
};

// Outer box for each cell — blue for question figure, normal for options
const QB=(x,y,sz=100)=>`<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="#eef4ff" stroke="#1a56a4" stroke-width="3"/>`;
const OB=(x,y,sz=100,ok=false)=>`<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${ok?'#efffee':'#fff'}" stroke="${ok?'#2d6a1f':'#333'}" stroke-width="${ok?3:1.5}"/>`;
const OL=(x,y,sz,i)=>S.t(x+sz/2,y+sz+16,['A','B','C','D'][i],15,'#222');
const SF=(x,y,sz=100,isQ=false)=>`<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${isQ?'#fffbe6':'#f4f8ff'}" stroke="${isQ?'#e0a000':'#1a56a4'}" stroke-width="${isQ?2.5:2}"/>`;

// ================================================================
// BHAG 1 — ODD ONE OUT (Q1-4) — 2026 paper exact questions
// 4 options shown, no given figure, find the different one
// ================================================================
const B1=[
// 2026 Q1: circle with arrows — one has diagonal arrows (different)
{q:"खालील चार आकृत्यांपैकी तीन आकृत्या एकसारख्या आहेत. वेगळी (निराळी) आकृती ओळखा.",
svg:(()=>{
  const draw=(x,y,type)=>{
    let o=OB(x,y,88,type===1);
    o+=S.c(x+44,y+44,22);
    if(type===0) o+=S.arr(x+44,y+44,x+44,y+10)+S.arr(x+44,y+44,x+10,y+44);       // ↑ ←
    if(type===1) o+=S.arr(x+44,y+44,x+22,y+22)+S.arr(x+44,y+44,x+66,y+66);       // diagonal ↖ ↘ ODD
    if(type===2) o+=S.arr(x+44,y+44,x+78,y+44)+S.arr(x+44,y+44,x+44,y+78);       // → ↓
    if(type===3) o+=S.arr(x+44,y+44,x+44,y+10)+S.arr(x+44,y+44,x+78,y+44);       // ↑ →
    return o;
  };
  let o='';
  [0,1,2,3].forEach((t,i)=>{const x=8+i*98;o+=draw(x,5,t)+OL(x,5,88,i);});
  return S.w(o,400,110);
})(),
opts:["A)","B)","C)","D)"],ans:"B",
exp:"A, C, D — वर्तुळाला सरळ (horizontal/vertical) बाण आहेत. B — वर्तुळाला तिरके (diagonal) बाण आहेत. B वेगळी."},

// 2026 Q2: letters — L (normal), Я (R mirror), K (mirror), S (mirror) — A is normal, rest mirrored
{q:"खालील चार आकृत्यांपैकी तीन आकृत्या एकसारख्या आहेत. वेगळी (निराळी) आकृती ओळखा.",
svg:(()=>{
  const chars=['L','Я','Ь','Ƨ'];
  let o='';
  chars.forEach((c,i)=>{
    const x=8+i*98;
    o+=OB(x,5,88,i===0);
    o+=S.t(x+44,72,c,52,'#111');
    o+=OL(x,5,88,i);
  });
  return S.w(o,400,110);
})(),
opts:["A) L","B) Я","C) Ь","D) Ƨ"],ans:"A",
exp:"B (Я), C (Ь), D (Ƨ) — सर्व अक्षरे आरशात (mirrored) दाखवली आहेत. A — 'L' हे साधे (normal) अक्षर आहे. A वेगळी."},

// 2026 Q3: shape with a dividing line — circle+horizontal, triangle, X-cross, square+diagonal
// A=circle with horizontal line, B=triangle, C=square with X, D=square with diagonal
// B is different — it's a triangle, A C D all have line inside a closed shape
{q:"खालील चार आकृत्यांपैकी तीन आकृत्या एकसारख्या आहेत. वेगळी (निराळी) आकृती ओळखा.",
svg:(()=>{
  let o='';
  const xs=[8,106,204,302];
  // A: circle with horizontal line through centre
  o+=OB(xs[0],5,88);
  o+=S.c(xs[0]+44,53,30)+S.l(xs[0]+14,53,xs[0]+74,53);
  o+=OL(xs[0],5,88,0);
  // B: triangle (ODD — it's a solid polygon, not a shape+dividing-line)
  o+=OB(xs[1],5,88,true);
  o+=S.p(`${xs[1]+44},${15} ${xs[1]+12},${83} ${xs[1]+76},${83}`);
  o+=OL(xs[1],5,88,1);
  // C: square with X (two diagonals)
  o+=OB(xs[2],5,88);
  o+=S.r(xs[2]+14,15,60,60)+S.l(xs[2]+14,15,xs[2]+74,75)+S.l(xs[2]+74,15,xs[2]+14,75);
  o+=OL(xs[2],5,88,2);
  // D: square with one diagonal
  o+=OB(xs[3],5,88);
  o+=S.r(xs[3]+14,15,60,60)+S.l(xs[3]+14,15,xs[3]+74,75);
  o+=OL(xs[3],5,88,3);
  return S.w(o,400,110);
})(),
opts:["A) वर्तुळ + रेषा","B) त्रिकोण","C) चौकोन + X","D) चौकोन + कर्ण"],ans:"B",
exp:"A, C, D — एका बंद आकृतीत रेषा काढलेल्या आहेत. B — त्रिकोण हे फक्त एकच आकृती आहे, त्यात आणखी रेषा नाही. B वेगळी."},

// 2026 Q4: L-shape with arrow/shape at end — one has different shape at end
{q:"खालील चार आकृत्यांपैकी तीन आकृत्या एकसारख्या आहेत. वेगळी (निराळी) आकृती ओळखा.",
svg:(()=>{
  let o='';
  const xs=[8,106,204,302];
  const drawL=(x,y,endShape)=>{
    let s='';
    // L-shape: vertical line + horizontal line at middle
    s+=S.l(x+20,y+15,x+20,y+73);  // vertical
    s+=S.l(x+20,y+44,x+68,y+44);  // horizontal bar
    if(endShape===0) s+=S.arr(x+55,y+44,x+72,y+44);           // → arrow (A,C,D)
    if(endShape===1) s+=S.r(x+56,y+36,16,16,'#111','#111');    // filled square (B — ODD)
    if(endShape===2) s+=S.arr(x+55,y+44,x+72,y+44);
    if(endShape===3) s+=S.arr(x+55,y+44,x+72,y+44);
    return s;
  };
  [0,1,2,3].forEach((t,i)=>{
    o+=OB(xs[i],5,88,t===1);
    o+=drawL(xs[i],5,t);
    o+=OL(xs[i],5,88,i);
  });
  return S.w(o,400,110);
})(),
opts:["A) → बाण","B) ■ भरलेला चौकोन","C) → बाण","D) → बाण"],ans:"B",
exp:"A, C, D — L-आकाराच्या टोकाला → बाण आहे. B — टोकाला भरलेला चौकोन ■ आहे. B वेगळी."},
];

// ================================================================
// BHAG 2 — FIGURE MATCHING (Q5-8) — प्रश्न आकृती | उत्तर आकृत्या
// One given figure on left, find exact match from A B C D
// ================================================================
const B2=[
// 2026 Q5: 2x2 grid — specific pattern of black/white squares
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. उजव्या बाजूस दिलेल्या उत्तर आकृत्यांपैकी प्रश्न आकृतीशी समान असलेली आकृती ओळखा.",
svg:(()=>{
  // Q: TL=black, TR=white, BL=white, BR=black
  const draw2x2=(x,y,pat)=>{
    let s='';
    [[0,0],[1,0],[0,1],[1,1]].forEach(([c,r],i)=>{
      s+=S.r(x+4+c*40,y+4+r*40,40,40,pat[i]?'#111':'#fff','#111',2);
    });
    return s;
  };
  const Q=[1,0,0,1]; // TL black, TR white, BL white, BR black
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88); o+=draw2x2(5,18,Q);
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  const pats=[[1,0,0,1],[0,1,0,1],[0,1,1,0],[1,1,0,0]];
  // C matches Q
  pats.forEach((p,i)=>{const x=105+i*98;const ok=i===0;o+=OB(x,18,88,ok);o+=draw2x2(x,18,p);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: वर-डावे=काळे, वर-उजवे=पांढरे, खाली-डावे=पांढरे, खाली-उजवे=काळे. पर्याय A तंतोतंत जुळतो."},

// 2026 Q6: circle with 8 spokes + dot at top + small square at bottom
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. उजव्या बाजूस दिलेल्या उत्तर आकृत्यांपैकी प्रश्न आकृतीशी समान असलेली आकृती ओळखा.",
svg:(()=>{
  const drawSpoke=(x,y,dotAngle,sqAngle)=>{
    let s=S.c(x+44,y+44,26);
    for(let a=0;a<8;a++){
      const r=a*45*Math.PI/180;
      s+=S.l(x+44,y+44,x+44+38*Math.cos(r),y+44+38*Math.sin(r));
    }
    const dr=dotAngle*Math.PI/180;
    s+=S.dot(x+44+18*Math.cos(dr),y+44+18*Math.sin(dr),5);
    const sr=sqAngle*Math.PI/180;
    s+=S.r(x+44+28*Math.cos(sr)-6,y+44+28*Math.sin(sr)-6,12,12);
    return s;
  };
  // Q: dot at top (270°), square at bottom (90°)
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88); o+=drawSpoke(5,18,270,90);
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  // A: dot right(0°) sq bottom(90°)  B: dot top(270°) sq left(180°)  C: dot top(270°) sq bottom(90°)=CORRECT  D: dot bottom(90°) sq top(270°)
  const opts2=[[0,90],[270,180],[270,90],[90,270]];
  opts2.forEach(([d,sq],i)=>{const x=105+i*98;const ok=i===2;o+=OB(x,18,88,ok);o+=drawSpoke(x,18,d,sq);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A)","B)","C) ✓","D)"],ans:"C",
exp:"प्रश्न आकृती: 8 त्रिज्या, ठिपका वर, लहान चौकोन खाली. पर्याय C तंतोतंत जुळतो."},

// 2026 Q7: rectangle with small triangle top-right + filled triangle bottom-left
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. उजव्या बाजूस दिलेल्या उत्तर आकृत्यांपैकी प्रश्न आकृतीशी समान असलेली आकृती ओळखा.",
svg:(()=>{
  const drawR7=(x,y,v)=>{
    let s=S.r(x+6,y+8,76,72);
    if(v===0){// CORRECT: small△ top-right, filled△ bottom-left
      s+=S.p(`${x+60},${y+8} ${x+82},${y+8} ${x+82},${y+30}`);
      s+=S.p(`${x+6},${y+52} ${x+6},${y+80} ${x+34},${y+80}`,'#111','#111');
    } else if(v===1){// small△ top-right, filled△ bottom-RIGHT (wrong)
      s+=S.p(`${x+60},${y+8} ${x+82},${y+8} ${x+82},${y+30}`);
      s+=S.p(`${x+56},${y+52} ${x+56},${y+80} ${x+82},${y+80}`,'#111','#111');
    } else if(v===2){// small△ top-LEFT (wrong), filled△ bottom-left
      s+=S.p(`${x+6},${y+8} ${x+30},${y+8} ${x+6},${y+30}`);
      s+=S.p(`${x+6},${y+52} ${x+6},${y+80} ${x+34},${y+80}`,'#111','#111');
    } else {// big△ top-right (wrong), filled△ bottom-left
      s+=S.p(`${x+48},${y+8} ${x+82},${y+8} ${x+82},${y+42}`);
      s+=S.p(`${x+6},${y+52} ${x+6},${y+80} ${x+34},${y+80}`,'#111','#111');
    }
    return s;
  };
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88); o+=drawR7(5,18,0);
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  [0,1,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawR7(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: आयतात वर-उजव्या कोपऱ्यात लहान △ आणि खाली-डाव्या कोपऱ्यात भरलेला △. पर्याय A जुळतो."},

// 2026 Q8: rectangle with 5 parallel diagonal arrows going down-right
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. उजव्या बाजूस दिलेल्या उत्तर आकृत्यांपैकी प्रश्न आकृतीशी समान असलेली आकृती ओळखा.",
svg:(()=>{
  const drawLines=(x,y,v)=>{
    let s=S.r(x+6,y+12,76,64);
    if(v===0){// 5 arrows going ↙ (down-left) — CORRECT
      for(let i=0;i<5;i++) s+=S.arr(x+72-i*12,y+18,x+62-i*12,y+70);
    } else if(v===1){// arrows going ↘ (down-right) wrong
      for(let i=0;i<5;i++) s+=S.arr(x+12+i*12,y+18,x+22+i*12,y+70);
    } else if(v===2){// horizontal arrows →
      for(let i=0;i<4;i++) s+=S.arr(x+12,y+26+i*14,x+76,y+26+i*14);
    } else {// only 3 arrows ↙
      for(let i=0;i<3;i++) s+=S.arr(x+72-i*18,y+18,x+62-i*18,y+70);
    }
    return s;
  };
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88); o+=drawLines(5,18,0);
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  [1,0,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawLines(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A)","B) ✓","C)","D)"],ans:"B",
exp:"प्रश्न आकृती: आयतात 5 समांतर तिरपे बाण ↙ दिशेने. पर्याय B तंतोतंत जुळतो."},
];

// ================================================================
// BHAG 3 — MISSING PART (Q9-12) — given figure has a piece missing
// 2026 paper: nested squares, triangles in rectangle, X diagonals, L-pieces
// ================================================================
const B3=[
// 2026 Q9: 4 nested squares + filled square centre — top-right part is missing
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. त्यातील एक भाग गाळलेला (?) आहे. गाळलेल्या भागात कोणती आकृती बसेल ते उत्तर आकृत्यांमधून शोधा.",
svg:(()=>{
  // Q figure: 3 nested squares visible + filled centre + TOP-RIGHT missing
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88);
  // Draw nested squares with top-right quadrant grayed out
  o+=S.r(5+6,18+6,76,76);
  o+=S.r(5+16,18+16,56,56);
  o+=S.r(5+26,18+26,36,36);
  o+=S.r(5+36,18+36,16,16,'#111','#111'); // filled centre
  // Missing area = top-right
  o+=`<rect x="${5+44}" y="${18+6}" width="38" height="38" fill="#ddd" stroke="#999" stroke-width="1" stroke-dasharray="4,2"/>`;
  o+=S.t(5+63,18+29,'?',14,'#888');
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  // Options: A=correct(2 nested small squares top-right), B=wrong orientation, C=wrong size, D=wrong position
  const drawOpt=(x,y,v)=>{
    if(v===0) return S.r(x+4,y+4,40,40)+S.r(x+14,y+14,20,20); // correct: 2 nested top-left area
    if(v===1) return S.r(x+4,y+24,40,40)+S.r(x+14,y+34,20,20); // wrong: bottom position
    if(v===2) return S.r(x+4,y+4,40,40,'#111','#111'); // wrong: filled
    return S.r(x+4,y+4,80,80)+S.r(x+14,y+14,60,60); // wrong: too big
  };
  [0,1,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawOpt(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: एकमेकांमध्ये 4 चौकोन + भरलेला मध्यभागी — वर-उजवा भाग गाळलेला. पर्याय A मध्ये 2 एकमेकांत असलेले छोटे चौकोन आहेत. A बरोबर."},

// 2026 Q10: large square split into triangles by both diagonals — one triangle missing
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. त्यातील एक भाग गाळलेला (?) आहे. गाळलेल्या भागात कोणती आकृती बसेल ते उत्तर आकृत्यांमधून शोधा.",
svg:(()=>{
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88);
  const cx=5+44, cy=18+44;
  // Both diagonals
  o+=S.r(5+6,18+6,76,76);
  o+=S.l(5+6,18+6,5+82,18+82);
  o+=S.l(5+82,18+6,5+6,18+82);
  // Top triangle filled, bottom triangle filled, left empty, right empty, top-right MISSING (gray)
  o+=S.p(`${5+6},${18+6} ${5+82},${18+6} ${cx},${cy}`,'#111','#111'); // top filled
  o+=S.p(`${5+6},${18+82} ${5+82},${18+82} ${cx},${cy}`,'#111','#111'); // bottom filled
  o+=S.p(`${5+6},${18+6} ${5+6},${18+82} ${cx},${cy}`,'none','#111'); // left empty
  // right triangle MISSING
  o+=`<polygon points="${5+82},${18+6} ${5+82},${18+82} ${cx},${cy}" fill="#ddd" stroke="#999" stroke-width="1" stroke-dasharray="4,2"/>`;
  o+=S.t(5+70,18+44,'?',13,'#888');
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  const drawOpt=(x,y,v)=>{
    const mx=x+44,my=y+44;
    if(v===0) return S.p(`${x+76},${y+6} ${x+76},${y+82} ${mx},${my}`,'none','#111',2); // correct: right empty triangle
    if(v===1) return S.p(`${x+76},${y+6} ${x+76},${y+82} ${mx},${my}`,'#111','#111',2); // wrong: filled
    if(v===2) return S.p(`${x+6},${y+6} ${x+76},${y+6} ${mx},${my}`,'none','#111',2); // wrong: top triangle
    return S.p(`${x+6},${y+6} ${x+6},${y+82} ${mx},${my}`,'none','#111',2); // wrong: left
  };
  [0,1,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawOpt(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: चौकोनात X-रेषा → 4 त्रिकोण: वर+खाली भरलेले, डावा रिकामा, उजवा गाळलेला. पर्याय A = रिकामा उजवा त्रिकोण. A बरोबर."},

// 2026 Q11: large square divided into 4 parts with diagonals — complex pattern, bottom-left missing
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. त्यातील एक भाग गाळलेला (?) आहे. गाळलेल्या भागात कोणती आकृती बसेल ते उत्तर आकृत्यांमधून शोधा.",
svg:(()=>{
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88);
  // Outer square, divider lines, some triangles filled in alternating pattern
  o+=S.r(5+6,18+6,76,76);
  o+=S.l(5+6,18+44,5+82,18+44); // horizontal divider
  o+=S.l(5+44,18+6,5+44,18+82); // vertical divider
  // TL quadrant: diagonal + filled triangle
  o+=S.l(5+6,18+6,5+44,18+44);
  o+=S.p(`${5+6},${18+6} ${5+44},${18+6} ${5+44},${18+44}`,'#111','#111');
  // TR quadrant: diagonal + empty
  o+=S.l(5+44,18+6,5+82,18+44);
  o+=S.p(`${5+44},${18+6} ${5+82},${18+6} ${5+82},${18+44}`,'none','#111');
  // BR quadrant: diagonal + filled
  o+=S.l(5+44,18+44,5+82,18+82);
  o+=S.p(`${5+44},${18+44} ${5+82},${18+44} ${5+82},${18+82}`,'#111','#111');
  // BL quadrant: MISSING
  o+=`<rect x="${5+6}" y="${18+44}" width="38" height="38" fill="#ddd" stroke="#999" stroke-width="1" stroke-dasharray="4,2"/>`;
  o+=S.t(5+25,18+66,'?',13,'#888');
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  const drawOpt=(x,y,v)=>{
    if(v===0) // correct: BL quad with diagonal + empty triangle
      return S.r(x+4,y+4,40,40)+S.l(x+4,y+44,x+44,y+4)+S.p(`${x+4},${y+4} ${x+44},${y+4} ${x+4},${y+44}`,'none','#111');
    if(v===1) // wrong: filled triangle
      return S.r(x+4,y+4,40,40)+S.l(x+4,y+44,x+44,y+4)+S.p(`${x+4},${y+4} ${x+44},${y+4} ${x+4},${y+44}`,'#111','#111');
    if(v===2) // wrong: no diagonal
      return S.r(x+4,y+4,40,40);
    return S.r(x+4,y+4,40,40)+S.l(x+44,y+4,x+4,y+44); // wrong: diagonal other direction
  };
  [0,1,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawOpt(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: 4 भागांत विभागलेला चौकोन — आलटून पालटून भरलेले आणि रिकामे त्रिकोण, खाली-डावा भाग गाळलेला. पर्याय A = रिकाम्या त्रिकोणासह छोटा चौकोन. A बरोबर."},

// 2026 Q12: large rectangle divided — bottom-right piece missing
{q:"डाव्या बाजूस प्रश्न आकृती दिलेली आहे. त्यातील एक भाग गाळलेला (?) आहे. गाळलेल्या भागात कोणती आकृती बसेल ते उत्तर आकृत्यांमधून शोधा.",
svg:(()=>{
  let o='';
  o+=`<text x="5" y="14" font-size="12" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृती</text>`;
  o+=QB(5,18,88);
  // Large square divided: top-left=small square, top-right=wide rect, bottom-left=thin tall rect, bottom-right=MISSING
  o+=S.r(5+6,18+6,76,76); // outer
  o+=S.r(5+6,18+6,36,36); // TL small square
  o+=S.r(5+44,18+6,38,18,'none','#111'); // TR small rect
  o+=S.r(5+6,18+44,18,38,'none','#111'); // BL thin rect
  // BR missing
  o+=`<rect x="${5+26}" y="${18+26}" width="56" height="56" fill="#ddd" stroke="#999" stroke-width="1" stroke-dasharray="4,2"/>`;
  o+=S.t(5+54,18+56,'?',13,'#888');
  o+=S.l(100,5,100,115,'#999',1.5);
  o+=`<text x="105" y="14" font-size="12" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या</text>`;
  const drawOpt=(x,y,v)=>{
    if(v===0) return S.r(x+6,y+32,56,24,'none','#111'); // correct: wide bottom rect
    if(v===1) return S.r(x+6,y+6,76,76,'none','#111'); // wrong: whole square
    if(v===2) // wrong: L-shape
      return `<polyline points="${x+6},${y+6} ${x+56},${y+6} ${x+56},${y+36} ${x+36},${y+36} ${x+36},${y+72} ${x+6},${y+72}" fill="none" stroke="#111" stroke-width="2"/>`;
    return S.r(x+26,y+26,36,36,'none','#111'); // wrong: small square
  };
  [0,1,2,3].forEach((v,i)=>{const x=105+i*98;o+=OB(x,18,88,v===0);o+=drawOpt(x,18,v);o+=OL(x,18,88,i);});
  return S.w(o,500,122);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"प्रश्न आकृती: मोठ्या चौकोनात 3 भाग आहेत — खाली-उजवा आयताकार भाग गाळलेला. पर्याय A = आडवा आयत. A बरोबर."},
];

// ================================================================
// BHAG 4 — FIGURE SERIES (Q13-16) — 3 frames + ? → find next from A B C D
// 2026: triangle moving, circle with dots, flags growing, arrows rotating
// ================================================================
const B4=[
// 2026 Q13: small triangle in corner moves + grows across 3 frames
{q:"खालील चित्रमालिका (Series) पाहा. प्रश्नचिन्ह (?) च्या जागी कोणती आकृती येईल?",
svg:(()=>{
  const draw=(x,y,frame)=>{
    let s=SF(x,y,88,frame===3);
    if(frame===0){
      s+=S.p(`${x+6},${y+6} ${x+6},${y+30} ${x+30},${y+6}`); // small △ top-left
    } else if(frame===1){
      s+=S.p(`${x+6},${y+6} ${x+6},${y+30} ${x+30},${y+6}`); // same small △ top-left
      s+=S.p(`${x+30},${y+38} ${x+6},${y+82} ${x+54},${y+82}`); // medium △ bottom
    } else if(frame===2){
      s+=S.p(`${x+6},${y+6} ${x+6},${y+30} ${x+30},${y+6}`);
      s+=S.p(`${x+44},${y+20} ${x+18},${y+82} ${x+70},${y+82}`); // big △ full
      s+=S.p(`${x+14},${y+40} ${x+14},${y+62} ${x+36},${y+40}`); // extra small △
    } else {
      s+=S.t(x+44,y+52,'?',30,'#e0a000');
    }
    if(frame<3) s+=S.t(x+44,y+100,`${frame+1}`,12,'#666');
    else s+=S.t(x+44,y+100,'?',12,'#e0a000');
    return s;
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या (मालिका):</text>`;
  for(let i=0;i<4;i++){o+=draw(5+i*96,16,i);}
  o+=S.l(393,5,393,108,'#999',1.5);
  o+=`<text x="398" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  // Options: A=correct(3 triangles arranged), B=wrong, C=wrong, D=wrong
  const drawOpt=(x,y,v)=>{
    let s=OB(x,y,88,v===0);
    if(v===0){ // A correct: 3 triangles
      s+=S.p(`${x+6},${y+6} ${x+6},${y+30} ${x+30},${y+6}`);
      s+=S.p(`${x+44},${y+6} ${x+18},${y+82} ${x+70},${y+82}`);
      s+=S.p(`${x+14},${y+40} ${x+14},${y+60} ${x+34},${y+40}`);
    } else if(v===1){ // B wrong: only 2
      s+=S.p(`${x+6},${y+6} ${x+6},${y+30} ${x+30},${y+6}`);
      s+=S.p(`${x+44},${y+20} ${x+18},${y+82} ${x+70},${y+82}`);
    } else if(v===2){ // C wrong: filled triangle
      s+=S.p(`${x+44},${y+8} ${x+8},${y+82} ${x+80},${y+82}`,'#111','#111');
    } else { // D wrong: 2 triangles side by side
      s+=S.p(`${x+6},${y+8} ${x+6},${y+38} ${x+36},${y+8}`);
      s+=S.p(`${x+50},${y+8} ${x+50},${y+38} ${x+80},${y+8}`);
    }
    s+=OL(x,y,88,v);
    return s;
  };
  [0,1,2,3].forEach((v,i)=>{o+=drawOpt(398+i*96,16,v);});
  return S.w(o,780,114);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"मालिका: प्रत्येक चौकटीत त्रिकोणांची संख्या व आकार वाढत आहे (1→2→3). पर्याय A मध्ये 3 त्रिकोण योग्य प्रकारे आहेत. A बरोबर."},

// 2026 Q14: circle divided by + sign, dots and squares accumulating in quadrants
{q:"खालील चित्रमालिका (Series) पाहा. प्रश्नचिन्ह (?) च्या जागी कोणती आकृती येईल?",
svg:(()=>{
  const draw=(x,y,frame)=>{
    let s=SF(x,y,88,frame===3);
    if(frame<3){
      s+=S.c(x+44,y+50,30)+S.l(x+14,y+50,x+74,y+50)+S.l(x+44,y+20,x+44,y+80);
      if(frame===0){
        s+=S.dot(x+62,y+32,5)+S.r(x+22,y+58,10,10);
      } else if(frame===1){
        s+=S.dot(x+58,y+28,5)+S.dot(x+66,y+36,5);
        s+=S.r(x+20,y+56,9,9)+S.r(x+31,y+56,9,9);
      } else {
        s+=S.dot(x+55,y+26,4)+S.dot(x+63,y+26,4)+S.dot(x+59,y+34,4);
        s+=S.r(x+18,y+55,8,8)+S.r(x+28,y+55,8,8)+S.r(x+23,y+64,8,8);
      }
      s+=S.t(x+44,y+100,`${frame+1}`,12,'#666');
    } else {
      s+=S.t(x+44,y+52,'?',30,'#e0a000');
      s+=S.t(x+44,y+100,'?',12,'#e0a000');
    }
    return s;
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या (मालिका):</text>`;
  for(let i=0;i<4;i++) o+=draw(5+i*96,16,i);
  o+=S.l(393,5,393,108,'#999',1.5);
  o+=`<text x="398" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  const drawOpt=(x,y,v)=>{
    let s=OB(x,y,88,v===0);
    s+=S.c(x+44,y+50,30)+S.l(x+14,y+50,x+74,y+50)+S.l(x+44,y+20,x+44,y+80);
    if(v===0){ // A correct: 4 dots + 4 squares
      s+=S.dot(x+53,y+27,4)+S.dot(x+61,y+27,4)+S.dot(x+53,y+35,4)+S.dot(x+61,y+35,4);
      s+=S.r(x+16,y+54,8,8)+S.r(x+26,y+54,8,8)+S.r(x+16,y+64,8,8)+S.r(x+26,y+64,8,8);
    } else if(v===1){ // B wrong: 3+3
      s+=S.dot(x+55,y+26,4)+S.dot(x+63,y+26,4)+S.dot(x+59,y+34,4);
      s+=S.r(x+18,y+55,8,8)+S.r(x+28,y+55,8,8)+S.r(x+23,y+64,8,8);
    } else if(v===2){ // C wrong: dots on wrong side
      s+=S.dot(x+27,y+28,4)+S.dot(x+35,y+28,4)+S.dot(x+31,y+36,4)+S.dot(x+39,y+36,4);
      s+=S.r(x+56,y+54,8,8)+S.r(x+66,y+54,8,8)+S.r(x+56,y+64,8,8)+S.r(x+66,y+64,8,8);
    } else { // D wrong: only dots, no squares
      s+=S.dot(x+53,y+27,4)+S.dot(x+61,y+27,4)+S.dot(x+53,y+35,4)+S.dot(x+61,y+35,4);
    }
    s+=OL(x,y,88,v);
    return s;
  };
  [0,1,2,3].forEach((v,i)=>{o+=drawOpt(398+i*96,16,v);});
  return S.w(o,780,114);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"मालिका: ठिपके आणि चौकोन प्रत्येक पायरीत वाढत आहेत (1→2→3→4). पर्याय A = 4 ठिपके + 4 चौकोन. A बरोबर."},

// 2026 Q15: flags/lines growing — 1 flag, 2 flags, 3 flags → 4 flags
{q:"खालील चित्रमालिका (Series) पाहा. प्रश्नचिन्ह (?) च्या जागी कोणती आकृती येईल?",
svg:(()=>{
  const drawFlag=(x,y,n,isQ=false)=>{
    let s=SF(x,y,88,isQ);
    if(isQ){s+=S.t(x+44,y+52,'?',30,'#e0a000');s+=S.t(x+44,y+100,'?',12,'#e0a000');return s;}
    for(let i=0;i<n;i++){
      const fx=x+12+i*18;
      s+=S.l(fx,y+76,fx,y+18,'#111',2);
      s+=S.p(`${fx},${y+18} ${fx+15},${y+28} ${fx},${y+38}`,'#111','#111',1);
    }
    s+=S.t(x+44,y+100,`${n}`,12,'#666');
    return s;
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या (मालिका):</text>`;
  for(let i=1;i<=3;i++) o+=drawFlag(5+(i-1)*96,16,i);
  o+=drawFlag(5+3*96,16,0,true);
  o+=S.l(393,5,393,108,'#999',1.5);
  o+=`<text x="398" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [4,3,2,5].forEach((n,i)=>{
    const x=398+i*96;
    let s=OB(x,16,88,n===4);
    for(let j=0;j<n&&j<5;j++){
      const fx=x+10+j*15;
      s+=S.l(fx,92,fx,18,'#111',2);
      s+=S.p(`${fx},${18} ${fx+13},${28} ${fx},${38}`,'#111','#111',1);
    }
    s+=OL(x,16,88,i);
    o+=s;
  });
  return S.w(o,780,114);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"मालिका: झेंड्यांची संख्या वाढत आहे (1→2→3→4). पर्याय A = 4 झेंडे. A बरोबर."},

// 2026 Q16: square with 2 arrows on sides rotating 90° each step
{q:"खालील चित्रमालिका (Series) पाहा. प्रश्नचिन्ह (?) च्या जागी कोणती आकृती येईल?",
svg:(()=>{
  const drawArrows=(x,y,rot,isQ=false)=>{
    let s=SF(x,y,88,isQ);
    if(isQ){s+=S.t(x+44,y+52,'?',30,'#e0a000');s+=S.t(x+44,y+100,'?',12,'#e0a000');return s;}
    s+=S.r(x+14,y+14,60,60);
    // rot 0: ← top, ↓ right side
    // rot 1: ↓ top, → bottom
    // rot 2: → top, ↑ right
    // rot 3: ↑ top, ← bottom (ANSWER)
    const sets=[
      [()=>S.arr(x+56,y+8,x+24,y+8), ()=>S.arr(x+80,y+30,x+80,y+60)],
      [()=>S.arr(x+44,y+8,x+44,y+38), ()=>S.arr(x+40,y+82,x+70,y+82)],
      [()=>S.arr(x+24,y+8,x+58,y+8), ()=>S.arr(x+80,y+62,x+80,y+28)],
      [()=>S.arr(x+44,y+40,x+44,y+8), ()=>S.arr(x+72,y+82,x+36,y+82)],
    ];
    sets[rot%4].forEach(fn=>s+=fn());
    s+=S.t(x+44,y+100,`${rot+1}`,12,'#666');
    return s;
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या (मालिका):</text>`;
  for(let i=0;i<3;i++) o+=drawArrows(5+i*96,16,i);
  o+=drawArrows(5+3*96,16,3,true);
  o+=S.l(393,5,393,108,'#999',1.5);
  o+=`<text x="398" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [3,0,1,2].forEach((rot,i)=>{
    const x=398+i*96;
    o+=drawArrows(x,16,rot)+`<rect x="${x}" y="16" width="88" height="88" fill="${i===0?'#efffee':'transparent'}" stroke="${i===0?'#2d6a1f':'transparent'}" stroke-width="3"/>`;
    o+=OL(x,16,88,i);
  });
  return S.w(o,780,114);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"मालिका: बाण 90° फिरत आहेत. चौथ्या चौकटीत ↑ वरचा बाण + ← खालचा बाण. पर्याय A बरोबर."},
];

// ================================================================
// BHAG 5 — ANALOGY (Q17-20) — 2 pairs + ? → find what completes 2nd pair
// 2026: size+position, filled/mirrored, rotation, outer/inner shapes
// ================================================================
const B5=[
// 2026 Q17: small square + small circle  →  big square + small circle with symbols
{q:"पहिल्या दोन प्रश्न आकृत्यांमध्ये काहीएक नाते आहे. तसेच नाते तिसऱ्या व चौथ्या आकृतीत असावयास हवे. चौथ्या (?) आकृतीसाठी योग्य उत्तर शोधा.",
svg:(()=>{
  const drawQ17=(x,y,n)=>{
    // pair 1: □+○ (simple shapes) → □□+○○ (doubled)
    // pair 2: ○+□ (reversed) → ○○+□□ (doubled, reversed) = CORRECT
    if(n===0) return S.r(x+8,y+22,30,44)+S.c(x+60,y+44,22);
    if(n===1) return S.r(x+6,y+22,28,44)+S.r(x+36,y+22,28,44)+S.c(x+72,y+34,16)+S.c(x+72,y+60,16);
    if(n===2) return S.c(x+28,y+44,22)+S.r(x+58,y+22,26,44);
    if(n===3) return S.c(x+16,y+32,16)+S.c(x+16,y+58,16)+S.r(x+40,y+20,24,42)+S.r(x+66,y+20,24,42); // correct
    if(n===4) return S.c(x+28,y+44,22)+S.r(x+56,y+22,26,44); // wrong: same as n=2
    if(n===5) return S.r(x+6,y+22,28,44)+S.r(x+36,y+22,28,44)+S.c(x+72,y+44,22); // wrong
    return S.c(x+16,y+44,22)+S.c(x+46,y+44,22)+S.r(x+70,y+20,22,44); // wrong
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या:</text>`;
  [[5,0],[103,1]].forEach(([x,n])=>{o+=SF(x,16,90);o+=drawQ17(x,16,n);});
  o+=S.t(200,63,'::',18,'#999');
  [[212,2],[310,3]].forEach(([x,n],i)=>{
    if(i===1){o+=SF(x,16,90,true);o+=S.t(x+45,63,'?',28,'#e0a000');}
    else{o+=SF(x,16,90);o+=drawQ17(x,16,n);}
  });
  o+=S.l(408,5,408,108,'#999',1.5);
  o+=`<text x="413" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [3,4,5,6].forEach((n,i)=>{const x=413+i*93;o+=OB(x,16,88,n===3);o+=drawQ17(x,16,n);o+=OL(x,16,88,i);});
  return S.w(o,786,110);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"नाते: 1□+1○ → 2□+2○. तसेच: 1○+1□ → 2○+2□. पर्याय A बरोबर."},

// 2026 Q18: filled+arrow left → filled+arrow right :: half-black → ?
{q:"पहिल्या दोन प्रश्न आकृत्यांमध्ये काहीएक नाते आहे. तसेच नाते तिसऱ्या व चौथ्या आकृतीत असावयास हवे. चौथ्या (?) आकृतीसाठी योग्य उत्तर शोधा.",
svg:(()=>{
  const drawQ18=(x,y,n)=>{
    const cx=x+45,cy=y+50;
    if(n===0) // filled oval pointing left
      return `<ellipse cx="${cx-5}" cy="${cy}" rx="30" ry="20" fill="#111"/>${S.arr(cx+18,cy,cx+38,cy)}`;
    if(n===1) // filled oval pointing right (flipped)
      return `<ellipse cx="${cx+5}" cy="${cy}" rx="30" ry="20" fill="#111"/>${S.arr(cx-18,cy,cx-38,cy)}`;
    if(n===2) // half-black half-white shape
      return `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="30" fill="none" stroke="#111" stroke-width="2"/>
        <path d="M${cx} ${cy-30} A30 30 0 0 0 ${cx} ${cy+30} Z" fill="#111"/>`;
    if(n===3) // correct: opposite half filled
      return `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="30" fill="none" stroke="#111" stroke-width="2"/>
        <path d="M${cx} ${cy-30} A30 30 0 0 1 ${cx} ${cy+30} Z" fill="#111"/>`;
    if(n===4) // wrong: all filled
      return `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="30" fill="#111"/>`;
    if(n===5) // wrong: top half
      return `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="30" fill="none" stroke="#111" stroke-width="2"/>
        <path d="M${cx-30} ${cy} A30 30 0 0 1 ${cx+30} ${cy} Z" fill="#111"/>`;
    return `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="30" fill="none" stroke="#111" stroke-width="2"/>`;
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या:</text>`;
  [[5,0],[103,1]].forEach(([x,n])=>{o+=SF(x,16,90);o+=drawQ18(x,16,n);});
  o+=S.t(200,63,'::',18,'#999');
  [[212,2],[310,-1]].forEach(([x,n],i)=>{
    if(n===-1){o+=SF(x,16,90,true);o+=S.t(x+45,63,'?',28,'#e0a000');}
    else{o+=SF(x,16,90);o+=drawQ18(x,16,n);}
  });
  o+=S.l(408,5,408,108,'#999',1.5);
  o+=`<text x="413" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [3,4,5,6].forEach((n,i)=>{const x=413+i*93;o+=OB(x,16,88,n===3);o+=drawQ18(x,16,n);o+=OL(x,16,88,i);});
  return S.w(o,786,110);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"नाते: डावा अर्धा भरलेला → उजवा अर्धा भरलेला (उलट). तसेच: डावा अर्धा वर्तुळ भरलेला → उजवा अर्धा भरलेला. पर्याय A बरोबर."},

// 2026 Q19: left arrow+dots :: right arrow+circles :: up arrow :: ? (down arrow + circles)
{q:"पहिल्या दोन प्रश्न आकृत्यांमध्ये काहीएक नाते आहे. तसेच नाते तिसऱ्या व चौथ्या आकृतीत असावयास हवे. चौथ्या (?) आकृतीसाठी योग्य उत्तर शोधा.",
svg:(()=>{
  const drawQ19=(x,y,n)=>{
    if(n===0) return S.arr(x+65,y+50,x+20,y+50)+S.dot(x+44,y+32,5)+S.dot(x+44,y+68,5);
    if(n===1) return S.arr(x+20,y+50,x+68,y+50)+S.c(x+30,y+32,7)+S.c(x+56,y+32,7)+S.c(x+30,y+68,7)+S.c(x+56,y+68,7);
    if(n===2) return S.arr(x+44,y+68,x+44,y+18);
    if(n===3) return S.arr(x+44,y+18,x+44,y+68)+S.c(x+24,y+36,7)+S.c(x+64,y+36,7)+S.c(x+24,y+62,7)+S.c(x+64,y+62,7); // CORRECT
    if(n===4) return S.arr(x+44,y+68,x+44,y+18)+S.dot(x+28,y+44,5)+S.dot(x+60,y+44,5);
    if(n===5) return S.arr(x+44,y+18,x+44,y+68)+S.arr(x+28,y+18,x+28,y+68);
    return S.arr(x+44,y+68,x+44,y+18)+S.c(x+24,y+36,7)+S.c(x+64,y+36,7);
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या:</text>`;
  [[5,0],[103,1]].forEach(([x,n])=>{o+=SF(x,16,90);o+=drawQ19(x,16,n);});
  o+=S.t(200,63,'::',18,'#999');
  [[212,2],[310,-1]].forEach(([x,n],i)=>{
    if(n===-1){o+=SF(x,16,90,true);o+=S.t(x+45,63,'?',28,'#e0a000');}
    else{o+=SF(x,16,90);o+=drawQ19(x,16,n);}
  });
  o+=S.l(408,5,408,108,'#999',1.5);
  o+=`<text x="413" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [3,4,5,6].forEach((n,i)=>{const x=413+i*93;o+=OB(x,16,88,n===3);o+=drawQ19(x,16,n);o+=OL(x,16,88,i);});
  return S.w(o,786,110);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"नाते: ← + ठिपके → → + वर्तुळे (बाण उलटतो, ठिपके→वर्तुळे). तसेच: ↑ बाण → ↓ बाण + वर्तुळे. पर्याय A बरोबर."},

// 2026 Q20: diamond+triangle-inside :: diamond(empty) :: square+circle :: ? (square empty)
{q:"पहिल्या दोन प्रश्न आकृत्यांमध्ये काहीएक नाते आहे. तसेच नाते तिसऱ्या व चौथ्या आकृतीत असावयास हवे. चौथ्या (?) आकृतीसाठी योग्य उत्तर शोधा.",
svg:(()=>{
  const drawQ20=(x,y,n)=>{
    const cx=x+45,cy=y+50;
    if(n===0) // diamond with triangle inside
      return S.p(`${cx},${cy-32} ${cx+32},${cy} ${cx},${cy+32} ${cx-32},${cy}`)+
        S.p(`${cx},${cy-16} ${cx-16},${cy+16} ${cx+16},${cy+16}`);
    if(n===1) // diamond empty
      return S.p(`${cx},${cy-32} ${cx+32},${cy} ${cx},${cy+32} ${cx-32},${cy}`);
    if(n===2) // square with circle inside
      return S.r(cx-32,cy-32,64,64)+S.c(cx,cy,18);
    if(n===3) // square empty = CORRECT
      return S.r(cx-32,cy-32,64,64);
    if(n===4) // circle
      return S.c(cx,cy,30);
    if(n===5) // square with triangle
      return S.r(cx-32,cy-32,64,64)+S.p(`${cx},${cy-18} ${cx-18},${cy+18} ${cx+18},${cy+18}`);
    return S.p(`${cx},${cy-28} ${cx-28},${cy+22} ${cx+28},${cy+22}`); // triangle
  };
  let o='';
  o+=`<text x="5" y="13" font-size="11" fill="#1a56a4" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">प्रश्न आकृत्या:</text>`;
  [[5,0],[103,1]].forEach(([x,n])=>{o+=SF(x,16,90);o+=drawQ20(x,16,n);});
  o+=S.t(200,63,'::',18,'#999');
  [[212,2],[310,-1]].forEach(([x,n],i)=>{
    if(n===-1){o+=SF(x,16,90,true);o+=S.t(x+45,63,'?',28,'#e0a000');}
    else{o+=SF(x,16,90);o+=drawQ20(x,16,n);}
  });
  o+=S.l(408,5,408,108,'#999',1.5);
  o+=`<text x="413" y="13" font-size="11" fill="#555" font-family="'Noto Sans Devanagari',Arial" font-weight="bold">उत्तर आकृत्या:</text>`;
  [3,4,5,6].forEach((n,i)=>{const x=413+i*93;o+=OB(x,16,88,n===3);o+=drawQ20(x,16,n);o+=OL(x,16,88,i);});
  return S.w(o,786,110);
})(),
opts:["A) ✓","B)","C)","D)"],ans:"A",
exp:"नाते: हिऱ्यात △ → हिरा (रिकामा) — आतील आकृती काढली. तसेच: चौकोनात ○ → चौकोन (रिकामा). पर्याय A बरोबर."},
];

// All MAT questions combined
const ALL_MAT=[...B1,...B2,...B3,...B4,...B5];

// ================================================================
// ARITHMETIC — मराठी, इयत्ता 5वी स्तर (25 questions)
// ================================================================
const ARITH=[
  {q:"'3,05,842' मधील 5 चे स्थानिक मान?",opts:["A) 5","B) 500","C) 5000","D) 50"],ans:"C",exp:"5 हजाराच्या स्थानावर: 5000."},
  {q:"12 आणि 18 चा म.सा.वि.?",opts:["A) 3","B) 6","C) 9","D) 12"],ans:"B",exp:"म.सा.वि.(12,18)=6."},
  {q:"4 आणि 6 चा ल.सा.वि.?",opts:["A) 8","B) 10","C) 12","D) 24"],ans:"C",exp:"ल.सा.वि.(4,6)=12."},
  {q:"200 च्या 25% किती?",opts:["A) 25","B) 40","C) 50","D) 75"],ans:"C",exp:"200×25/100=50."},
  {q:"CP=₹80, SP=₹100. नफा?",opts:["A) ₹10","B) ₹15","C) ₹20","D) ₹25"],ans:"C",exp:"नफा=100-80=₹20."},
  {q:"₹1000 वर 5% दराने 2 वर्षांचे साधे व्याज?",opts:["A) ₹50","B) ₹100","C) ₹150","D) ₹200"],ans:"B",exp:"SI=1000×5×2/100=₹100."},
  {q:"8cm × 5cm आयताचे क्षेत्रफळ?",opts:["A) 26cm²","B) 30cm²","C) 35cm²","D) 40cm²"],ans:"D",exp:"8×5=40cm²."},
  {q:"ताशी 60km वेगाने 3.5 तासांत अंतर?",opts:["A) 180km","B) 200km","C) 210km","D) 240km"],ans:"C",exp:"60×3.5=210km."},
  {q:"3/4 + 1/4 = ?",opts:["A) 3/8","B) 4/8","C) 1","D) 1/2"],ans:"C",exp:"4/4=1."},
  {q:"15:25 सुलभ रूपात?",opts:["A) 1:2","B) 3:4","C) 3:5","D) 5:3"],ans:"C",exp:"15÷5:25÷5=3:5."},
  {q:"4567 ला जवळच्या शेकड्यात?",opts:["A) 4500","B) 4560","C) 4600","D) 4570"],ans:"C",exp:"दशकाचा अंक 6≥5, वर: 4600."},
  {q:"CP=₹500, नफा=20%. SP?",opts:["A) ₹550","B) ₹580","C) ₹600","D) ₹620"],ans:"C",exp:"नफा=100. SP=600."},
  {q:"5 पेन ₹75. 8 पेनची किंमत?",opts:["A) ₹100","B) ₹110","C) ₹120","D) ₹125"],ans:"C",exp:"1 पेन=₹15. 8×15=₹120."},
  {q:"2 तासांत किती सेकंद?",opts:["A) 120","B) 3600","C) 7200","D) 1440"],ans:"C",exp:"2×60×60=7200."},
  {q:"त्रिकोण क्षेत्रफळ: पाया=10cm, उंची=6cm?",opts:["A) 20cm²","B) 25cm²","C) 30cm²","D) 60cm²"],ans:"C",exp:"½×10×6=30cm²."},
  {q:"30% संख्या=90. संख्या?",opts:["A) 200","B) 250","C) 300","D) 350"],ans:"C",exp:"90×100/30=300."},
  {q:"r=7cm वर्तुळाचा परिघ? (π=22/7)",opts:["A) 22cm","B) 44cm","C) 154cm","D) 66cm"],ans:"B",exp:"2×22/7×7=44cm."},
  {q:"5 आणि 7 चा ल.सा.वि.?",opts:["A) 12","B) 30","C) 35","D) 70"],ans:"C",exp:"5×7=35."},
  {q:"₹120 हे 2:3 मध्ये वाटा.",opts:["A) ₹40,₹80","B) ₹48,₹72","C) ₹50,₹70","D) ₹60,₹60"],ans:"B",exp:"2×24=₹48, 3×24=₹72."},
  {q:"4cm बाजू घनाचे आयतन?",opts:["A) 16cm³","B) 48cm³","C) 64cm³","D) 96cm³"],ans:"C",exp:"4³=64cm³."},
  {q:"0.75 = सोपा अपूर्णांक?",opts:["A) 3/5","B) 7/10","C) 3/4","D) 7/8"],ans:"C",exp:"75/100=3/4."},
  {q:"सरासरी: 10,20,30,40,50?",opts:["A) 25","B) 30","C) 35","D) 40"],ans:"B",exp:"150/5=30."},
  {q:"₹500 वर 10% दराने 3 वर्षांचे व्याज?",opts:["A) ₹100","B) ₹125","C) ₹150","D) ₹175"],ans:"C",exp:"500×10×3/100=₹150."},
  {q:"पहिल्या 10 नैसर्गिक संख्यांची बेरीज?",opts:["A) 45","B) 50","C) 55","D) 60"],ans:"C",exp:"n(n+1)/2=55."},
  {q:"250cm = किती मीटर?",opts:["A) 0.25m","B) 2.5m","C) 25m","D) 2500m"],ans:"B",exp:"250÷100=2.5m."},
];

// ================================================================
// LANGUAGE — भाषा चाचणी (मराठी माध्यम) — 8 passages × 5 questions
// ================================================================
const PASSAGES=[
  {id:"p1",passage:`झाडे आपले खरे मित्र आहेत. ते आपल्याला ऑक्सिजन देतात. त्यांच्या सावलीत आपण विश्रांती घेतो. झाडांपासून फळे, लाकूड आणि औषधे मिळतात. जंगले पावसाला आकर्षित करतात आणि जमिनीची धूप थांबवतात. म्हणूनच झाडे तोडणे म्हणजे निसर्गाशी द्रोह करणे होय. आपण प्रत्येकाने एक तरी झाड लावावे आणि त्याची काळजी घ्यावी.`,
    questions:[
      {q:"झाडे आपल्याला कोणता वायू देतात?",opts:["A) कार्बन डायऑक्साइड","B) नायट्रोजन","C) ऑक्सिजन","D) हायड्रोजन"],ans:"C",exp:"उतारा: 'ते आपल्याला ऑक्सिजन देतात.'"},
      {q:"जंगले कशाला आकर्षित करतात?",opts:["A) सूर्यप्रकाशाला","B) पावसाला","C) वाऱ्याला","D) थंडीला"],ans:"B",exp:"उतारा: 'जंगले पावसाला आकर्षित करतात.'"},
      {q:"झाडांपासून काय मिळत नाही?",opts:["A) फळे","B) लाकूड","C) पाणी","D) औषधे"],ans:"C",exp:"उताऱ्यात पाण्याचा उल्लेख नाही."},
      {q:"'द्रोह' म्हणजे काय?",opts:["A) प्रेम करणे","B) विश्वासघात करणे","C) झाडे लावणे","D) जंगलात फिरणे"],ans:"B",exp:"द्रोह = विश्वासघात."},
      {q:"उताऱ्याचा मुख्य संदेश?",opts:["A) झाडे तोडावीत","B) जंगलात राहावे","C) झाडे लावावीत व काळजी घ्यावी","D) फळे खावीत"],ans:"C",exp:"'एक तरी झाड लावावे आणि काळजी घ्यावी.'"}
    ]},
  {id:"p2",passage:`स्वराने नवोदय विद्यालयात जाण्याचे स्वप्न पाहिले. ती रोज सकाळी 5 वाजता उठायची आणि 2 तास अभ्यास करायची. गणित आणि मानसिक क्षमता चाचणी हे तिचे आवडते विषय होते. तिने मागील वर्षांच्या प्रश्नपत्रिका सोडवल्या. परीक्षेच्या दिवशी ती शांत आणि आत्मविश्वासाने परीक्षा हॉलमध्ये गेली. तिला चांगले गुण मिळाले आणि तिचे स्वप्न पूर्ण झाले.`,
    questions:[
      {q:"स्वरा सकाळी किती वाजता उठायची?",opts:["A) 4 वाजता","B) 5 वाजता","C) 6 वाजता","D) 7 वाजता"],ans:"B",exp:"'रोज सकाळी 5 वाजता उठायची.'"},
      {q:"स्वरा किती वेळ अभ्यास करायची?",opts:["A) 1 तास","B) 1.5 तास","C) 2 तास","D) 3 तास"],ans:"C",exp:"'2 तास अभ्यास करायची.'"},
      {q:"स्वराचे आवडते विषय?",opts:["A) भाषा आणि विज्ञान","B) गणित आणि मानसिक क्षमता","C) इतिहास आणि भूगोल","D) चित्रकला आणि संगीत"],ans:"B",exp:"'गणित आणि मानसिक क्षमता चाचणी.'"},
      {q:"परीक्षेच्या दिवशी स्वरा कशी होती?",opts:["A) घाबरलेली","B) आजारी","C) शांत आणि आत्मविश्वासाने","D) उदास"],ans:"C",exp:"'शांत आणि आत्मविश्वासाने परीक्षा हॉलमध्ये गेली.'"},
      {q:"स्वराने तयारीसाठी काय सोडवले?",opts:["A) नवीन पुस्तके","B) मागील वर्षांच्या प्रश्नपत्रिका","C) वेळापत्रक","D) नोट्स"],ans:"B",exp:"'मागील वर्षांच्या प्रश्नपत्रिका सोडवल्या.'"}
    ]},
  {id:"p3",passage:`पाणी हे जीवन आहे. पृथ्वीवरील सर्व सजीवांना पाण्याची गरज असते. शेतकरी पिकांसाठी पाण्यावर अवलंबून असतो. आपल्या देशात अनेक ठिकाणी पाण्याची टंचाई आहे. नळ उघडा सोडणे, पाणी वाया घालवणे हे टाळले पाहिजे. पाऊस जमिनीत मुरण्यासाठी झाडे लावणे आवश्यक आहे. प्रत्येकाने पाण्याचा काटकसरीने वापर केला तर भविष्यात पाण्याची समस्या कमी होईल.`,
    questions:[
      {q:"शेतकरी कशावर अवलंबून असतो?",opts:["A) खते","B) पाणी","C) बी-बियाणे","D) यंत्रे"],ans:"B",exp:"'शेतकरी पिकांसाठी पाण्यावर अवलंबून.'"},
      {q:"देशात काय समस्या आहे?",opts:["A) अन्नाची टंचाई","B) पाण्याची टंचाई","C) वीजेची टंचाई","D) जागेची टंचाई"],ans:"B",exp:"'अनेक ठिकाणी पाण्याची टंचाई.'"},
      {q:"पाऊस जमिनीत मुरण्यासाठी काय करावे?",opts:["A) धरणे बांधावीत","B) विहिरी खणाव्यात","C) झाडे लावावीत","D) कालवे काढावेत"],ans:"C",exp:"'झाडे लावणे आवश्यक आहे.'"},
      {q:"'काटकसरीने' वापर म्हणजे?",opts:["A) भरपूर वापरणे","B) जपून वापरणे","C) मोफत वापरणे","D) वेगाने वापरणे"],ans:"B",exp:"काटकसरीने = जपून, गरजेपुरतेच."},
      {q:"उताऱ्याचा मुख्य विषय?",opts:["A) शेती","B) पाऊस","C) पाण्याचे महत्त्व व बचत","D) नद्या"],ans:"C",exp:"संपूर्ण उतारा पाण्याबद्दल आहे."}
    ]},
  {id:"p4",passage:`नवोदय विद्यालय म्हणजे भारत सरकारने ग्रामीण भागातील हुशार मुलांसाठी स्थापन केलेल्या निवासी शाळा आहेत. येथे प्रवेशासाठी JNVST परीक्षा द्यावी लागते. या परीक्षेत मानसिक क्षमता चाचणी (40 प्रश्न), अंकगणित (20 प्रश्न) आणि भाषा चाचणी (20 प्रश्न) असतात. एकूण 80 प्रश्न, 100 गुण आणि 2 तासांचा वेळ असतो. चुकीच्या उत्तरासाठी गुण कापले जात नाहीत. येथे जेवण, राहणे, पुस्तके सर्व मोफत मिळते.`,
    questions:[
      {q:"नवोदय विद्यालय कोणासाठी?",opts:["A) शहरी मुलांसाठी","B) ग्रामीण हुशार मुलांसाठी","C) सर्व मुलांसाठी","D) फक्त मुलींसाठी"],ans:"B",exp:"'ग्रामीण भागातील हुशार मुलांसाठी.'"},
      {q:"JNVST परीक्षेत एकूण किती प्रश्न?",opts:["A) 60","B) 70","C) 80","D) 100"],ans:"C",exp:"'एकूण 80 प्रश्न.'"},
      {q:"मानसिक क्षमता चाचणीत किती प्रश्न?",opts:["A) 20","B) 30","C) 40","D) 50"],ans:"C",exp:"'मानसिक क्षमता चाचणी (40 प्रश्न).'"},
      {q:"परीक्षेसाठी किती वेळ?",opts:["A) 1 तास","B) 1.5 तास","C) 2 तास","D) 3 तास"],ans:"C",exp:"'2 तासांचा वेळ.'"},
      {q:"चुकीच्या उत्तराबद्दल काय?",opts:["A) 1 गुण कापला जातो","B) 0.5 गुण कापला जातो","C) गुण कापले जात नाहीत","D) प्रश्न रद्द"],ans:"C",exp:"'चुकीच्या उत्तरासाठी गुण कापले जात नाहीत.'"}
    ]},
  {id:"p5",passage:`महाराष्ट्र हे भारताच्या पश्चिमेस असलेले एक सुंदर राज्य आहे. मुंबई ही महाराष्ट्राची राजधानी आहे. सह्याद्री पर्वतरांग महाराष्ट्राच्या पश्चिमेस आहे. कृष्णा, गोदावरी, भीमा आणि तापी या महाराष्ट्रातील प्रमुख नद्या आहेत. छत्रपती शिवाजी महाराज हे महाराष्ट्राचे महान राजे होते. मराठी ही महाराष्ट्राची अधिकृत राज्यभाषा आहे.`,
    questions:[
      {q:"महाराष्ट्र भारताच्या कोणत्या दिशेस?",opts:["A) पूर्व","B) उत्तर","C) पश्चिम","D) दक्षिण"],ans:"C",exp:"'भारताच्या पश्चिमेस.'"},
      {q:"महाराष्ट्राची राजधानी?",opts:["A) पुणे","B) नागपूर","C) औरंगाबाद","D) मुंबई"],ans:"D",exp:"'मुंबई ही महाराष्ट्राची राजधानी.'"},
      {q:"सह्याद्री कुठे आहे?",opts:["A) उत्तरेस","B) पूर्वेस","C) दक्षिणेस","D) पश्चिमेस"],ans:"D",exp:"'महाराष्ट्राच्या पश्चिमेस.'"},
      {q:"खालीलपैकी महाराष्ट्रातील नदी नाही?",opts:["A) कृष्णा","B) गोदावरी","C) गंगा","D) भीमा"],ans:"C",exp:"गंगा महाराष्ट्रातील नाही."},
      {q:"महाराष्ट्राची राज्यभाषा?",opts:["A) हिंदी","B) इंग्रजी","C) मराठी","D) गुजराती"],ans:"C",exp:"'मराठी ही अधिकृत राज्यभाषा.'"}
    ]},
  {id:"p6",passage:`भारतातील शेतकरी हा देशाचा अन्नदाता आहे. तो कडक उन्हात, थंडीत आणि पावसात अखंड काम करतो. गहू, तांदूळ, कडधान्ये, भाजीपाला आणि फळे पिकवून तो सर्वांची भूक भागवतो. परंतु बऱ्याचदा निसर्गाच्या लहरीपणामुळे त्याला नुकसान सहन करावे लागते. आपण शेतकऱ्याचा आदर केला पाहिजे कारण त्याच्याशिवाय आपले जीवन अशक्य आहे.`,
    questions:[
      {q:"शेतकऱ्याला 'अन्नदाता' का म्हणतात?",opts:["A) तो पैसे देतो","B) तो अन्न पिकवतो","C) तो शिकवतो","D) तो पाणी देतो"],ans:"B",exp:"शेतकरी धान्य, भाजीपाला पिकवतो."},
      {q:"शेतकरी कोणत्या परिस्थितीत काम करतो?",opts:["A) फक्त पावसाळ्यात","B) फक्त उन्हाळ्यात","C) उन्हात, थंडीत, पावसात","D) फक्त सकाळी"],ans:"C",exp:"'कडक उन्हात, थंडीत आणि पावसात.'"},
      {q:"शेतकऱ्याला नुकसान कशामुळे?",opts:["A) चोरीमुळे","B) निसर्गाच्या लहरीपणामुळे","C) बाजारामुळे","D) सरकारमुळे"],ans:"B",exp:"'निसर्गाच्या लहरीपणामुळे.'"},
      {q:"'लहरीपणा' म्हणजे?",opts:["A) स्थिर राहणे","B) अनिश्चितता","C) वेगाने जाणे","D) शांत असणे"],ans:"B",exp:"लहरीपणा = अनिश्चितता."},
      {q:"उताऱ्याचा संदेश?",opts:["A) शेती सोडावी","B) शहरात राहावे","C) शेतकऱ्याचा आदर करावा","D) सरकारी नोकरी करावी"],ans:"C",exp:"'शेतकऱ्याचा आदर केला पाहिजे.'"}
    ]},
  {id:"p7",passage:`व्यायाम हे आरोग्याचे रहस्य आहे. रोज सकाळी व्यायाम केल्याने शरीर तंदुरुस्त राहते. धावणे, पोहणे, सायकल चालवणे, योगासने — हे सर्व व्यायामाचे प्रकार आहेत. व्यायाम केल्याने रोगप्रतिकारशक्ती वाढते आणि मन प्रसन्न राहते. मैदानी खेळ मुलांच्या सर्वांगीण विकासासाठी आवश्यक आहेत. म्हणून दररोज किमान 30 मिनिटे व्यायाम केला पाहिजे.`,
    questions:[
      {q:"व्यायाम हे कशाचे रहस्य?",opts:["A) संपत्तीचे","B) आरोग्याचे","C) यशाचे","D) शिक्षणाचे"],ans:"B",exp:"'व्यायाम हे आरोग्याचे रहस्य.'"},
      {q:"खालीलपैकी व्यायामाचा प्रकार नाही?",opts:["A) धावणे","B) पोहणे","C) झोपणे","D) योगासने"],ans:"C",exp:"उताऱ्यात झोपण्याचा उल्लेख नाही."},
      {q:"व्यायामामुळे काय वाढते?",opts:["A) वजन","B) उंची","C) रोगप्रतिकारशक्ती","D) झोप"],ans:"C",exp:"'रोगप्रतिकारशक्ती वाढते.'"},
      {q:"मैदानी खेळ कशासाठी?",opts:["A) परीक्षेसाठी","B) पैशांसाठी","C) सर्वांगीण विकासासाठी","D) घरासाठी"],ans:"C",exp:"'मुलांच्या सर्वांगीण विकासासाठी.'"},
      {q:"दररोज किमान किती वेळ व्यायाम?",opts:["A) 10 मिनिटे","B) 20 मिनिटे","C) 30 मिनिटे","D) 1 तास"],ans:"C",exp:"'किमान 30 मिनिटे.'"}
    ]},
  {id:"p8",passage:`आपला भारत देश कृषीप्रधान देश आहे. येथे बहुतांश लोक शेती करतात. शेतकरी कठोर परिश्रम करून आपल्यासाठी धान्य पिकवतो. नैसर्गिक संसाधनांचा योग्य वापर करणे आवश्यक आहे. पाणी, माती आणि जंगले ही आपली मौल्यवान संपत्ती आहे. पुढील पिढ्यांसाठी ही संसाधने जपणे हे आपले कर्तव्य आहे.`,
    questions:[
      {q:"भारत कशाप्रकारचा देश?",opts:["A) औद्योगिक","B) कृषीप्रधान","C) व्यापारी","D) शैक्षणिक"],ans:"B",exp:"'भारत देश कृषीप्रधान.'"},
      {q:"नैसर्गिक संसाधनांचा कसा वापर?",opts:["A) जास्त","B) कमी","C) योग्य","D) चुकीचा"],ans:"C",exp:"'नैसर्गिक संसाधनांचा योग्य वापर आवश्यक.'"},
      {q:"मौल्यवान संसाधने कोणती?",opts:["A) पैसा, दागिने","B) पाणी, माती, जंगले","C) इमारती, रस्ते","D) गाड्या, विमाने"],ans:"B",exp:"'पाणी, माती आणि जंगले.'"},
      {q:"संसाधने जपणे कोणाचे कर्तव्य?",opts:["A) फक्त सरकारचे","B) फक्त शेतकऱ्यांचे","C) सर्वांचे","D) कोणाचेच नाही"],ans:"C",exp:"'हे आपले कर्तव्य आहे.'"},
      {q:"संसाधने कोणासाठी जपायची?",opts:["A) स्वतःसाठी","B) पुढील पिढ्यांसाठी","C) परदेशासाठी","D) सरकारसाठी"],ans:"B",exp:"'पुढील पिढ्यांसाठी.'"}
    ]},
];

function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function pick(a,n){return shuffle(a).slice(0,Math.min(n,a.length));}

function getLangQs(numP){
  return shuffle(PASSAGES).slice(0,numP).flatMap(p=>
    p.questions.map(q=>({...q,
      q:`📖 उतारा वाचा:\n"${p.passage}"\n\nप्रश्न: ${q.q}`,
      section:'Language'})));
}

function getBalancedMAT(n){
  // Pick proportionally from all 5 bhags like real exam
  const perBhag=Math.max(1,Math.floor(n/5));
  const result=[];
  [B1,B2,B3,B4,B5].forEach(b=>result.push(...pick(b,perBhag)));
  return shuffle(result).slice(0,n);
}

export default function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  const{prompt,count}=req.body||{};
  if(!prompt||!count) return res.status(400).json({error:'Missing prompt or count'});
  const n=parseInt(count);
  let questions;
  if(n>=60||prompt.includes('Full Mock')){
    const mat=getBalancedMAT(40).map(q=>({...q,section:'Mental Ability'}));
    const arith=pick(ARITH,20).map(q=>({...q,section:'Arithmetic'}));
    const lang=getLangQs(4);
    questions=[...mat,...arith,...lang];
  } else if(n===20||prompt.includes('Daily')||prompt.includes('daily')){
    const mat=getBalancedMAT(8).map(q=>({...q,section:'Mental Ability'}));
    const arith=pick(ARITH,6).map(q=>({...q,section:'Arithmetic'}));
    const lang=getLangQs(1).slice(0,6);
    questions=[...mat,...arith,...lang];
  } else if(prompt.includes('Arithmetic')||prompt.includes('अंकगणित')||prompt.includes('arith')){
    questions=pick(ARITH,n);
  } else if(prompt.includes('Language')||prompt.includes('भाषा')||prompt.includes('lang')||prompt.includes('Marathi')||prompt.includes('comprehension')){
    questions=getLangQs(Math.ceil(n/5)).slice(0,n);
  } else {
    questions=getBalancedMAT(n).map(q=>({...q,section:'Mental Ability'}));
  }
  return res.status(200).json({questions});
}
