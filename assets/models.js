// Small, deterministic models. Each assumption is displayed alongside the chart.
window.MC_MODELS = {
  pulse(delay,width){
    const start=2*delay;
    const end=start+Math.max(start,width);
    return {start,end,dark:end+4};
  },
  piston(size,t){
    if(size>12)return {state:'blocked',progress:0,stored:null};
    return {state:t===0?'waiting':t<3?'moving':'stone',progress:Math.min(1,t/2),stored:t===1 ? 0 : t===2 ? 0.5 : null};
  },
  armor(damage,armor,toughness,bypass){
    const factor=2+toughness/4;
    const effective=bypass?0:Math.min(20,Math.max(armor*.2,armor-damage/factor));
    const loss=damage*(1-effective/25);
    return {factor,effective,loss,health:Math.max(0,20-loss)};
  },
  water(distance,drop){
    return distance===drop?8:Math.max(0,8-(distance>drop?distance-drop:distance));
  },
  portal(x,y,z,back){
    const scale=back?8:1/8;
    return {x:Math.floor(x*scale),y,z:Math.floor(z*scale),radius:back?128:16};
  },
  blast(radius,roll,resistance,air){
    const power=radius*(.7+.6*roll);
    const available=Math.max(0,power-.225*air);
    const cost=(resistance+.3)*.3;
    return {power,available,cost,remaining:available-cost};
  }
};
