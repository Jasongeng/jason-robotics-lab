'use strict';
const projects = {
  rack: {
    category: 'DIGITAL TWIN', title: '仓储货架数字孪生',
    summary: '围绕托盘货架，把方案中的列、层、规格与零件对应起来，让同一份输入服务于建模和后续统计。',
    sections: [['参数如何流动', '由 Plan 组织方案，机型参数描述货架的配置。建模和统计需要共用规格定义，才能在调整层数、背拉或横梁时追溯数量变化。'], ['正在推进', '已将 Excel 公式解析为 JSON。下一步是连接 C# 计算、零件单重与材料工艺价格，让成本表里的每一行都能追溯到对应规格。']]
  },
  cad: {
    category: 'CAD AUTOMATION', title: 'CAD 自动出图',
    summary: '把重复的工程制图工作拆成程序可以处理的步骤，探索从三维几何生成安装图和零件详图。',
    sections: [['开发方法', '通过 AutoCAD .NET API 操作图元和图层，将几何计算与 CAD 文档写入分开，便于单独验证投影结果。'], ['几何内核实验', '正在评估 C# 调用 OCCT 的路径，用简单零件研究消隐与视图生成。卡片上的法兰图用于说明视图之间的关系。']]
  },
  robot: {
    category: 'ROBOTICS', title: '桌面机械臂实验',
    summary: '用手头的步进电机和 STM32F103C8T6 搭建桌面运动控制实验，逐步连接机械结构、控制程序和仿真模型。',
    sections: [['起点', '现有硬件包括四个步进电机和一块 STM32 控制板。第一阶段聚焦单轴运动，记录指令、运动方向与实际转角的对应关系。'], ['后续验证', '在单轴验证后，再推进多关节联动、末端位姿计算和仿真对照。首页的工业机械臂是独立制作的展示模型。']]
  }
};
const dialog = document.querySelector('#detail');
for (const card of document.querySelectorAll('[data-project]')) {
  card.addEventListener('click', () => {
    const project = projects[card.dataset.project];
    document.querySelector('#detail-category').textContent = project.category;
    document.querySelector('#detail-title').textContent = project.title;
    document.querySelector('#detail-summary').textContent = project.summary;
    const body = document.querySelector('#detail-body');
    body.replaceChildren();
    for (const [title, copy] of project.sections) {
      const h = document.createElement('h3'), p = document.createElement('p');
      h.textContent = title; p.textContent = copy; body.append(h, p);
    }
    dialog.showModal();
  });
}
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const r = dialog.getBoundingClientRect();
  if (event.target===dialog && (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)) dialog.close();
});
for (const button of document.querySelectorAll('[data-view]')) {
  button.addEventListener('click', () => {
    document.querySelector('#robot').src = './assets/' + button.dataset.view + '.png';
    document.querySelectorAll('[data-view]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
}
function drawCad() {
  const c = document.querySelector('#cad').getContext('2d');
  const line = (pts, color='#b9d2d8', width=1.65, fill=null) => {
    c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill();} c.strokeStyle=color;c.lineWidth=width;c.stroke();
  };
  const ring = (x,y,rx,ry,color='#c2d7dc',fill=null,width=1.7) => {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(fill){c.fillStyle=fill;c.fill();}c.lineWidth=width;c.strokeStyle=color;c.stroke();
  };
  const note=(t,x,y)=>{c.font='14px Consolas,monospace';c.fillStyle='#a2bfc5';c.fillText(t,x,y)};
  for(let x=0;x<760;x+=26)line([[x,0],[x,390]],'#a8c2c91a',1);
  for(let y=0;y<390;y+=26)line([[0,y],[760,y]],'#a8c2c91a',1);
  function barrel(x,y,rx,ry,height){
    ring(x,y+height,rx,ry,'#b9d2d8','#284451');
    c.fillStyle='#2b4957';c.fillRect(x-rx,y,rx*2,height);
    for(const s of [-1,1])line([[x+s*rx,y],[x+s*rx,y+height]]);
    ring(x,y,rx,ry,'#d6e4e7','#314f5c',2.2);
  }
  barrel(277,227,159,66,31);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;ring(277+Math.cos(a)*124,227+Math.sin(a)*49,10,4.5,'#acc7ce','#243e4a');}
  barrel(277,194,88,37,26);barrel(277,155,74,31,40);
  ring(277,155,46,19,'#d0dfe3','#253d49');ring(277,163,27,10,'#6f929d');
  c.setLineDash([10,6,2,6]);line([[75,242],[458,200]],'#7fa4ac');line([[277,97],[277,313]],'#7fa4ac');c.setLineDash([]);
  for(const r of [61,39,27,17])ring(574,125,r,r,'#afc8ce',null,1.3);
  for(let i=0;i<8;i++){let a=i*Math.PI/4;ring(574+48*Math.cos(a),125+48*Math.sin(a),4.6,4.6);}
  c.setLineDash([9,4,2,4]);line([[489,125],[657,125]],'#6f929d',1);line([[574,45],[574,197]],'#6f929d',1);c.setLineDash([]);
  line([[512,272],[512,255],[546,255],[546,232],[601,232],[601,255],[635,255],[635,272],[512,272]]);
  line([[508,283],[508,310]],'#82a5ae',1);line([[639,283],[639,310]],'#82a5ae',1);line([[509,302],[639,302]],'#82a5ae',1);
  note('⌀ 80',554,328);line([[391,204],[431,168],[472,168]],'#b8a77d',1.4);note('A',452,160);
}
function drawBoard(){
  const c=document.querySelector('#pcb').getContext('2d');
  const project=(x,y,z)=>[373+1.03*x-.72*y,221+.29*x+.56*y-z];
  function shape(points,fill,stroke=null,width=1){
    c.beginPath();points.forEach((p,i)=>{let [x,y]=project(...p);i?c.lineTo(x,y):c.moveTo(x,y)});
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  const cuboid=(x,y,z,w,d,h,top,front,side)=>{
    shape([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],front);
    shape([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],side);
    shape([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top);
  };
  for(let x=-230;x<260;x+=20)for(let y=-130;y<150;y+=20){let [u,v]=project(x,y,0);c.fillStyle='#acaa9a70';c.fillRect(u,v,1.5,1.5);}
  c.save();c.filter='blur(11px)';shape([[-165,-75,-15],[178,-75,-15],[178,86,-15],[-165,86,-15]],'#6e6b5a55');c.restore();
  cuboid(-177,-77,0,354,154,7,'#386d64','#234e4b','#173c38');
  for(let i=0;i<11;i++){
    let x=-143+i*24;shape([[x,-58,7],[x,-43,7],[x+14,-29,7],[x+21,-29,7]],null,'#84a48a',1.4);
    shape([[x,58,7],[x,45,7],[x-12,33,7],[x-12,27,7]],null,'#98a988',1.4);
  }
  for(const y of [-68,52]){
    cuboid(-151,y,7,300,15,8,'#2b3533','#202826','#171f1e');
    for(let i=0;i<20;i++)cuboid(-145+i*15,y+4,15,4.3,4.3,14,'#e2c69b','#b79464','#826c51');
  }
  for(let i=0;i<12;i++){
    let k=-34+i*6;
    for(let side of [-1,1]){
      cuboid(k,side*38-4,7,2.7,9,3,'#d3d5bf','#798780','#697571');
      cuboid(side*39-4,k,7,9,2.7,3,'#d3d5bf','#798780','#697571');
    }
  }
  cuboid(-38,-38,9,76,76,6,'#283937','#182622','#1e2c28');
  c.save();let [cx,cy]=project(-24,-1,16);c.translate(cx,cy);c.transform(1,.28,-.64,.55,0,0);c.fillStyle='#a1afa5';c.font='bold 12px Consolas';c.fillText('STM32',0,0);c.restore();
  cuboid(-187,-30,7,49,60,23,'#d1d0bc','#939d98','#687a74');
  cuboid(-105,-20,7,42,16,8,'#c4c9b8','#88928a','#79847c');
  for(let i=0;i<7;i++)for(let j=0;j<2;j++){
    let x=56+i*10,y=-26+j*18;cuboid(x,y,7,6,11,4,'#c7ba9a','#9c917b','#6a705f')
  }
  cuboid(112,15,7,24,22,6,'#acb3a8','#728278','#6e7b75');cuboid(118,21,13,12,10,3,'#293833','#24312b','#192820');
}
drawCad();drawBoard();