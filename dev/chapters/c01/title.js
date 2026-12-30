function scTitle(){seed=7;const g=new THREE.Group();g.add(sky('#46609c','#ffd2a0','#4a6474'));lights(g,{hs:'#ffe8d0',hg:'#3a4a52',hi:.62,sc:'#ffc888',si:1.0,sp:[-7,5,2],sr:9});
 const sun=new THREE.Mesh(new THREE.SphereGeometry(5,20,14),new THREE.MeshBasicMaterial({color:'#fff0b8',fog:false}));sun.position.set(-9,8,-92);g.add(sun);const w=mizuK(150,110,0,0,-44);w.userData.iro('#35566c','#6e8ca0','#e8bc98','#fff0d4',.5,-1.4);g.add(w);
 okaRow(g,6,-74,-62,-44,44,'#5e6a78');const fl=new THREE.PointLight('#ffe8cc',.55,16);fl.position.set(-1.5,3.4,5.5);g.add(fl);
 const A=kogi9({k:0,cr:1,sail:1});place(A,.95,-.2,-5.6,Math.PI-.5,1.15);g.add(A);const a=awa5();place(a,.95,.02,-5.6,Math.PI-.5,1.15);g.add(a);
 const B=[];for(const [x,z,s,k] of [[-4.0,-12,1.5,1],[5.6,-14.5,1.45,2],[-1.4,-19,1.35,0],[6.4,-19,1.3,1],[-7.6,-20,1.25,2]]){const b=ryusen(k,1);place(b,x,-.05,z,Math.PI-.5,s);b.userData.b=x;g.add(b);B.push(b);}
 return {g,fog:['#e6c4a4',18,100],cam:[.1,1.35,-2.4,-.6,1.5,8.6],update(t){kogu9(A,t);A.position.y=-.2+Math.sin(t*.95)*.05;A.rotation.z=Math.sin(t)*.03;B.forEach(b=>{b.position.y=-.05+Math.sin(t*1.1+b.userData.b)*.05;b.rotation.z=Math.sin(t*.9+b.userData.b)*.04;});}};}
