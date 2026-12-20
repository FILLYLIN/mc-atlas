// Original pixel lettering and small navigation glyphs. Scenes are in-game photos.
(() => {
  const type = {
    M:['110000011','111000111','111101111','110111011','110010011','110000011','110000011','110000011','110000011'],
    i:['11','11','00','11','11','11','11','11','11'],
    n:['000000','000000','110110','111111','110011','110011','110011','110011','110011'],
    e:['000000','000000','011110','110011','110011','111111','110000','110011','011110'],
    c:['000000','000000','011110','110011','110000','110000','110000','110011','011110'],
    r:['00000','00000','11011','11111','11100','11000','11000','11000','11000'],
    a:['000000','000000','011110','000011','011111','110011','110011','110011','011111'],
    f:['00111','01111','01100','11111','11111','01100','01100','01100','01100'],
    t:['00100','01100','11111','11111','01100','01100','01100','01111','00111']
  };
  const sprite=(rows,colors,width=16)=>`<svg aria-hidden="true" viewBox="0 0 ${width} ${rows.length}" shape-rendering="crispEdges">${Object.entries(colors).map(([key,fill])=>{
    let path='';
    rows.forEach((row,y)=>[...row].forEach((x,i)=>{if(x===key)path+='M'+i+' '+y+'h1v1h-1z'}));
    return `<path fill="${fill}" d="${path}"/>`;
  }).join('')}</svg>`;
  const head=document.querySelector('.pixel-title');
  const rows=type.M.map((_,i)=>[...head.textContent].map(c=>type[c][i]).join('0'));
  head.innerHTML+='<span>'+sprite(rows,{1:'currentColor'},rows[0].length)+'</span>';
  const icons={
    pick:[['.......aaaa....','.....aabbbba.aa','....abcddddbabe','.....aaabbdbbea','........aabbba.','.........aebdba','........aefaaba','.......aefa.abda','......aefa..abda','.....aefa....aba','....aefa.....aba','...aefa.......a.','..aefa..........','.aefa...........','aefa............','.aa.............'],['#113233','#2cc8bd','#fff','#83fff0','#dba25e','#886142']],
    book:[['........aa......','......aabbba....','....aaccbbbba...','..aaccbbbbbbba..','.accbbbdfbbbbbba','acbbbbbffdbbbba.','abbbbdddfbbbaea.','aabbbbdfbbaeeea.','acabbbbbeeeegba.','agcaabeeeegbbaa.','.aggeeeegbbba...','..aggggbbba.....','...abbbba.......','....aaa.........'],['#432443','#ae5aa8','#ed95c9','#4dcaed','#ffe5ba','#afffff','#c6a780']],
    chest:[['................','......aaaa......','....aabbbbaa....','..aabbccbbbbaa..','aabbccbbbbbbddaa','acabbbbbbbdddfda','acddbbbbddafffda','aaecddddaaffffaa','adacedgabfffaada','acdaeehaaaaaddda','acccdehaffedddda','.adcccdaffeddda.','..aadccaffedaa..','....aadaffaa....','......aaaa......','................'],['#351f19','#ed9a36','#ffca57','#ab5e24','#945027','#663714','#fff','#b3c5d5']],
    potion:[['......aaaaa.....','......abcca.....','.....addddda....','.....aefeefa....','......afefa.....','......afefa.....','.....afeeefa....','....afeeeeefa...','...afeeegggefa..','..afeggggghhffa.','..adgdggghhhhfa.','..afdggghhhihfa.','..afgghhhhiiifa.','...afhhiiiiffa..','....afffffffa...','.....aaaaaaa....'],['#31294d','#ffc372','#bd703e','#fff','#574969','#cabaff','#ff8af7','#e243da','#9626b1']]
  };
  for(const el of document.querySelectorAll('[data-item]')){
    const [grid,colors]=icons[el.dataset.item];
    el.innerHTML=sprite(grid,Object.fromEntries(colors.map((v,i)=>[String.fromCharCode(97+i),v])));
  }
})();
