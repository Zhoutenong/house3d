(()=>{var xr=s=>Math.round((s-231)*.01387*1e3)/1e3,_r=s=>Math.round((s-185)*.01387*1e3)/1e3,Sl=s=>Math.round(s*1e3)/1e3;function Ue(s,t,e,n,i="white",r="white"){return{id:s,x1:xr(t[0]),z1:_r(t[1]),x2:xr(e[0]),z2:_r(e[1]),t:n,ca:i,cb:r}}function nn(s,t,e,n,i,r={}){let o=Eu.find(u=>u.id===t),a=o.x2-o.x1,c=o.z2-o.z1,l=Math.hypot(a,c),h=((xr(e)-o.x1)*a+(_r(n)-o.z1)*c)/l;return{id:s,wall:t,u:Sl(h),w:i,...r}}var Eu=[Ue("top",[291.5,193.5],[931.5,193.5],.24,"white","facade"),Ue("left",[240,422.5],[240,885.5],.24,"facade","sage"),Ue("v2",[291.5,193.5],[291.5,422.5],.24,"facade","mist"),Ue("h3a",[240,422.5],[291.5,422.5],.24,"white","mist"),Ue("v6",[931.5,193.5],[931.5,378.5],.24,"white","facade"),Ue("h4",[931.5,378.5],[1092.5,378.5],.24,"white","facade"),Ue("v8",[1092.5,378.5],[1092.5,653.5],.24,"white","facade"),Ue("h7",[1092.5,653.5],[1199,653.5],.24,"white","facade"),Ue("v9",[1199,653.5],[1199,885.5],.24,"blush","facade"),Ue("bottom",[240,885.5],[1199,885.5],.24,"facade","white"),Ue("h3b",[291.5,427.5],[509.5,427.5],.12,"white","mist"),Ue("v3",[395.5,422.5],[395.5,638.5],.12),Ue("h9",[240,638.5],[395.5,638.5],.12),Ue("v4",[509.5,193.5],[509.5,885.5],.12),Ue("v5",[697.5,193.5],[697.5,341.5],.12),Ue("h2",[509.5,341.5],[931.5,341.5],.12),Ue("v7",[951.5,490],[951.5,885.5],.12),Ue("h5a",[951.5,490],[1036,490],.3),Ue("h5b",[1036,496.5],[1092.5,496.5],.12),Ue("h6",[951.5,610],[1092.5,610],.12)],up=[nn("win-bedC","top",411.5,193.5,1.37,{kind:"window",sill:.9,h:1.4}),nn("win-bathB","top",620.5,193.5,.76,{kind:"window",sill:1.4,h:.7}),nn("win-kitchen","top",811,193.5,1.28,{kind:"window",sill:1.05,h:1.25}),nn("win-bathA","left",240,465.5,.76,{kind:"window",sill:1.4,h:.7}),nn("win-bedB","bottom",361.5,885.5,1.96,{kind:"window",sill:.9,h:1.4}),nn("win-living","bottom",767,885.5,4.05,{kind:"window",sill:.45,h:1.95}),nn("win-bedA","bottom",1055,885.5,1.75,{kind:"window",sill:.9,h:1.4}),nn("door-bedC","v4",509.5,381.5,.78,{kind:"door",h:2.1,swing:1,hinge:"end"}),nn("door-corridor","v4",509.5,594,.78,{kind:"door",h:2.1,swing:1,hinge:"end"}),nn("door-bathA","v3",395.5,535,.78,{kind:"door",h:2.1,swing:1,hinge:"start"}),nn("door-bathB","h2",610,341.5,.78,{kind:"door",h:2.1,swing:-1,hinge:"end"}),nn("door-entrance","h4",1034.5,378.5,.78,{kind:"door",h:2.1,swing:1,hinge:"end",entry:!0}),nn("door-bedA","v7",951.5,825.5,.78,{kind:"door",h:2.1,swing:-1,hinge:"end"}),nn("door-cloak","h5a",1000.5,490,.72,{kind:"double",h:2.1,swing:1}),nn("sliding-kitchen","h2",815,341.5,3,{kind:"sliding",h:2.2})];function xi(s,t,e,n,i){return{id:s,name:t,poly:e.map(r=>[xr(r[0]),_r(r[1])]),floor:n,label:i?[xr(i[0]),_r(i[1])]:null}}var dp=[xi("bedC","\u5367\u5BA4C",[[291.5,193.5],[509.5,193.5],[509.5,427.5],[291.5,427.5]],"oak",[395,290]),xi("bathB","\u536B\u751F\u95F4B",[[509.5,193.5],[697.5,193.5],[697.5,341.5],[509.5,341.5]],"tile-grey",[580,262]),xi("kitchen","\u53A8\u623F",[[697.5,193.5],[931.5,193.5],[931.5,341.5],[697.5,341.5]],"tile-grey",[845,262]),xi("living","\u5BA2\u5385",[[509.5,341.5],[931.5,341.5],[931.5,378.5],[1092.5,378.5],[1092.5,496.5],[951.5,496.5],[951.5,885.5],[509.5,885.5]],"marble-beige",[700,620]),xi("bathA","\u536B\u751F\u95F4A",[[240,422.5],[395.5,422.5],[395.5,638.5],[240,638.5]],"tile-grey",[320,520]),xi("bedB","\u5367\u5BA4B",[[240,638.5],[395.5,638.5],[395.5,427.5],[509.5,427.5],[509.5,885.5],[240,885.5]],"oak",[430,740]),xi("cloak","\u8863\u5E3D\u95F4",[[951.5,496.5],[1092.5,496.5],[1092.5,610],[951.5,610]],"oak",[1022,553]),xi("bedA","\u5367\u5BA4A",[[951.5,610],[1092.5,610],[1092.5,653.5],[1199,653.5],[1199,885.5],[951.5,885.5]],"oak",[1040,690])];function me(s,t,e,n,i=0,r={}){return{id:s,type:t,x:Sl(e),z:Sl(n),rot:i,y:0,...r}}var fp=[me("i-bedC","bed-double",1.977,1.17,90),me("i-artC","wall-art",.977,1.17,90),me("i-bedB","bed-double",1.27,8.079,90),me("i-artB","wall-art",.27,8.079,90),me("i-plantB","plant-large",3.606,9.279,0),me("i-bedA","bed-double",12.281,8.532,270),me("i-artA","wall-art",13.281,8.532,270),me("i-plantA","plant-large",12.95,6.97,0),me("i-toiletA","toilet",1.165,5.857,180),me("i-toiletB","toilet",6.039,.798,270),me("i-stove","stove-unit",6.844,.696,90),me("i-counter1","counter-1",6.844,1.596,90),me("i-hood","range-hood",6.794,.696,90),me("i-sink","counter-sink",7.998,.546,0),me("i-fridge","fridge",9.248,.596,0),me("i-sofa","sofa-l",8.654,5.862,0),me("i-rug","rug-rect",8.377,7.33,0),me("i-coffee","coffee-table",8.446,6.451,0),me("i-arm1","armchair",8.1,8.114,180),me("i-arm2","armchair",8.95,8.114,180),me("i-side1","side-table",7.08,4.55,0),me("i-side1p","plant-small",7.08,4.55,0,{y:.55}),me("i-side2","side-table",9.66,8.02,0),me("i-side2l","table-lamp",9.66,8.02,0,{y:.55}),me("i-flamp","floor-lamp",9.72,8.8,0),me("i-plantL","plant-large",11.5,3.95,0),me("i-artW","wall-art",3.946,7.9,90),me("i-artN","wall-art",5.26,2.253,0),me("i-wardrobe","wardrobe",10.971,5.529,180)],pp=2.8;function El(){return{version:1,meta:{name:"\u4E09\u5BA4\u4E24\u5385\u4E24\u536B",wallHeight:pp,seq:1e3},walls:JSON.parse(JSON.stringify(Eu)),openings:JSON.parse(JSON.stringify(up)),rooms:JSON.parse(JSON.stringify(dp)),items:JSON.parse(JSON.stringify(fp))}}function Tu(s){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let r of s.walls)for(let[o,a]of[[r.x1,r.z1],[r.x2,r.z2]])t=Math.min(t,o),e=Math.min(e,a),n=Math.max(n,o),i=Math.max(i,a);for(let r of s.rooms)for(let[o,a]of r.poly)t=Math.min(t,o),e=Math.min(e,a),n=Math.max(n,o),i=Math.max(i,a);return isFinite(t)?{x0:t,z0:e,x1:n,z1:i,w:n-t,d:i-e,cx:(t+n)/2,cz:(e+i)/2}:{x0:0,z0:0,x1:10,z1:10,w:10,d:10,cx:5,cz:5}}function Wi(s,t){return s.meta.seq=(s.meta.seq||1e3)+1,`${t}${s.meta.seq}`}var Au="house3d.plan.v1",Ru="house3d.view.v1",Cu=80,zo=s=>JSON.parse(JSON.stringify(s));function Pu(s){if(!s||typeof s!="object")return null;for(let t of["walls","openings","rooms","items"])if(!Array.isArray(s[t]))return null;s.meta=s.meta&&typeof s.meta=="object"?s.meta:{},typeof s.meta.wallHeight!="number"&&(s.meta.wallHeight=2.8),typeof s.meta.seq!="number"&&(s.meta.seq=1e3);for(let t of s.walls)for(let e of["x1","z1","x2","z2","t"])if(!Number.isFinite(t[e]))return null;for(let t of s.rooms){if(!Array.isArray(t.poly)||t.poly.length<3)return null;for(let e of t.poly)if(!Array.isArray(e)||!Number.isFinite(e[0])||!Number.isFinite(e[1]))return null}for(let t of s.items){for(let e of["x","z"])if(!Number.isFinite(t[e]))return null;Number.isFinite(t.rot)||(t.rot=0),Number.isFinite(t.y)||(t.y=0)}for(let t of s.openings)if(!Number.isFinite(t.u)||!Number.isFinite(t.w))return null;return s}var mp={wallMode:"cut",time:"day",labels:!0,quality:"auto",grid:!0},ko=class{constructor(){this.listeners=new Set,this.undoStack=[],this.redoStack=[],this.plan=this._load()||El(),this.view={...mp,...this._loadView()},this._timer=null}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t,e){for(let n of this.listeners)n(t,e)}_load(){try{let t=localStorage.getItem(Au);return t?Pu(JSON.parse(t)):null}catch(t){return null}}_loadView(){try{return JSON.parse(localStorage.getItem(Ru)||"{}")||{}}catch(t){return{}}}save(){try{return localStorage.setItem(Au,JSON.stringify(this.plan)),!0}catch(t){return!1}}_scheduleSave(){clearTimeout(this._timer),this._timer=setTimeout(()=>this.save(),350)}setView(t){Object.assign(this.view,t);try{localStorage.setItem(Ru,JSON.stringify(this.view))}catch(e){}this.emit("view",t)}commit(t,e=""){let n=zo(this.plan);return t(this.plan)===!1?!1:(this.undoStack.push(n),this.undoStack.length>Cu&&this.undoStack.shift(),this.redoStack.length=0,this._scheduleSave(),this.emit("plan",{reason:e}),!0)}commitFrom(t,e=""){this.undoStack.push(t),this.undoStack.length>Cu&&this.undoStack.shift(),this.redoStack.length=0,this._scheduleSave(),this.emit("plan",{reason:e,quiet:!0})}touch(t="live"){this._scheduleSave(),this.emit("plan",{reason:t,quiet:!0,live:!0})}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}undo(){return this.canUndo?(this.redoStack.push(zo(this.plan)),this.plan=this.undoStack.pop(),this._scheduleSave(),this.emit("plan",{reason:"undo"}),!0):!1}redo(){return this.canRedo?(this.undoStack.push(zo(this.plan)),this.plan=this.redoStack.pop(),this._scheduleSave(),this.emit("plan",{reason:"redo"}),!0):!1}replace(t,e="replace"){let n=Pu(zo(t));return n?(this.commit(i=>{for(let r of Object.keys(i))delete i[r];Object.assign(i,n)},e),!0):!1}reset(){return this.replace(El(),"reset")}exportJSON(){return JSON.stringify(this.plan,null,2)}importJSON(t){let e;try{e=JSON.parse(t)}catch(n){return!1}return this.replace(e,"import")}};var od=0,hh=1,ad=2;var uh=1,Oa=2,Kn=3,ci=0,ze=1,jn=2,Fe=0,Ji=1,dh=2,fh=3,ph=4,Ba=5,bn=100,cd=101,ld=102,hd=103,ud=104,cs=200,dd=201,fd=202,pd=203,ha=204,ua=205,lo=206,md=207,ho=208,gd=209,xd=210,_d=211,vd=212,yd=213,Md=214,za=0,ka=1,Ha=2,Ki=3,Va=4,Ga=5,Wa=6,Xa=7,qa=0,bd=1,wd=2,fi=0,Ya=1,$a=2,Za=3,Ja=4,Ka=5,ja=6,Qs=7;var mh=300,ls=301,hs=302,Qa=303,tc=304,uo=306,un=1e3,Ei=1001,da=1002,qe=1003,Sd=1004;var fo=1005;var kn=1006,ec=1007;var Pi=1008;var En=1009,gh=1010,xh=1011,tr=1012,nc=1013,Ii=1014,Gn=1015,Tn=1016,ic=1017,sc=1018,Di=1020,_h=35902,vh=35899,yh=1021,Mh=1022,fn=1023,ks=1026,Li=1027,rc=1028,oc=1029,bh=1030,ac=1031;var cc=1033,po=33776,mo=33777,go=33778,xo=33779,lc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,bc=37814,wc=37815,Sc=37816,Ec=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Dc=36495,Lc=36283,Uc=36284,Nc=36285,Fc=36286;var Ir=2300,fa=2301,la=2302,jl=2400,Ql=2401,th=2402;var Ed=3200,Td=3201;var _o=0,Ad=1,pi="",Ae="srgb",ji="srgb-linear",Dr="linear",ue="srgb";var Zi=7680;var eh=519,Rd=512,Cd=513,Pd=514,wh=515,Id=516,Dd=517,Ld=518,Ud=519,nh=35044;var Sh="300 es",zn=2e3,Lr=2001;var li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,Ar=Math.PI/180,Hs=180/Math.PI;function us(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Eh(s,t){return(s%t+t)%t}function gp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function xp(s,t,e){return s!==t?(e-s)/(t-s):0}function Rr(s,t,e){return(1-e)*s+e*t}function _p(s,t,e,n){return Rr(s,t,1-Math.exp(-e*n))}function vp(s,t=1){return t-Math.abs(Eh(s,t*2)-t)}function yp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Mp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wp(s,t){return s+Math.random()*(t-s)}function Sp(s){return s*(.5-Math.random())}function Ep(s){s!==void 0&&(Iu=s);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(s){return s*Ar}function Ap(s){return s*Hs}function Rp(s){return(s&s-1)===0&&s!==0}function Cp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ip(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Th={DEG2RAD:Ar,RAD2DEG:Hs,generateUUID:us,clamp:te,euclideanModulo:Eh,mapLinear:gp,inverseLerp:xp,lerp:Rr,damp:_p,pingpong:vp,smoothstep:yp,smootherstep:Mp,randInt:bp,randFloat:wp,randFloatSpread:Sp,seededRandom:Ep,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:sn,denormalize:Bs},ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a,m=c*d+l*f+h*g+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let S=Math.sqrt(y),T=Math.atan2(S,m*v);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}let _=a*v;if(c=c*p+d*_,l=l*p+f*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new I,Du=new Hn,Jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],y=i[4],_=i[7],S=i[2],T=i[5],C=i[8];return r[0]=o*x+a*v+c*S,r[3]=o*p+a*y+c*T,r[6]=o*m+a*_+c*C,r[1]=l*x+h*v+u*S,r[4]=l*p+h*y+u*T,r[7]=l*m+h*_+u*C,r[2]=d*x+f*v+g*S,r[5]=d*p+f*y+g*T,r[8]=d*m+f*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Jt;function Ah(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){let s=Ur("canvas");return s.style.display="block",s}var Lu={};function Vs(s){s in Lu||(Lu[s]=!0,console.warn(s))}function Fd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let s={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ji]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),s}var ae=Dp();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Es,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Ur("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Rl(i[o].image)):r.push(Rl(i[o]))}else r=Rl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Cl=new I,rn=class s extends li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ei,i=Ei,r=kn,o=Pi,a=fn,c=En,l=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=us(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=mh;rn.DEFAULT_ANISOTROPY=1;var ge=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(f+1)/2,S=(m+1)/2,T=(h+d)/4,C=(u+x)/4,L=(g+p)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=C/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=L/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=C/r,i=L/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new rn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Be=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Vo.subVectors(this.max,vr),Ts.subVectors(t.a,vr),As.subVectors(t.b,vr),Rs.subVectors(t.c,vr),_i.subVectors(As,Ts),vi.subVectors(Rs,As),Xi.subVectors(Ts,Rs);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Xi.z,Xi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Xi.z,0,-Xi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Xi.y,Xi.x,0];return!Pl(e,Ts,As,Rs,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Ts,As,Rs,Vo))?!1:(Go.crossVectors(_i,vi),e=[Go.x,Go.y,Go.z],Pl(e,Ts,As,Rs,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new I,new I,new I,new I,new I,new I,new I,new I],Fn=new I,Ho=new Be,Ts=new I,As=new I,Rs=new I,_i=new I,vi=new I,Xi=new I,vr=new I,Vo=new I,Go=new I,qi=new I;function Pl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qi.fromArray(s,r);let a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Np=new Be,yr=new I,Il=new I,Ti=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Il)),this.expandByPoint(yr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ii=new I,Dl=new I,Wo=new I,yi=new I,Ll=new I,Xo=new I,Ul=new I,Fr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dl.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=yi.dot(this.direction),c=-yi.dot(Wo),l=yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Dl).addScaledVector(Wo,d),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,r){Ll.subVectors(e,t),Xo.subVectors(n,t),Ul.crossVectors(Ll,Xo);let o=this.direction.dot(Ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let c=a*this.direction.dot(Xo.crossVectors(yi,Xo));if(c<0)return null;let l=a*this.direction.dot(Ll.cross(yi));if(l<0||c+l>o)return null;let h=-a*yi.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,g,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,g,x,p)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,n){let i=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Mi.crossVectors(n,vn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Mi.crossVectors(n,vn)),Mi.normalize(),qo.crossVectors(vn,Mi),i[0]=Mi.x,i[4]=qo.x,i[8]=vn.x,i[1]=Mi.y,i[5]=qo.y,i[9]=vn.y,i[2]=Mi.z,i[6]=qo.z,i[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],y=n[7],_=n[11],S=n[15],T=i[0],C=i[4],L=i[8],M=i[12],b=i[1],R=i[5],N=i[9],O=i[13],z=i[2],G=i[6],V=i[10],j=i[14],W=i[3],tt=i[7],at=i[11],pt=i[15];return r[0]=o*T+a*b+c*z+l*W,r[4]=o*C+a*R+c*G+l*tt,r[8]=o*L+a*N+c*V+l*at,r[12]=o*M+a*O+c*j+l*pt,r[1]=h*T+u*b+d*z+f*W,r[5]=h*C+u*R+d*G+f*tt,r[9]=h*L+u*N+d*V+f*at,r[13]=h*M+u*O+d*j+f*pt,r[2]=g*T+x*b+p*z+m*W,r[6]=g*C+x*R+p*G+m*tt,r[10]=g*L+x*N+p*V+m*at,r[14]=g*M+x*O+p*j+m*pt,r[3]=v*T+y*b+_*z+S*W,r[7]=v*C+y*R+_*G+S*tt,r[11]=v*L+y*N+_*V+S*at,r[15]=v*M+y*O+_*j+S*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,y=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*m+o*u*m,S=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,T=e*v+n*y+i*_+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=v*C,t[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*m-n*d*m)*C,t[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*m+n*c*m)*C,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*C,t[4]=y*C,t[5]=(h*p*r-g*d*r+g*i*f-e*p*f-h*i*m+e*d*m)*C,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*m-e*c*m)*C,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*C,t[8]=_*C,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*m-e*u*m)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=S*C,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*p+e*u*p)*C,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*p-e*a*p)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,v=c*l,y=c*h,_=c*u,S=n.x,T=n.y,C=n.z;return i[0]=(1-(x+m))*S,i[1]=(f+_)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+m))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(g+y)*C,i[9]=(p-v)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Cs.set(i[0],i[1],i[2]).length(),o=Cs.set(i[4],i[5],i[6]).length(),a=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],On.copy(this);let l=1/r,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new I,On=new ce,Fp=new I(0,0,0),Op=new I(1,1,1),Mi=new I,qo=new I,vn=new I,Fu=new ce,Ou=new Hn,dn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Bu=new I,Ps=new Hn,si=new ce,Yo=new I,Mr=new I,zp=new I,kp=new Hn,zu=new I(1,0,0),ku=new I(0,1,0),Hu=new I(0,0,1),Vu={type:"added"},Hp={type:"removed"},Is={type:"childadded",child:null},Nl={type:"childremoved",child:null},We=class s extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new dn,n=new Hn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Mr,Yo,this.up):si.lookAt(Yo,Mr,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(si),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new I(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new I,ri=new I,Fl=new I,oi=new I,Ds=new I,Ls=new I,Gu=new I,Ol=new I,Bl=new I,zl=new I,kl=new ge,Hl=new ge,Vl=new ge,Si=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Bn.subVectors(t,e),i.cross(Bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Bn.subVectors(i,e),ri.subVectors(n,e),Fl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ri),c=Bn.dot(Fl),l=ri.dot(ri),h=ri.dot(Fl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return kl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(t,e,n,i){return Bn.subVectors(n,e),ri.subVectors(t,e),Bn.cross(ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ds.subVectors(i,n),Ls.subVectors(r,n),Ol.subVectors(t,n);let c=Ds.dot(Ol),l=Ls.dot(Ol);if(c<=0&&l<=0)return e.copy(n);Bl.subVectors(t,i);let h=Ds.dot(Bl),u=Ls.dot(Bl);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ds,o);zl.subVectors(t,r);let f=Ds.dot(zl),g=Ls.dot(zl);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ls,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Gu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Gu,a);let m=1/(p+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Ds,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Gl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Eh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ae.workingToColorSpace(Je.copy(this),t),Math.round(te(Je.r*255,0,255))*65536+Math.round(te(Je.g*255,0,255))*256+Math.round(te(Je.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ae){ae.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL($o);let n=Rr(bi.h,$o.h,e),i=Rr(bi.s,$o.s,e),r=Rr(bi.l,$o.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ot;Ot.NAMES=Od;var Vp=0,Vn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Ji,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jn=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new I,Zo=new ot,Gp=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nh&&(t.usage=this.usage),t}};var Or=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=0,Dn=new ce,Wl=new We,Us=new I,yn=new Be,br=new Be,Ge=new I,le=class s extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,br.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,br.max),yn.expandByPoint(Ge)):(yn.expandByPoint(br.min),yn.expandByPoint(br.max))}yn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),Ge.add(Us)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new I,c[L]=new I;let l=new I,h=new I,u=new I,d=new ot,f=new ot,g=new ot,x=new I,p=new I;function m(L,M,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(x),a[M].add(x),a[b].add(x),c[L].add(p),c[M].add(p),c[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,M=v.length;L<M;++L){let b=v[L],R=b.start,N=b.count;for(let O=R,z=R+N;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new I,_=new I,S=new I,T=new I;function C(L){S.fromBufferAttribute(i,L),T.copy(S);let M=a[L];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(T,M);let R=_.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,M=v.length;L<M;++L){let b=v[L],R=b.start,N=b.count;for(let O=R,z=R+N;O<z;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new ce,Yi=new Fr,Jo=new Ti,Xu=new I,Ko=new I,jo=new I,Qo=new I,Xl=new I,ta=new I,qu=new I,ea=new I,kt=class extends We{constructor(t=new le,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xl.fromBufferAttribute(u,t),o?ta.addScaledVector(Xl,h):ta.addScaledVector(Xl.sub(e),h))}e.add(ta)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Jo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Jo,Xu)===null||Yi.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,S=y;_<S;_+=3){let T=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);i=na(this,m,t,n,l,h,u,T,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=na(this,o,t,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,S=y;_<S;_+=3){let T=_,C=_+1,L=_+2;i=na(this,m,t,n,l,h,u,T,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,y=p+1,_=p+2;i=na(this,o,t,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Xp(s,t,e,n,i,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ci,a),c===null)return null;ea.copy(a),ea.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ea);return l<e.near||l>e.far?null:{distance:l,point:ea.clone(),object:s}}function na(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ko),s.getVertexPosition(c,jo),s.getVertexPosition(l,Qo);let h=Xp(s,t,e,n,Ko,jo,Qo,qu);if(h){let u=new I;Si.getBarycoord(qu,Ko,jo,Qo,u),i&&(h.uv=Si.getInterpolatedAttribute(i,a,c,l,u,new ot)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Si.getNormal(Ko,jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}var $e=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,p,m,v,y,_,S,T,C,L,M){let b=_/C,R=S/L,N=_/2,O=S/2,z=T/2,G=C+1,V=L+1,j=0,W=0,tt=new I;for(let at=0;at<V;at++){let pt=at*R-O;for(let Ut=0;Ut<G;Ut++){let $t=Ut*b-N;tt[x]=$t*v,tt[p]=pt*y,tt[m]=z,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[p]=0,tt[m]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Ut/C),u.push(1-at/L),j+=1}}for(let at=0;at<L;at++)for(let pt=0;pt<C;pt++){let Ut=d+pt+G*at,$t=d+pt+G*(at+1),se=d+(pt+1)+G*(at+1),ee=d+(pt+1)+G*at;c.push(Ut,$t,ee),c.push($t,se,ee),W+=6}a.addGroup(f,W,M),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=ds(s[e]);for(let i in n)t[i]=n[i]}return t}function qp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ln={clone:ds,merge:je},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new I,Yu=new ot,$u=new ot,Oe=class extends zr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,$u),e.subVectors($u,Yu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Fs=1,xa=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Oe(Ns,Fs,t,e);i.layers=this.layers,this.add(i);let r=new Oe(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let c=new Oe(Ns,Fs,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Ns,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends rn{constructor(t=[],e=ls,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new $e(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Fe});r.uniforms.tEquirect.value=e;let o=new kt(i,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=kn),new xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},_e=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var hi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ai=class extends rn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=qe,h=qe,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new ce,Zu=new ce,ia=[],Ju=new Be,Jp=new ce,wr=new kt,Sr=new Ti,Hr=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Be),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Ju.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Sr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),Zu.multiplyMatrices(n,Os),wr.matrixWorld=Zu,wr.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let c=ia[o];c.instanceId=r,c.object=this,e.push(c)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(i*this.count),i,this.count,rc,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new I,Kp=new I,jp=new Jt,hn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ql.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),i=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Ti,Qp=new ot(.5,.5),sa=new I,Ys=class{constructor(t=new hn,e=new hn,n=new hn,i=new hn,r=new hn,o=new hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-o,f-h,m-g,S-v).normalize(),i[1].setComponents(l+o,f+h,m+g,S+v).normalize(),i[2].setComponents(l+a,f+u,m+x,S+y).normalize(),i[3].setComponents(l-a,f-u,m-x,S-y).normalize(),n)i[4].setComponents(c,d,p,_).normalize(),i[5].setComponents(l-c,f-d,m-p,S-_).normalize();else if(i[4].setComponents(l-c,f-d,m-p,S-_).normalize(),e===zn)i[5].setComponents(l+c,f+d,m+p,S+_).normalize();else if(e===Lr)i[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Qp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sa.x=i.normal.x>0?t.max.x:t.min.x,sa.y=i.normal.y>0?t.max.y:t.min.y,sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ui=class extends rn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends rn{constructor(t,e,n=Ii,i,r,o,a=qe,c=qe,l,h=ks,u=1){if(h!==ks&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gr=class s extends le{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,x=i+1,p=new I,m=new I;for(let v=0;v<=g;v++){let y=0,_=0,S=0,T=0;if(v<=n){let M=v/n,b=M*Math.PI/2;_=-h-t*Math.cos(b),S=t*Math.sin(b),T=-t*Math.cos(b),y=M*u}else if(v<=n+r){let M=(v-n)/r;_=-h+M*e,S=t,T=0,y=u+M*d}else{let M=(v-n-r)/n,b=M*Math.PI/2;_=h+t*Math.sin(b),S=t*Math.cos(b),T=t*Math.sin(b),y=u+d+M*u}let C=Math.max(0,Math.min(1,y/f)),L=0;v===0?L=.5/i:v===g&&(L=-.5/i);for(let M=0;M<=i;M++){let b=M/i,R=b*Math.PI*2,N=Math.sin(R),O=Math.cos(R);m.x=-S*O,m.y=_,m.z=S*N,a.push(m.x,m.y,m.z),p.set(-S*O,T,S*N),p.normalize(),c.push(p.x,p.y,p.z),l.push(b+L,C)}if(v>0){let M=(v-1)*x;for(let b=0;b<i;b++){let R=M+b,N=M+b+1,O=v*x+b,z=v*x+b+1;o.push(R,N,O),o.push(N,z,O)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var ts=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){let _=new I,S=new I,T=0,C=(e-t)/n;for(let L=0;L<=r;L++){let M=[],b=L/r,R=b*(e-t)+t;for(let N=0;N<=i;N++){let O=N/i,z=O*c+a,G=Math.sin(z),V=Math.cos(z);S.x=R*G,S.y=-b*n+p,S.z=R*V,u.push(S.x,S.y,S.z),_.set(G,C,V).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-b),M.push(g++)}x.push(M)}for(let L=0;L<i;L++)for(let M=0;M<r;M++){let b=x[M][L],R=x[M+1][L],N=x[M+1][L+1],O=x[M][L+1];(t>0||M!==0)&&(h.push(b,R,O),T+=3),(e>0||M!==r-1)&&(h.push(R,N,O),T+=3)}l.addGroup(m,T,0),m+=T}function y(_){let S=g,T=new ot,C=new I,L=0,M=_===!0?t:e,b=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;let R=g;for(let N=0;N<=i;N++){let z=N/i*c+a,G=Math.cos(z),V=Math.sin(z);C.x=M*V,C.y=p*b,C.z=M*G,u.push(C.x,C.y,C.z),d.push(0,b,0),T.x=G*.5+.5,T.y=V*.5*b+.5,f.push(T.x,T.y),g++}for(let N=0;N<i;N++){let O=S+N,z=R+N;_===!0?h.push(z,z+1,O):h.push(z+1,z,O),L+=3}l.addGroup(m,L,_===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ot:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],o=[],a=new I,c=new ce;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$s=class extends wn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},va=class extends $s{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ra=new I,Yl=new Ch,$l=new Ch,Zl=new Ch,Zs=class extends wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ra.subVectors(i[0],i[1]).add(i[0]),l=ra);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ra.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Yl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),$l.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Zl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$l.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Yl.calc(c),$l.calc(c),Zl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function t0(s,t){let e=1-s;return e*e*t}function e0(s,t){return 2*(1-s)*s*t}function n0(s,t){return s*s*t}function Cr(s,t,e,n){return t0(s,t)+e0(s,e)+n0(s,n)}function i0(s,t){let e=1-s;return e*e*e*t}function s0(s,t){let e=1-s;return 3*e*e*s*t}function r0(s,t){return 3*(1-s)*s*s*t}function o0(s,t){return s*s*s*t}function Pr(s,t,e,n,i){return i0(s,t)+s0(s,e)+r0(s,n)+o0(s,i)}var Wr=class extends wn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends wn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y),Pr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends wn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends wn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends wn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,i.x,r.x,o.x),Cr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends wn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,i.x,r.x,o.x),Cr(t,i.y,r.y,o.y),Cr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ku(a,c.x,l.x,h.x,u.x),Ku(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Zs,CubicBezierCurve:Wr,CubicBezierCurve3:ya,EllipseCurve:$s,LineCurve:Xr,LineCurve3:Ma,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:$r}),wa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ba[i.type]().fromJSON(i))}return this}},es=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new qr(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Wr(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new $s(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Js=class extends es{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new es().fromJSON(i))}return this}};function a0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Bd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=d0(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],g=s[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zr(r,o,e,a,c,l,0),o}function Bd(s,t,e,n,i){let r;if(i===w0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ju(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ju(o/n|0,s[o],s[o+1],r);return r&&Ks(r,r.next)&&(Kr(r),r=r.next),r}function ns(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Re(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&x0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?l0(s,n,i,r):c0(s)){t.push(c.i,s.i,l.i),Kr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=h0(ns(s),t),Zr(s,t,e,n,i,r,2)):o===2&&u0(s,t,e,n,i,r):Zr(ns(s),t,e,n,i,r,1);break}}}function c0(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Tr(i,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function l0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Re(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),p=Math.max(h,u,d),m=ih(f,g,t,e,n),v=ih(x,p,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Tr(a,h,c,u,l,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Tr(a,h,c,u,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&Tr(a,h,c,u,l,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Tr(a,h,c,u,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function h0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ks(n,i)&&kd(n,e,e.next,i)&&Jr(n,i)&&Jr(i,n)&&(t.push(n.i,e.i,i.i),Kr(e),Kr(e.next),e=s=i),e=e.next}while(e!==s);return ns(e)}function u0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y0(o,a)){let c=Hd(o,a);o=ns(o,o.next),c=ns(c,c.next),Zr(o,t,e,n,i,r,0),Zr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function d0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Bd(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(v0(l))}i.sort(f0);for(let r=0;r<i.length;r++)e=p0(i[r],e);return e}function f0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function p0(s,t){let e=m0(s,t);if(!e)return t;let n=Hd(e,s);return ns(n,n.next),ns(e,e.next)}function m0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ks(s,e))return e;do{if(Ks(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&zd(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Jr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&g0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function g0(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function x0(s,t,e,n){let i=s;do i.z===0&&(i.z=ih(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_0(i)}function _0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ih(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function v0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function zd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Tr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&zd(s,t,e,n,i,r,o,a)}function y0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!M0(s,t)&&(Jr(s,t)&&Jr(t,s)&&b0(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Ks(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ks(s,t){return s.x===t.x&&s.y===t.y}function kd(s,t,e,n){let i=aa(Re(s,t,e)),r=aa(Re(s,t,n)),o=aa(Re(e,n,s)),a=aa(Re(e,n,t));return!!(i!==r&&o!==a||i===0&&oa(s,e,t)||r===0&&oa(s,n,t)||o===0&&oa(e,s,n)||a===0&&oa(e,t,n))}function oa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function aa(s){return s>0?1:s<0?-1:0}function M0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Jr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function b0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Hd(s,t){let e=sh(s.i,s.x,s.y),n=sh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ju(s,t,e,n){let i=sh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var rh=class{static triangulate(t,e,n=2){return a0(t,e,n)}},Mn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Qu(t),td(n,t);let o=t.length;e.forEach(Qu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,td(n,e[c]);let a=rh.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Qu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function td(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var jr=class s extends le{constructor(t=new Js([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:S0,y,_=!1,S,T,C,L;m&&(y=m.getSpacedPoints(h),_=!0,d=!1,S=m.computeFrenetFrames(h,!1),T=new I,C=new I,L=new I),d||(p=0,f=0,g=0,x=0);let M=a.extractPoints(l),b=M.shape,R=M.holes;if(!Mn.isClockWise(b)){b=b.reverse();for(let rt=0,et=R.length;rt<et;rt++){let Q=R[rt];Mn.isClockWise(Q)&&(R[rt]=Q.reverse())}}function O(rt){let Q=10000000000000001e-36,K=rt[0];for(let gt=1;gt<=rt.length;gt++){let ct=gt%rt.length,xt=rt[ct],Xt=xt.x-K.x,Gt=xt.y-K.y,P=Xt*Xt+Gt*Gt,w=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(K.x),Math.abs(K.y)),H=Q*w*w;if(P<=H){rt.splice(ct,1),gt--;continue}K=xt}}O(b),R.forEach(O);let z=R.length,G=b;for(let rt=0;rt<z;rt++){let et=R[rt];b=b.concat(et)}function V(rt,et,Q){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(et,Q)}let j=b.length;function W(rt,et,Q){let K,gt,ct,xt=rt.x-et.x,Xt=rt.y-et.y,Gt=Q.x-rt.x,P=Q.y-rt.y,w=xt*xt+Xt*Xt,H=xt*P-Xt*Gt;if(Math.abs(H)>Number.EPSILON){let Y=Math.sqrt(w),st=Math.sqrt(Gt*Gt+P*P),$=et.x-Xt/Y,Tt=et.y+xt/Y,dt=Q.x-P/st,Et=Q.y+Gt/st,Pt=((dt-$)*P-(Et-Tt)*Gt)/(xt*P-Xt*Gt);K=$+xt*Pt-rt.x,gt=Tt+Xt*Pt-rt.y;let ht=K*K+gt*gt;if(ht<=2)return new ot(K,gt);ct=Math.sqrt(ht/2)}else{let Y=!1;xt>Number.EPSILON?Gt>Number.EPSILON&&(Y=!0):xt<-Number.EPSILON?Gt<-Number.EPSILON&&(Y=!0):Math.sign(Xt)===Math.sign(P)&&(Y=!0),Y?(K=-Xt,gt=xt,ct=Math.sqrt(w)):(K=xt,gt=Xt,ct=Math.sqrt(w/2))}return new ot(K/ct,gt/ct)}let tt=[];for(let rt=0,et=G.length,Q=et-1,K=rt+1;rt<et;rt++,Q++,K++)Q===et&&(Q=0),K===et&&(K=0),tt[rt]=W(G[rt],G[Q],G[K]);let at=[],pt,Ut=tt.concat();for(let rt=0,et=z;rt<et;rt++){let Q=R[rt];pt=[];for(let K=0,gt=Q.length,ct=gt-1,xt=K+1;K<gt;K++,ct++,xt++)ct===gt&&(ct=0),xt===gt&&(xt=0),pt[K]=W(Q[K],Q[ct],Q[xt]);at.push(pt),Ut=Ut.concat(pt)}let $t;if(p===0)$t=Mn.triangulateShape(G,R);else{let rt=[],et=[];for(let Q=0;Q<p;Q++){let K=Q/p,gt=f*Math.cos(K*Math.PI/2),ct=g*Math.sin(K*Math.PI/2)+x;for(let xt=0,Xt=G.length;xt<Xt;xt++){let Gt=V(G[xt],tt[xt],ct);Rt(Gt.x,Gt.y,-gt),K===0&&rt.push(Gt)}for(let xt=0,Xt=z;xt<Xt;xt++){let Gt=R[xt];pt=at[xt];let P=[];for(let w=0,H=Gt.length;w<H;w++){let Y=V(Gt[w],pt[w],ct);Rt(Y.x,Y.y,-gt),K===0&&P.push(Y)}K===0&&et.push(P)}}$t=Mn.triangulateShape(rt,et)}let se=$t.length,ee=g+x;for(let rt=0;rt<j;rt++){let et=d?V(b[rt],Ut[rt],ee):b[rt];_?(C.copy(S.normals[0]).multiplyScalar(et.x),T.copy(S.binormals[0]).multiplyScalar(et.y),L.copy(y[0]).add(C).add(T),Rt(L.x,L.y,L.z)):Rt(et.x,et.y,0)}for(let rt=1;rt<=h;rt++)for(let et=0;et<j;et++){let Q=d?V(b[et],Ut[et],ee):b[et];_?(C.copy(S.normals[rt]).multiplyScalar(Q.x),T.copy(S.binormals[rt]).multiplyScalar(Q.y),L.copy(y[rt]).add(C).add(T),Rt(L.x,L.y,L.z)):Rt(Q.x,Q.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){let et=rt/p,Q=f*Math.cos(et*Math.PI/2),K=g*Math.sin(et*Math.PI/2)+x;for(let gt=0,ct=G.length;gt<ct;gt++){let xt=V(G[gt],tt[gt],K);Rt(xt.x,xt.y,u+Q)}for(let gt=0,ct=R.length;gt<ct;gt++){let xt=R[gt];pt=at[gt];for(let Xt=0,Gt=xt.length;Xt<Gt;Xt++){let P=V(xt[Xt],pt[Xt],K);_?Rt(P.x,P.y+y[h-1].y,y[h-1].x+Q):Rt(P.x,P.y,u+Q)}}}J(),nt();function J(){let rt=i.length/3;if(d){let et=0,Q=j*et;for(let K=0;K<se;K++){let gt=$t[K];St(gt[2]+Q,gt[1]+Q,gt[0]+Q)}et=h+p*2,Q=j*et;for(let K=0;K<se;K++){let gt=$t[K];St(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let et=0;et<se;et++){let Q=$t[et];St(Q[2],Q[1],Q[0])}for(let et=0;et<se;et++){let Q=$t[et];St(Q[0]+j*h,Q[1]+j*h,Q[2]+j*h)}}n.addGroup(rt,i.length/3-rt,0)}function nt(){let rt=i.length/3,et=0;Mt(G,et),et+=G.length;for(let Q=0,K=R.length;Q<K;Q++){let gt=R[Q];Mt(gt,et),et+=gt.length}n.addGroup(rt,i.length/3-rt,1)}function Mt(rt,et){let Q=rt.length;for(;--Q>=0;){let K=Q,gt=Q-1;gt<0&&(gt=rt.length-1);for(let ct=0,xt=h+p*2;ct<xt;ct++){let Xt=j*ct,Gt=j*(ct+1),P=et+K+Xt,w=et+gt+Xt,H=et+gt+Gt,Y=et+K+Gt;Qt(P,w,H,Y)}}}function Rt(rt,et,Q){c.push(rt),c.push(et),c.push(Q)}function St(rt,et,Q){de(rt),de(et),de(Q);let K=i.length/3,gt=v.generateTopUV(n,i,K-3,K-2,K-1);U(gt[0]),U(gt[1]),U(gt[2])}function Qt(rt,et,Q,K){de(rt),de(et),de(K),de(et),de(Q),de(K);let gt=i.length/3,ct=v.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);U(ct[0]),U(ct[1]),U(ct[3]),U(ct[1]),U(ct[2]),U(ct[3])}function de(rt){i.push(c[rt*3+0]),i.push(c[rt*3+1]),i.push(c[rt*3+2])}function U(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ba[i.type]().fromJSON(i)),new s(n,t.options)}},S0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(d,1-g),new ot(x,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function E0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class s extends le{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,d=new ot,f=new I,g=new I,x=new I,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let y=n+v*h*i,_=Math.sin(y),S=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*S,o.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),a.push(d.x,d.y);let C=c[3*T+0]*_,L=c[3*T+1],M=c[3*T+0]*S;l.push(C,L,M)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,S=_,T=_+t.length,C=_+t.length+1,L=_+1;r.push(S,T,L),r.push(C,L,T)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var on=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let y=v+l*m,_=v+l*(m+1),S=v+1+l*(m+1),T=v+1+l*m;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var di=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let T=S/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(T+_,1-y),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=h[m][v+1],_=h[m][v],S=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&f.push(y,_,T),(m!==n-1||c<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class s extends le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var eo=class s extends le{constructor(t=new Yr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ot,h=new I,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),m()}function p(y){h=t.getPointAt(y/e,h);let _=o.normals[y],S=o.binormals[y];for(let T=0;T<=i;T++){let C=T/i*Math.PI*2,L=Math.sin(C),M=-Math.cos(C);c.x=M*_.x+L*S.x,c.y=M*_.y+L*S.y,c.z=M*_.z+L*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let S=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),C=(i+1)*y+_,L=(i+1)*(y-1)+_;g.push(S,T,L),g.push(T,C,L)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)l.x=y/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var no=class extends Vn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},io=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var so=class extends Vn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ro=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sa=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ca(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function T0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var is=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends is{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,a=2*e-n;break;case th:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=t,c=2*n-e;break;case th:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[l+S]+y*o[c+S]+_*o[u+S];return r}},Aa=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ra=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&T0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=fa;var Ri=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ir;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Ca.prototype.ValueTypeName="color";var Pa=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="number";var Ia=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},oo=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ir;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vd=new La,Ua=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new ce,ed=new I,nd=new I,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var id=new ce,Er=new I,Kl=new I,oh=class extends Na{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),Kl.copy(n.position),Kl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kl),n.updateMatrixWorld(),i.makeTranslation(-Er.x,-Er.y,-Er.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,n.coordinateSystem,n.reversedDepth)}},rs=class extends js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},os=class extends zr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends Na{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ao=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Ph="\\[\\]\\.:\\/",A0=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",R0="[^"+Ph.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Ih),P0=/(WCOD+)?/.source.replace("WCOD",R0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),L0=new RegExp("^"+C0+P0+I0+D0+"$"),U0=["material","materials","bones","map"],ch=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ch;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var sd=new ce,co=class{constructor(t,e,n=0,i=1/0){this.ray=new Fr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(t,e=!0,n=[]){return lh(t,this,n,e),n.sort(rd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)lh(t[i],this,n,e);return n.sort(rd),n}};function rd(s,t){return s.distance-t.distance}function lh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],t,e,!0)}}function Dh(s,t,e,n){let i=N0(n);switch(e){case yh:return s*t;case rc:return s*t/i.components*i.byteLength;case oc:return s*t/i.components*i.byteLength;case bh:return s*t*2/i.components*i.byteLength;case ac:return s*t*2/i.components*i.byteLength;case Mh:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case cc:return s*t*4/i.components*i.byteLength;case po:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(s,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(s,8)*Math.max(t,8)/2;case fc:case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Ic:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(s){switch(s){case En:case gh:return{byteLength:1,components:1};case tr:case xh:case Tn:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Ii:case nc:case Gn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ff(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function V0(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Zg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ax=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:G0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:J0,batching_pars_vertex:K0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:om,clipping_planes_vertex:am,color_fragment:cm,color_pars_fragment:lm,color_pars_vertex:hm,color_vertex:um,common:dm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:_m,colorspace_fragment:vm,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:bm,envmap_pars_fragment:wm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Nm,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:km,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Km,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:vg,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Dg,specularmap_pars_fragment:Lg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Ng,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Hg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:$g,depth_frag:Zg,distanceRGBA_vert:Jg,distanceRGBA_frag:Kg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:tx,linedashed_frag:ex,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:ax,meshnormal_vert:cx,meshnormal_frag:lx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:xx,shadow_vert:_x,shadow_frag:vx,sprite_vert:yx,sprite_frag:Mx},yt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Qn={basic:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:je([yt.points,yt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:je([yt.common,yt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:je([yt.sprite,yt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:je([yt.common,yt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:je([yt.lights,yt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Qn.physical={uniforms:je([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Oc={r:0,b:0,g:0},fs=new dn,bx=new ce;function wx(s,t,e,n,i,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,S=g(y);S===null?m(a,c):S&&S.isColor&&(m(S,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===uo)?(h===void 0&&(h=new kt(new $e(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ds(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fs.copy(_.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(fs)),h.material.toneMapped=ae.getTransfer(S.colorSpace)!==ue,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new kt(new on(2,2),new Pe({name:"BackgroundMaterial",uniforms:ds(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(S.colorSpace)!==ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Oc,Rh(s)),n.buffers.color.setClear(Oc.r,Oc.g,Oc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p,dispose:v}}function Sx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,R,N,O,z){let G=!1,V=u(O,N,R);r!==V&&(r=V,l(r.object)),G=f(b,O,N,z),G&&g(b,O,N,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(b,R,N,O),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,N){let O=N.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let G=z[R.id];G===void 0&&(G={},z[R.id]=G);let V=G[O];return V===void 0&&(V=d(c()),G[O]=V),V}function d(b){let R=[],N=[],O=[];for(let z=0;z<e;z++)R[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,R,N,O){let z=r.attributes,G=R.attributes,V=0,j=N.getAttributes();for(let W in j)if(j[W].location>=0){let at=z[W],pt=G[W];if(pt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(b,R,N,O){let z={},G=R.attributes,V=0,j=N.getAttributes();for(let W in j)if(j[W].location>=0){let at=G[W];at===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));let pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),z[W]=pt,V++}r.attributes=z,r.attributesNum=V,r.index=O}function x(){let b=r.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function p(b){m(b,0)}function m(b,R){let N=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;N[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),z[b]!==R&&(s.vertexAttribDivisor(b,R),z[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==b[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function y(b,R,N,O,z,G,V){V===!0?s.vertexAttribIPointer(b,R,N,z,G):s.vertexAttribPointer(b,R,N,O,z,G)}function _(b,R,N,O){x();let z=O.attributes,G=N.getAttributes(),V=R.defaultAttributeValues;for(let j in G){let W=G[j];if(W.location>=0){let tt=z[j];if(tt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let at=tt.normalized,pt=tt.itemSize,Ut=t.get(tt);if(Ut===void 0)continue;let $t=Ut.buffer,se=Ut.type,ee=Ut.bytesPerElement,J=se===s.INT||se===s.UNSIGNED_INT||tt.gpuType===nc;if(tt.isInterleavedBufferAttribute){let nt=tt.data,Mt=nt.stride,Rt=tt.offset;if(nt.isInstancedInterleavedBuffer){for(let St=0;St<W.locationSize;St++)m(W.location+St,nt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<W.locationSize;St++)p(W.location+St);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let St=0;St<W.locationSize;St++)y(W.location+St,pt/W.locationSize,se,at,Mt*ee,(Rt+pt/W.locationSize*St)*ee,J)}else{if(tt.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,pt/W.locationSize,se,at,pt*ee,pt/W.locationSize*nt*ee,J)}}else if(V!==void 0){let at=V[j];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(W.location,at);break;case 3:s.vertexAttrib3fv(W.location,at);break;case 4:s.vertexAttrib4fv(W.location,at);break;default:s.vertexAttrib1fv(W.location,at)}}}}v()}function S(){L();for(let b in n){let R=n[b];for(let N in R){let O=R[N];for(let z in O)h(O[z].object),delete O[z];delete R[N]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let N in R){let O=R[N];for(let z in O)h(O[z].object),delete O[z];delete R[N]}delete n[b.id]}function C(b){for(let R in n){let N=n[R];if(N[b.id]===void 0)continue;let O=N[b.id];for(let z in O)h(O[z].object),delete O[z];delete N[b.id]}}function L(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Ex(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==fn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==En&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!L)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function Ax(s){let t=this,e=null,n=0,i=!1,r=!1,o=new hn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,y=v*4,_=m.clippingState||null;c.value=_,_=h(g,d,y,f);for(let S=0;S!==y;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Rx(s){let t=new WeakMap;function e(o,a){return a===Qa?o.mapping=ls:a===tc&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===tc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=4,Gd=[.125,.215,.35,.446,.526,.582],gs=20,Lh=new os,Wd=new Ot,Uh=null,Nh=0,Fh=0,Oh=!1,ms=(1+Math.sqrt(5))/2,er=1/ms,Xd=[new I(-ms,er,0),new I(ms,er,0),new I(-er,0,ms),new I(er,0,ms),new I(0,ms,-er),new I(0,ms,er),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Cx=new I,sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Cx}=r;Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uh,Nh,Fh),this._renderer.xr.enabled=Oh,t.scissorTest=!1,Bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Tn,format:fn,colorSpace:ji,depthBuffer:!1},i=qd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Px(r)),this._blurMaterial=Ix(r,t,e)}return i}_compileMaterial(t){let e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Lh)}_sceneToCubeUV(t,e,n,i,r){let c=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Jn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new kt(new $e,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Wd),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;Bc(i,_*S,y>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ls||t.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Bc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Lh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(i-r-1)%Xd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new kt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):gs;p>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gs}`);let m=[],v=0;for(let C=0;C<gs;++C){let L=C/x,M=Math.exp(-L*L/2);m.push(M),C===0?v+=M:C<p&&(v+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[i],S=3*_*(i>y-nr?i-y+nr:0),T=4*(this._cubeSize-_);Bc(e,S,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Lh)}};function Px(s){let t=[],e=[],n=[],i=s,r=s-nr+1+Gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-nr?c=Gd[o-s+nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),y=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,L=T>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(M,x*g*T),y.set(d,p*g*T);let b=[T,T,T,T,T,T];_.set(b,m*g*T)}let S=new le;S.setAttribute("position",new Ce(v,x)),S.setAttribute("uv",new Ce(y,p)),S.setAttribute("faceIndex",new Ce(_,m)),t.push(S),i>nr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qd(s,t,e){let n=new Ye(s,t,e);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ix(s,t,e){let n=new Float32Array(gs),i=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function Yd(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function $d(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function Yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qa||c===tc,h=c===ls||c===hs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new sr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new sr(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ux(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){let S=v[y+0],T=v[y+1],C=v[y+2];d.push(S,T,T,C,C,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let S=y+0,T=y+1,C=y+2;d.push(S,T,T,C,C,S)}}else return;let p=new(Ah(d)?Br:Or)(d,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Nx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ox(s,t,e){let n=new WeakMap,i=new ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*S*4*u),C=new Nr(T,_,S,u);C.type=Gn,C.needsUpdate=!0;let L=y*4;for(let b=0;b<u;b++){let R=p[b],N=m[b],O=v[b],z=_*S*4*b;for(let G=0;G<R.count;G++){let V=G*L;f===!0&&(i.fromBufferAttribute(R,G),T[z+V+0]=i.x,T[z+V+1]=i.y,T[z+V+2]=i.z,T[z+V+3]=0),g===!0&&(i.fromBufferAttribute(N,G),T[z+V+4]=i.x,T[z+V+5]=i.y,T[z+V+6]=i.z,T[z+V+7]=0),x===!0&&(i.fromBufferAttribute(O,G),T[z+V+8]=i.x,T[z+V+9]=i.y,T[z+V+10]=i.z,T[z+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new ot(_,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Bx(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var pf=new rn,Zd=new Qi(1,1),mf=new Nr,gf=new ga,xf=new kr,Jd=[],Kd=[],jd=new Float32Array(16),Qd=new Float32Array(9),tf=new Float32Array(4);function rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jd[i];if(r===void 0&&(r=new Float32Array(i),Jd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hc(s,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function zx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function Gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;tf.set(n),s.uniformMatrix2fv(this.addr,!1,tf),He(e,n)}}function Wx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Qd.set(n),s.uniformMatrix3fv(this.addr,!1,Qd),He(e,n)}}function Xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;jd.set(n),s.uniformMatrix4fv(this.addr,!1,jd),He(e,n)}}function qx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function Jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function t_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zd.compareFunction=wh,r=Zd):r=pf,e.setTexture2D(t||r,i)}function e_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gf,i)}function n_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xf,i)}function i_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mf,i)}function s_(s){switch(s){case 5126:return zx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(s,t){s.uniform1fv(this.addr,t)}function o_(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function a_(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function c_(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function l_(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function h_(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function u_(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function d_(s,t){s.uniform1iv(this.addr,t)}function f_(s,t){s.uniform2iv(this.addr,t)}function p_(s,t){s.uniform3iv(this.addr,t)}function m_(s,t){s.uniform4iv(this.addr,t)}function g_(s,t){s.uniform1uiv(this.addr,t)}function x_(s,t){s.uniform2uiv(this.addr,t)}function __(s,t){s.uniform3uiv(this.addr,t)}function v_(s,t){s.uniform4uiv(this.addr,t)}function y_(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||pf,r[o])}function M_(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gf,r[o])}function b_(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||xf,r[o])}function w_(s,t,e){let n=this.cache,i=t.length,r=Hc(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mf,r[o])}function S_(s){switch(s){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return w_}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function ef(s,t){s.seq.push(t),s.map[t.id]=t}function E_(s,t,e){let n=s.name,i=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ef(e,l===void 0?new zh(a,s,t):new kh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Hh(a),ef(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function nf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var T_=37297,A_=0;function R_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sf=new Jt;function C_(s){ae._getMatrix(sf,ae.workingColorSpace,s);let t=`mat3( ${sf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Dr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+R_(s.getShaderSource(t),a)}else return r}function P_(s,t){let e=C_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I_(s,t){let e;switch(t){case Ya:e="Linear";break;case $a:e="Reinhard";break;case Za:e="Cineon";break;case Ja:e="ACESFilmic";break;case ja:e="AgX";break;case Qs:e="Neutral";break;case Ka:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new I;function D_(){ae.getLuminanceCoefficients(zc);let s=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function U_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vo(s){return s!==""}function of(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function af(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(s){return s.replace(F_,B_)}var O_=new Map;function B_(s,t){let e=Kt[t];if(e===void 0){let n=O_.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(s){return s.replace(z_,k_)}function k_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function lf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Oa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function V_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function W_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function X_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=H_(e),l=V_(e),h=G_(e),u=W_(e),d=X_(e),f=L_(e),g=U_(r),x=i.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(p=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==fi?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,P_("linearToOutputTexel",e.outputColorSpace),D_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=Vh(o),o=of(o,e),o=af(o,e),a=Vh(a),a=of(a,e),a=af(a,e),o=cf(o),a=cf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,_=v+m+a,S=nf(i,i.VERTEX_SHADER,y),T=nf(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(S)||"",z=i.getShaderInfoLog(T)||"",G=N.trim(),V=O.trim(),j=z.trim(),W=!0,tt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,T);else{let at=rf(i,S,"vertex"),pt=rf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+at+`
`+pt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||j==="")&&(tt=!1);tt&&(R.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:p},fragmentShader:{log:j,prefix:m}})}i.deleteShader(S),i.deleteShader(T),L=new ir(i,x),M=N_(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,T_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Y_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function $_(s,t,e,n,i,r,o){let a=new Ws,c=new Gh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,R,N,O){let z=N.fog,G=O.geometry,V=M.isMeshStandardMaterial?N.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),W=j&&j.mapping===uo?j.image.height:null,tt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=at!==void 0?at.length:0,Ut=0;G.morphAttributes.position!==void 0&&(Ut=1),G.morphAttributes.normal!==void 0&&(Ut=2),G.morphAttributes.color!==void 0&&(Ut=3);let $t,se,ee,J;if(tt){let fe=Qn[tt];$t=fe.vertexShader,se=fe.fragmentShader}else $t=M.vertexShader,se=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);let nt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Rt=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Qt=!!M.map,de=!!M.matcap,U=!!j,rt=!!M.aoMap,et=!!M.lightMap,Q=!!M.bumpMap,K=!!M.normalMap,gt=!!M.displacementMap,ct=!!M.emissiveMap,xt=!!M.metalnessMap,Xt=!!M.roughnessMap,Gt=M.anisotropy>0,P=M.clearcoat>0,w=M.dispersion>0,H=M.iridescence>0,Y=M.sheen>0,st=M.transmission>0,$=Gt&&!!M.anisotropyMap,Tt=P&&!!M.clearcoatMap,dt=P&&!!M.clearcoatNormalMap,Et=P&&!!M.clearcoatRoughnessMap,Pt=H&&!!M.iridescenceMap,ht=H&&!!M.iridescenceThicknessMap,bt=Y&&!!M.sheenColorMap,Ht=Y&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,_t=!!M.specularColorMap,qt=!!M.specularIntensityMap,F=st&&!!M.transmissionMap,lt=st&&!!M.thicknessMap,mt=!!M.gradientMap,Ct=!!M.alphaMap,ut=M.alphaTest>0,it=!!M.alphaHash,Dt=!!M.extensions,Zt=fi;M.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=s.toneMapping);let Me={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:se,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&O.instanceColor!==null,instancingMorph:Rt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ji,alphaToCoverage:!!M.alphaToCoverage,map:Qt,matcap:de,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:W,aoMap:rt,lightMap:et,bumpMap:Q,normalMap:K,displacementMap:d&&gt,emissiveMap:ct,normalMapObjectSpace:K&&M.normalMapType===Ad,normalMapTangentSpace:K&&M.normalMapType===_o,metalnessMap:xt,roughnessMap:Xt,anisotropy:Gt,anisotropyMap:$,clearcoat:P,clearcoatMap:Tt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Et,dispersion:w,iridescence:H,iridescenceMap:Pt,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:Ht,specularMap:Lt,specularColorMap:_t,specularIntensityMap:qt,transmission:st,transmissionMap:F,thicknessMap:lt,gradientMap:mt,opaque:M.transparent===!1&&M.blending===Ji&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ut,alphaHash:it,combine:M.combine,mapUv:Qt&&x(M.map.channel),aoMapUv:rt&&x(M.aoMap.channel),lightMapUv:et&&x(M.lightMap.channel),bumpMapUv:Q&&x(M.bumpMap.channel),normalMapUv:K&&x(M.normalMap.channel),displacementMapUv:gt&&x(M.displacementMap.channel),emissiveMapUv:ct&&x(M.emissiveMap.channel),metalnessMapUv:xt&&x(M.metalnessMap.channel),roughnessMapUv:Xt&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:Tt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Lt&&x(M.specularMap.channel),specularColorMapUv:_t&&x(M.specularColorMap.channel),specularIntensityMapUv:qt&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:lt&&x(M.thicknessMap.channel),alphaMapUv:Ct&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(K||Gt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Qt||Ct),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Qt&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===jn,flipSided:M.side===ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],R;if(b){let N=Qn[b];R=Ln.clone(N.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let N=0,O=h.length;N<O;N++){let z=h[N];if(z.cacheKey===b){R=z,++R.usedTimes;break}}return R===void 0&&(R=new q_(s,b,M,r),h.push(R)),R}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function Z_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function J_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function uf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||J_),n.length>1&&n.sort(d||hf),i.length>1&&i.sort(d||hf)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function K_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new uf,s.set(n,[o])):i>=r.length?(o=new uf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function j_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ot};break;case"SpotLight":e={position:new I,direction:new I,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var t1=0;function e1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function n1(s){let t=new j_,e=Q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new ce,o=new ce;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,S=0,T=0,C=0;l.sort(e1);for(let M=0,b=l.length;M<b;M++){let R=l[M],N=R.color,O=R.intensity,z=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],O);C++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(O),V.distance=z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let j=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=G,_++}x++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(N).multiplyScalar(O),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=V,p++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(O),V.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=C,n.version=t1++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let y=l[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function df(s){let t=new n1(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function i1(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new df(s),t.set(i,[a])):r>=o.length?(a=new df(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o1(s,t,e){let n=new Ys,i=new ot,r=new ot,o=new ge,a=new Sa({depthPacking:Td}),c=new Ea,l={},h=e.maxTextureSize,u={[ci]:ze,[ze]:ci,[jn]:jn},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:s1,fragmentShader:r1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let m=this.type;this.render=function(T,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Fe),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==Kn&&this.type===Kn,z=m===Kn&&this.type!==Kn;for(let G=0,V=T.length;G<V;G++){let j=T[G],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let tt=W.getFrameExtents();if(i.multiply(tt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||O===!0||z===!0){let pt=this.type!==Kn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new Ye(i.x,i.y,pt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let at=W.getViewportCount();for(let pt=0;pt<at;pt++){let Ut=W.getViewport(pt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),N.viewport(o),W.updateMatrices(j,pt),n=W.getFrustum(),_(C,L,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Kn&&v(W,L),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(M,b,R)};function v(T,C){let L=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ye(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,L,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,L,f,x,null)}function y(T,C,L,M){let b=null,R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=L.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=b.uuid,O=C.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let G=z[O];G===void 0&&(G=b.clone(),z[O]=G,C.addEventListener("dispose",S)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,M===Kn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=L}return b}function _(T,C,L,M,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let O=t.update(T),z=T.material;if(Array.isArray(z)){let G=O.groups;for(let V=0,j=G.length;V<j;V++){let W=G[V],tt=z[W.materialIndex];if(tt&&tt.visible){let at=y(T,tt,M,b);T.onBeforeShadow(s,T,C,L,O,at,W),s.renderBufferDirect(L,null,O,at,T,W),T.onAfterShadow(s,T,C,L,O,at,W)}}}else if(z.visible){let G=y(T,z,M,b);T.onBeforeShadow(s,T,C,L,O,G,null),s.renderBufferDirect(L,null,O,G,T,null),T.onAfterShadow(s,T,C,L,O,G,null)}}let N=T.children;for(let O=0,z=N.length;O<z;O++)_(N[O],C,L,M,b)}function S(T){T.target.removeEventListener("dispose",S);for(let L in l){let M=l[L],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var a1={[za]:ka,[Ha]:Wa,[Va]:Xa,[Ki]:Ga,[ka]:za,[Wa]:Ha,[Xa]:Va,[Ga]:Ki};function c1(s,t){function e(){let F=!1,lt=new ge,mt=null,Ct=new ge(0,0,0,0);return{setMask:function(ut){mt!==ut&&!F&&(s.colorMask(ut,ut,ut,ut),mt=ut)},setLocked:function(ut){F=ut},setClear:function(ut,it,Dt,Zt,Me){Me===!0&&(ut*=Zt,it*=Zt,Dt*=Zt),lt.set(ut,it,Dt,Zt),Ct.equals(lt)===!1&&(s.clearColor(ut,it,Dt,Zt),Ct.copy(lt))},reset:function(){F=!1,mt=null,Ct.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,mt=null,Ct=null,ut=null;return{setReversed:function(it){if(lt!==it){let Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),lt=it;let Zt=ut;ut=null,this.setClear(Zt)}},getReversed:function(){return lt},setTest:function(it){it?nt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(it){mt!==it&&!F&&(s.depthMask(it),mt=it)},setFunc:function(it){if(lt&&(it=a1[it]),Ct!==it){switch(it){case za:s.depthFunc(s.NEVER);break;case ka:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Wa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=it}},setLocked:function(it){F=it},setClear:function(it){ut!==it&&(lt&&(it=1-it),s.clearDepth(it),ut=it)},reset:function(){F=!1,mt=null,Ct=null,ut=null,lt=!1}}}function i(){let F=!1,lt=null,mt=null,Ct=null,ut=null,it=null,Dt=null,Zt=null,Me=null;return{setTest:function(fe){F||(fe?nt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(fe){lt!==fe&&!F&&(s.stencilMask(fe),lt=fe)},setFunc:function(fe,ei,Zn){(mt!==fe||Ct!==ei||ut!==Zn)&&(s.stencilFunc(fe,ei,Zn),mt=fe,Ct=ei,ut=Zn)},setOp:function(fe,ei,Zn){(it!==fe||Dt!==ei||Zt!==Zn)&&(s.stencilOp(fe,ei,Zn),it=fe,Dt=ei,Zt=Zn)},setLocked:function(fe){F=fe},setClear:function(fe){Me!==fe&&(s.clearStencil(fe),Me=fe)},reset:function(){F=!1,lt=null,mt=null,Ct=null,ut=null,it=null,Dt=null,Zt=null,Me=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,S=null,T=null,C=new Ot(0,0,0),L=0,M=!1,b=null,R=null,N=null,O=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let tt=null,at={},pt=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),$t=new ge().fromArray(pt),se=new ge().fromArray(Ut);function ee(F,lt,mt,Ct){let ut=new Uint8Array(4),it=s.createTexture();s.bindTexture(F,it),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<mt;Dt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(lt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return it}let J={};J[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(Ki),Q(!1),K(hh),nt(s.CULL_FACE),rt(Fe);function nt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Mt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Rt(F,lt){return u[F]!==lt?(s.bindFramebuffer(F,lt),u[F]=lt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function St(F,lt){let mt=f,Ct=!1;if(F){mt=d.get(lt),mt===void 0&&(mt=[],d.set(lt,mt));let ut=F.textures;if(mt.length!==ut.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Dt=ut.length;it<Dt;it++)mt[it]=s.COLOR_ATTACHMENT0+it;mt.length=ut.length,Ct=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(mt)}function Qt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let de={[bn]:s.FUNC_ADD,[cd]:s.FUNC_SUBTRACT,[ld]:s.FUNC_REVERSE_SUBTRACT};de[hd]=s.MIN,de[ud]=s.MAX;let U={[cs]:s.ZERO,[dd]:s.ONE,[fd]:s.SRC_COLOR,[ha]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[ho]:s.DST_COLOR,[lo]:s.DST_ALPHA,[pd]:s.ONE_MINUS_SRC_COLOR,[ua]:s.ONE_MINUS_SRC_ALPHA,[gd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[_d]:s.CONSTANT_COLOR,[vd]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(F,lt,mt,Ct,ut,it,Dt,Zt,Me,fe){if(F===Fe){x===!0&&(Mt(s.BLEND),x=!1);return}if(x===!1&&(nt(s.BLEND),x=!0),F!==Ba){if(F!==p||fe!==M){if((m!==bn||_!==bn)&&(s.blendEquation(s.FUNC_ADD),m=bn,_=bn),fe)switch(F){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dh:s.blendFunc(s.ONE,s.ONE);break;case fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ph:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,S=null,T=null,C.set(0,0,0),L=0,p=F,M=fe}return}ut=ut||lt,it=it||mt,Dt=Dt||Ct,(lt!==m||ut!==_)&&(s.blendEquationSeparate(de[lt],de[ut]),m=lt,_=ut),(mt!==v||Ct!==y||it!==S||Dt!==T)&&(s.blendFuncSeparate(U[mt],U[Ct],U[it],U[Dt]),v=mt,y=Ct,S=it,T=Dt),(Zt.equals(C)===!1||Me!==L)&&(s.blendColor(Zt.r,Zt.g,Zt.b,Me),C.copy(Zt),L=Me),p=F,M=!1}function et(F,lt){F.side===jn?Mt(s.CULL_FACE):nt(s.CULL_FACE);let mt=F.side===ze;lt&&(mt=!mt),Q(mt),F.blending===Ji&&F.transparent===!1?rt(Fe):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ct=F.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function K(F){F!==od?(nt(s.CULL_FACE),F!==R&&(F===hh?s.cullFace(s.BACK):F===ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),R=F}function gt(F){F!==N&&(V&&s.lineWidth(F),N=F)}function ct(F,lt,mt){F?(nt(s.POLYGON_OFFSET_FILL),(O!==lt||z!==mt)&&(s.polygonOffset(lt,mt),O=lt,z=mt)):Mt(s.POLYGON_OFFSET_FILL)}function xt(F){F?nt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function Xt(F){F===void 0&&(F=s.TEXTURE0+G-1),tt!==F&&(s.activeTexture(F),tt=F)}function Gt(F,lt,mt){mt===void 0&&(tt===null?mt=s.TEXTURE0+G-1:mt=tt);let Ct=at[mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},at[mt]=Ct),(Ct.type!==F||Ct.texture!==lt)&&(tt!==mt&&(s.activeTexture(mt),tt=mt),s.bindTexture(F,lt||J[F]),Ct.type=F,Ct.texture=lt)}function P(){let F=at[tt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(F){$t.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function Ht(F){se.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function Lt(F,lt){let mt=l.get(lt);mt===void 0&&(mt=new WeakMap,l.set(lt,mt));let Ct=mt.get(F);Ct===void 0&&(Ct=s.getUniformBlockIndex(lt,F.name),mt.set(F,Ct))}function _t(F,lt){let Ct=l.get(lt).get(F);c.get(lt)!==Ct&&(s.uniformBlockBinding(lt,Ct,F.__bindingPointIndex),c.set(lt,Ct))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},tt=null,at={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,S=null,T=null,C=new Ot(0,0,0),L=0,M=!1,b=null,R=null,N=null,O=null,z=null,$t.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Mt,bindFramebuffer:Rt,drawBuffers:St,useProgram:Qt,setBlending:rt,setMaterial:et,setFlipSided:Q,setCullFace:K,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:xt,activeTexture:Xt,bindTexture:Gt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Pt,texImage3D:ht,updateUBOMapping:Lt,uniformBlockBinding:_t,texStorage2D:dt,texStorage3D:Et,texSubImage2D:Y,texSubImage3D:st,compressedTexSubImage2D:$,compressedTexSubImage3D:Tt,scissor:bt,viewport:Ht,reset:qt}}function l1(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function g(P,w){return f?new OffscreenCanvas(P,w):Ur("canvas")}function x(P,w,H){let Y=1,st=Gt(P);if((st.width>H||st.height>H)&&(Y=H/Math.max(st.width,st.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let $=Math.floor(Y*st.width),Tt=Math.floor(Y*st.height);u===void 0&&(u=g($,Tt));let dt=w?g($,Tt):u;return dt.width=$,dt.height=Tt,dt.getContext("2d").drawImage(P,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+Tt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,w,H,Y,st=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=w;if(w===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),w===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),w===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),w===s.RGBA){let Tt=st?Dr:ae.getTransfer(Y);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=Tt===ue?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(P,w){let H;return P?w===null||w===Ii||w===Di?H=s.DEPTH24_STENCIL8:w===Gn?H=s.DEPTH32F_STENCIL8:w===tr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===Di?H=s.DEPTH_COMPONENT24:w===Gn?H=s.DEPTH_COMPONENT32F:w===tr&&(H=s.DEPTH_COMPONENT16),H}function S(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),L(w),w.isVideoTexture&&h.delete(w)}function C(P){let w=P.target;w.removeEventListener("dispose",C),b(w)}function L(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,Y=d.get(H);if(Y){let st=Y[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(P),Object.keys(Y).length===0&&d.delete(H)}n.remove(P)}function M(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let H=P.source,Y=d.get(H);delete Y[w.__cacheKey],o.memory.textures--}function b(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let st=0;st<w.__webglFramebuffer[Y].length;st++)s.deleteFramebuffer(w.__webglFramebuffer[Y][st]);else s.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)s.deleteFramebuffer(w.__webglFramebuffer[Y]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=P.textures;for(let Y=0,st=H.length;Y<st;Y++){let $=n.get(H[Y]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(P)}let R=0;function N(){R=0}function O(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function z(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){let H=n.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function V(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){J(H,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function j(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){J(H,P,w);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function W(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){nt(H,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}let tt={[un]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},at={[qe]:s.NEAREST,[Sd]:s.NEAREST_MIPMAP_NEAREST,[fo]:s.NEAREST_MIPMAP_LINEAR,[kn]:s.LINEAR,[ec]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},pt={[Rd]:s.NEVER,[Ud]:s.ALWAYS,[Cd]:s.LESS,[wh]:s.LEQUAL,[Pd]:s.EQUAL,[Ld]:s.GEQUAL,[Id]:s.GREATER,[Dd]:s.NOTEQUAL};function Ut(P,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===ec||w.magFilter===fo||w.magFilter===Pi||w.minFilter===kn||w.minFilter===ec||w.minFilter===fo||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,tt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,tt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,tt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,at[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==fo&&w.minFilter!==Pi||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let Y=w.source,st=d.get(Y);st===void 0&&(st={},d.set(Y,st));let $=z(w);if($!==P.__cacheKey){st[$]===void 0&&(st[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[$].usedTimes++;let Tt=st[P.__cacheKey];Tt!==void 0&&(st[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(w)),P.__cacheKey=$,P.__webglTexture=st[$].texture}return H}function se(P,w,H){return Math.floor(Math.floor(P/H)/w)}function ee(P,w,H,Y){let $=P.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,H,Y,w.data);else{$.sort((ht,bt)=>ht.start-bt.start);let Tt=0;for(let ht=1;ht<$.length;ht++){let bt=$[Tt],Ht=$[ht],Lt=bt.start+bt.count,_t=se(Ht.start,w.width,4),qt=se(bt.start,w.width,4);Ht.start<=Lt+1&&_t===qt&&se(Ht.start+Ht.count-1,w.width,4)===_t?bt.count=Math.max(bt.count,Ht.start+Ht.count-bt.start):(++Tt,$[Tt]=Ht)}$.length=Tt+1;let dt=s.getParameter(s.UNPACK_ROW_LENGTH),Et=s.getParameter(s.UNPACK_SKIP_PIXELS),Pt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ht=0,bt=$.length;ht<bt;ht++){let Ht=$[ht],Lt=Math.floor(Ht.start/4),_t=Math.ceil(Ht.count/4),qt=Lt%w.width,F=Math.floor(Lt/w.width),lt=_t,mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,qt,F,lt,mt,H,Y,w.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,dt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function J(P,w,H){let Y=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=s.TEXTURE_3D);let st=$t(P,w),$=w.source;e.bindTexture(Y,P.__webglTexture,s.TEXTURE0+H);let Tt=n.get($);if($.version!==Tt.__version||st===!0){e.activeTexture(s.TEXTURE0+H);let dt=ae.getPrimaries(ae.workingColorSpace),Et=w.colorSpace===pi?null:ae.getPrimaries(w.colorSpace),Pt=w.colorSpace===pi||dt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ht=x(w.image,!1,i.maxTextureSize);ht=Xt(w,ht);let bt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),Lt=y(w.internalFormat,bt,Ht,w.colorSpace,w.isVideoTexture);Ut(Y,w);let _t,qt=w.mipmaps,F=w.isVideoTexture!==!0,lt=Tt.__version===void 0||st===!0,mt=$.dataReady,Ct=S(w,ht);if(w.isDepthTexture)Lt=_(w.format===Li,w.type),lt&&(F?e.texStorage2D(s.TEXTURE_2D,1,Lt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Lt,ht.width,ht.height,0,bt,Ht,null));else if(w.isDataTexture)if(qt.length>0){F&&lt&&e.texStorage2D(s.TEXTURE_2D,Ct,Lt,qt[0].width,qt[0].height);for(let ut=0,it=qt.length;ut<it;ut++)_t=qt[ut],F?mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(s.TEXTURE_2D,ut,Lt,_t.width,_t.height,0,bt,Ht,_t.data);w.generateMipmaps=!1}else F?(lt&&e.texStorage2D(s.TEXTURE_2D,Ct,Lt,ht.width,ht.height),mt&&ee(w,ht,bt,Ht)):e.texImage2D(s.TEXTURE_2D,0,Lt,ht.width,ht.height,0,bt,Ht,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Lt,qt[0].width,qt[0].height,ht.depth);for(let ut=0,it=qt.length;ut<it;ut++)if(_t=qt[ut],w.format!==fn)if(bt!==null)if(F){if(mt)if(w.layerUpdates.size>0){let Dt=Dh(_t.width,_t.height,w.format,w.type);for(let Zt of w.layerUpdates){let Me=_t.data.subarray(Zt*Dt/_t.data.BYTES_PER_ELEMENT,(Zt+1)*Dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Zt,_t.width,_t.height,1,bt,Me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,_t.width,_t.height,ht.depth,bt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,Lt,_t.width,_t.height,ht.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,_t.width,_t.height,ht.depth,bt,Ht,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,Lt,_t.width,_t.height,ht.depth,0,bt,Ht,_t.data)}else{F&&lt&&e.texStorage2D(s.TEXTURE_2D,Ct,Lt,qt[0].width,qt[0].height);for(let ut=0,it=qt.length;ut<it;ut++)_t=qt[ut],w.format!==fn?bt!==null?F?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,Lt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(s.TEXTURE_2D,ut,Lt,_t.width,_t.height,0,bt,Ht,_t.data)}else if(w.isDataArrayTexture)if(F){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Lt,ht.width,ht.height,ht.depth),mt)if(w.layerUpdates.size>0){let ut=Dh(ht.width,ht.height,w.format,w.type);for(let it of w.layerUpdates){let Dt=ht.data.subarray(it*ut/ht.data.BYTES_PER_ELEMENT,(it+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,bt,Ht,Dt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ht,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,ht.width,ht.height,ht.depth,0,bt,Ht,ht.data);else if(w.isData3DTexture)F?(lt&&e.texStorage3D(s.TEXTURE_3D,Ct,Lt,ht.width,ht.height,ht.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ht,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,ht.width,ht.height,ht.depth,0,bt,Ht,ht.data);else if(w.isFramebufferTexture){if(lt)if(F)e.texStorage2D(s.TEXTURE_2D,Ct,Lt,ht.width,ht.height);else{let ut=ht.width,it=ht.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Lt,ut,it,0,bt,Ht,null),ut>>=1,it>>=1}}else if(qt.length>0){if(F&&lt){let ut=Gt(qt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Lt,ut.width,ut.height)}for(let ut=0,it=qt.length;ut<it;ut++)_t=qt[ut],F?mt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,bt,Ht,_t):e.texImage2D(s.TEXTURE_2D,ut,Lt,bt,Ht,_t);w.generateMipmaps=!1}else if(F){if(lt){let ut=Gt(ht);e.texStorage2D(s.TEXTURE_2D,Ct,Lt,ut.width,ut.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Ht,ht)}else e.texImage2D(s.TEXTURE_2D,0,Lt,bt,Ht,ht);p(w)&&m(Y),Tt.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function nt(P,w,H){if(w.image.length!==6)return;let Y=$t(P,w),st=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let $=n.get(st);if(st.version!==$.__version||Y===!0){e.activeTexture(s.TEXTURE0+H);let Tt=ae.getPrimaries(ae.workingColorSpace),dt=w.colorSpace===pi?null:ae.getPrimaries(w.colorSpace),Et=w.colorSpace===pi||Tt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let it=0;it<6;it++)!Pt&&!ht?bt[it]=x(w.image[it],!0,i.maxCubemapSize):bt[it]=ht?w.image[it].image:w.image[it],bt[it]=Xt(w,bt[it]);let Ht=bt[0],Lt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),qt=y(w.internalFormat,Lt,_t,w.colorSpace),F=w.isVideoTexture!==!0,lt=$.__version===void 0||Y===!0,mt=st.dataReady,Ct=S(w,Ht);Ut(s.TEXTURE_CUBE_MAP,w);let ut;if(Pt){F&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,qt,Ht.width,Ht.height);for(let it=0;it<6;it++){ut=bt[it].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){let Zt=ut[Dt];w.format!==fn?Lt!==null?F?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Lt,Zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,qt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Lt,_t,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,qt,Zt.width,Zt.height,0,Lt,_t,Zt.data)}}}else{if(ut=w.mipmaps,F&&lt){ut.length>0&&Ct++;let it=Gt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,qt,it.width,it.height)}for(let it=0;it<6;it++)if(ht){F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,bt[it].width,bt[it].height,Lt,_t,bt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,bt[it].width,bt[it].height,0,Lt,_t,bt[it].data);for(let Dt=0;Dt<ut.length;Dt++){let Me=ut[Dt].image[it].image;F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Me.width,Me.height,Lt,_t,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,qt,Me.width,Me.height,0,Lt,_t,Me.data)}}else{F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt,_t,bt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,Lt,_t,bt[it]);for(let Dt=0;Dt<ut.length;Dt++){let Zt=ut[Dt];F?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Lt,_t,Zt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,qt,Lt,_t,Zt.image[it])}}}p(w)&&m(s.TEXTURE_CUBE_MAP),$.__version=st.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Mt(P,w,H,Y,st,$){let Tt=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),Et=y(H.internalFormat,Tt,dt,H.colorSpace),Pt=n.get(w),ht=n.get(H);if(ht.__renderTarget=w,!Pt.__hasExternalTextures){let bt=Math.max(1,w.width>>$),Ht=Math.max(1,w.height>>$);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,$,Et,bt,Ht,w.depth,0,Tt,dt,null):e.texImage2D(st,$,Et,bt,Ht,0,Tt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,st,ht.__webglTexture,0,gt(w)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,st,ht.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(P,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let Y=w.depthTexture,st=Y&&Y.isDepthTexture?Y.type:null,$=_(w.stencilBuffer,st),Tt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=gt(w);ct(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,$,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,P)}else{let Y=w.textures;for(let st=0;st<Y.length;st++){let $=Y[st],Tt=r.convert($.format,$.colorSpace),dt=r.convert($.type),Et=y($.internalFormat,Tt,dt,$.colorSpace),Pt=gt(w);H&&ct(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,Et,w.width,w.height):ct(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,Et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let st=Y.__webglTexture,$=gt(w);if(w.depthTexture.format===ks)ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(w.depthTexture.format===Li)ct(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Qt(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",st)};Y.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=Y}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=P.texture.mipmaps;Y&&Y.length>0?St(w.__webglFramebuffer[0],P):St(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=s.createRenderbuffer(),Rt(w.__webglDepthbuffer[Y],P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,$)}}else{let Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Rt(w.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,w,H){let Y=n.get(P);w!==void 0&&Mt(Y.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Qt(P)}function U(P){let w=P.texture,H=n.get(P),Y=n.get(w);P.addEventListener("dispose",C);let st=P.textures,$=P.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=w.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)H.__webglFramebuffer[dt][Et]=s.createFramebuffer()}else H.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)H.__webglFramebuffer[dt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let dt=0,Et=st.length;dt<Et;dt++){let Pt=n.get(st[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){let Et=st[dt];H.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let Pt=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),bt=y(Et.internalFormat,Pt,ht,Et.colorSpace,P.isXRRenderTarget===!0),Ht=gt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,bt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)Mt(H.__webglFramebuffer[dt][Et],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Et);else Mt(H.__webglFramebuffer[dt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(w)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,Et=st.length;dt<Et;dt++){let Pt=st[dt],ht=n.get(Pt),bt=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),Ut(bt,Pt),Mt(H.__webglFramebuffer,P,Pt,s.COLOR_ATTACHMENT0+dt,bt,0),p(Pt)&&m(bt)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,Y.__webglTexture),Ut(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)Mt(H.__webglFramebuffer[Et],P,w,s.COLOR_ATTACHMENT0,dt,Et);else Mt(H.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,dt,0);p(w)&&m(dt),e.unbindTexture()}P.depthBuffer&&Qt(P)}function rt(P){let w=P.textures;for(let H=0,Y=w.length;H<Y;H++){let st=w[H];if(p(st)){let $=v(P),Tt=n.get(st).__webglTexture;e.bindTexture($,Tt),m($),e.unbindTexture()}}}let et=[],Q=[];function K(P){if(P.samples>0){if(ct(P)===!1){let w=P.textures,H=P.width,Y=P.height,st=s.COLOR_BUFFER_BIT,$=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(P),dt=w.length>1;if(dt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Et=P.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let ht=n.get(w[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,H,Y,0,0,H,Y,st,s.NEAREST),c===!0&&(et.length=0,Q.length=0,et.push(s.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(et.push($),Q.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let ht=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function gt(P){return Math.min(i.maxSamples,P.samples)}function ct(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Xt(P,w){let H=P.colorSpace,Y=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==ji&&H!==pi&&(ae.getTransfer(H)===ue?(Y!==fn||st!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Gt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=de,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ct}function h1(s,t){function e(n,i=pi){let r,o=ae.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===ic)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return s.BYTE;if(n===xh)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===nc)return s.INT;if(n===Ii)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===yh)return s.ALPHA;if(n===Mh)return s.RGB;if(n===fn)return s.RGBA;if(n===ks)return s.DEPTH_COMPONENT;if(n===Li)return s.DEPTH_STENCIL;if(n===rc)return s.RED;if(n===oc)return s.RED_INTEGER;if(n===bh)return s.RG;if(n===ac)return s.RG_INTEGER;if(n===cc)return s.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Uc||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends li{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding!="undefined",p=new Xh,m={},v=e.getContextAttributes(),y=null,_=null,S=[],T=[],C=new ot,L=null,M=new Oe;M.viewport=new ge;let b=new Oe;b.viewport=new ge;let R=[M,b],N=new Fa,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=S[J];return nt===void 0&&(nt=new Xs,S[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=S[J];return nt===void 0&&(nt=new Xs,S[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=S[J];return nt===void 0&&(nt=new Xs,S[J]=nt),nt.getHandSpace()};function G(J){let nt=T.indexOf(J.inputSource);if(nt===-1)return;let Mt=S[nt];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,l||o),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let J=0;J<S.length;J++){let nt=T[J];nt!==null&&(T[J]=null,S[J].disconnect(nt))}O=null,z=null,p.reset();for(let J in m)delete m[J];t.setRenderTarget(y),f=null,d=null,u=null,i=null,_=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?Li:ks,Rt=v.stencil?Di:Ii);let Qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ye(d.textureWidth,d.textureHeight,{format:fn,type:En,depthTexture:new Qi(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ye(f.framebufferWidth,f.framebufferHeight,{format:fn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(J){for(let nt=0;nt<J.removed.length;nt++){let Mt=J.removed[nt],Rt=T.indexOf(Mt);Rt>=0&&(T[Rt]=null,S[Rt].disconnect(Mt))}for(let nt=0;nt<J.added.length;nt++){let Mt=J.added[nt],Rt=T.indexOf(Mt);if(Rt===-1){for(let Qt=0;Qt<S.length;Qt++)if(Qt>=T.length){T.push(Mt),Rt=Qt;break}else if(T[Qt]===null){T[Qt]=Mt,Rt=Qt;break}if(Rt===-1)break}let St=S[Rt];St&&St.connect(Mt)}}let W=new I,tt=new I;function at(J,nt,Mt){W.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(Mt.matrixWorld);let Rt=W.distanceTo(tt),St=nt.projectionMatrix.elements,Qt=Mt.projectionMatrix.elements,de=St[14]/(St[10]-1),U=St[14]/(St[10]+1),rt=(St[9]+1)/St[5],et=(St[9]-1)/St[5],Q=(St[8]-1)/St[0],K=(Qt[8]+1)/Qt[0],gt=de*Q,ct=de*K,xt=Rt/(-Q+K),Xt=xt*-Q;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xt),J.translateZ(xt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),St[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Gt=de+xt,P=U+xt,w=gt-Xt,H=ct+(Rt-Xt),Y=rt*U/P*Gt,st=et*U/P*Gt;J.projectionMatrix.makePerspective(w,H,Y,st,Gt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let nt=J.near,Mt=J.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),N.near=b.near=M.near=nt,N.far=b.far=M.far=Mt,(O!==N.near||z!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,z=N.far),N.layers.mask=J.layers.mask|6,M.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Rt=J.parent,St=N.cameras;pt(N,Rt);for(let Qt=0;Qt<St.length;Qt++)pt(St[Qt],Rt);St.length===2?at(N,M,b):N.projectionMatrix.copy(M.projectionMatrix),Ut(J,N,Rt)};function Ut(J,nt,Mt){Mt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Hs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let $t=null;function se(J,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Rt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let U=0;U<Mt.length;U++){let rt=Mt[U],et=null;if(f!==null)et=f.getViewport(rt);else{let K=u.getViewSubImage(d,rt);et=K.viewport,U===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let Q=R[U];Q===void 0&&(Q=new Oe,Q.layers.enable(U),Q.viewport=new ge,R[U]=Q),Q.matrix.fromArray(rt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(rt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(et.x,et.y,et.width,et.height),U===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push(Q)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(Mt[0]);U&&U.isValid&&U.texture&&p.init(U,i.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Mt.length;U++){let rt=Mt[U].camera;if(rt){let et=m[rt];et||(et=new Vr,m[rt]=et);let Q=u.getCameraImage(rt);et.sourceTexture=Q}}}}for(let Mt=0;Mt<S.length;Mt++){let Rt=T[Mt],St=S[Mt];Rt!==null&&St!==void 0&&St.update(Rt,nt,l||o)}$t&&$t(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ee=new ff;ee.setAnimationLoop(se),this.setAnimationLoop=function(J){$t=J},this.dispose=function(){}}},ps=new dn,f1=new ce;function p1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Rh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,ps.copy(_),ps.x*=-1,ps.y*=-1,ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),p.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(ps)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m1(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(v,S);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),S=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,C=_.length;T<C;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=L.length;M<b;M++){let R=L[M];if(f(R,T,M,S)===!0){let N=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],z=0;for(let G=0;G<O.length;G++){let V=O[G],j=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+z,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,S){let T=v.value,C=y+"_"+_;if(S[C]===void 0)return typeof T=="number"||typeof T=="boolean"?S[C]=T:S[C]=T.clone(),!0;{let L=S[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return S[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(v){let y=v.uniforms,_=0,S=16;for(let C=0,L=y.length;C<L;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,R=M.length;b<R;b++){let N=M[b],O=Array.isArray(N.value)?N.value:[N.value];for(let z=0,G=O.length;z<G;z++){let V=O[z],j=x(V),W=_%S,tt=W%j.boundary,at=W+tt;_+=tt,at!==0&&S-at<j.storage&&(_+=S-at),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=j.storage}}}let T=_%S;return T>0&&(_+=S-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var kc=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ae;let T=0,C=0,L=null,M=-1,b=null,R=new ge,N=new ge,O=null,z=new Ot(0),G=0,V=e.width,j=e.height,W=1,tt=null,at=null,pt=new ge(0,0,V,j),Ut=new ge(0,0,V,j),$t=!1,se=new Ys,ee=!1,J=!1,nt=new ce,Mt=new I,Rt=new ge,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function de(){return L===null?W:1}let U=n;function rt(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let B="webgl2";if(U=rt(B,A),U===null)throw rt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,Q,K,gt,ct,xt,Xt,Gt,P,w,H,Y,st,$,Tt,dt,Et,Pt,ht,bt,Ht,Lt,_t,qt;function F(){et=new Lx(U),et.init(),Lt=new h1(U,et),Q=new Tx(U,et,t,Lt),K=new c1(U,et),Q.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),gt=new Fx(U),ct=new Z_,xt=new l1(U,et,K,ct,Q,Lt,gt),Xt=new Rx(_),Gt=new Dx(_),P=new V0(U),_t=new Sx(U,P),w=new Ux(U,P,gt,_t),H=new Bx(U,w,P,gt),ht=new Ox(U,Q,xt),dt=new Ax(ct),Y=new $_(_,Xt,Gt,et,Q,_t,dt),st=new p1(_,ct),$=new K_,Tt=new i1(et),Pt=new wx(_,Xt,Gt,K,H,f,c),Et=new o1(_,H,Q),qt=new m1(U,gt,Q,K),bt=new Ex(U,et,gt),Ht=new Nx(U,et,gt),gt.programs=Y.programs,_.capabilities=Q,_.extensions=et,_.properties=ct,_.renderLists=$,_.shadowMap=Et,_.state=K,_.info=gt}F();let lt=new qh(_,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(V,j,!1))},this.getSize=function(A){return A.set(V,j)},this.setSize=function(A,B,X=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,j=B,e.width=Math.floor(A*W),e.height=Math.floor(B*W),X===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(V*W,j*W).floor()},this.setDrawingBufferSize=function(A,B,X){V=A,j=B,W=X,e.width=Math.floor(A*X),e.height=Math.floor(B*X),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(pt)},this.setViewport=function(A,B,X,q){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,B,X,q),K.viewport(R.copy(pt).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,B,X,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,B,X,q),K.scissor(N.copy(Ut).multiplyScalar(W).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(A){K.setScissorTest($t=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,X=!0){let q=0;if(A){let k=!1;if(L!==null){let ft=L.texture.format;k=ft===cc||ft===ac||ft===oc}if(k){let ft=L.texture.type,wt=ft===En||ft===Ii||ft===tr||ft===Di||ft===ic||ft===sc,It=Pt.getClearColor(),At=Pt.getClearAlpha(),Wt=It.r,Yt=It.g,Bt=It.b;wt?(g[0]=Wt,g[1]=Yt,g[2]=Bt,g[3]=At,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Wt,x[1]=Yt,x[2]=Bt,x[3]=At,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Pt.dispose(),$.dispose(),Tt.dispose(),ct.dispose(),Xt.dispose(),Gt.dispose(),H.dispose(),_t.dispose(),qt.dispose(),Y.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Zn),lt.removeEventListener("sessionend",vu),Vi.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=gt.autoReset,B=Et.enabled,X=Et.autoUpdate,q=Et.needsUpdate,k=Et.type;F(),gt.autoReset=A,Et.enabled=B,Et.autoUpdate=X,Et.needsUpdate=q,Et.type=k}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let B=A.target;B.removeEventListener("dispose",it),Dt(B)}function Dt(A){Zt(A),ct.remove(A)}function Zt(A){let B=ct.get(A).programs;B!==void 0&&(B.forEach(function(X){Y.releaseProgram(X)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,X,q,k,ft){B===null&&(B=St);let wt=k.isMesh&&k.matrixWorld.determinant()<0,It=rp(A,B,X,q,k);K.setMaterial(q,wt);let At=X.index,Wt=1;if(q.wireframe===!0){if(At=w.getWireframeAttribute(X),At===void 0)return;Wt=2}let Yt=X.drawRange,Bt=X.attributes.position,re=Yt.start*Wt,xe=(Yt.start+Yt.count)*Wt;ft!==null&&(re=Math.max(re,ft.start*Wt),xe=Math.min(xe,(ft.start+ft.count)*Wt)),At!==null?(re=Math.max(re,0),xe=Math.min(xe,At.count)):Bt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Bt.count));let Ie=xe-re;if(Ie<0||Ie===1/0)return;_t.setup(k,q,It,X,At);let be,ye=bt;if(At!==null&&(be=P.get(At),ye=Ht,ye.setIndex(be)),k.isMesh)q.wireframe===!0?(K.setLineWidth(q.wireframeLinewidth*de()),ye.setMode(U.LINES)):ye.setMode(U.TRIANGLES);else if(k.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),K.setLineWidth(zt*de()),k.isLineSegments?ye.setMode(U.LINES):k.isLineLoop?ye.setMode(U.LINE_LOOP):ye.setMode(U.LINE_STRIP)}else k.isPoints?ye.setMode(U.POINTS):k.isSprite&&ye.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ye.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let zt=k._multiDrawStarts,Ee=k._multiDrawCounts,he=k._multiDrawCount,xn=At?P.get(At).bytesPerElement:1,Ss=ct.get(q).currentProgram.getUniforms();for(let _n=0;_n<he;_n++)Ss.setValue(U,"_gl_DrawID",_n),ye.render(zt[_n]/xn,Ee[_n])}else if(k.isInstancedMesh)ye.renderInstances(re,Ie,k.count);else if(X.isInstancedBufferGeometry){let zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,zt);ye.renderInstances(re,Ie,Ee)}else ye.render(re,Ie)};function Me(A,B,X){A.transparent===!0&&A.side===jn&&A.forceSinglePass===!1?(A.side=ze,A.needsUpdate=!0,Bo(A,B,X),A.side=ci,A.needsUpdate=!0,Bo(A,B,X),A.side=jn):Bo(A,B,X)}this.compile=function(A,B,X=null){X===null&&(X=A),m=Tt.get(X),m.init(B),y.push(m),X.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),A!==X&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let q=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ft=k.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let It=ft[wt];Me(It,X,k),q.add(It)}else Me(ft,X,k),q.add(ft)}),m=y.pop(),q},this.compileAsync=function(A,B,X=null){let q=this.compile(A,B,X);return new Promise(k=>{function ft(){if(q.forEach(function(wt){ct.get(wt).currentProgram.isReady()&&q.delete(wt)}),q.size===0){k(A);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let fe=null;function ei(A){fe&&fe(A)}function Zn(){Vi.stop()}function vu(){Vi.start()}let Vi=new ff;Vi.setAnimationLoop(ei),typeof self!="undefined"&&Vi.setContext(self),this.setAnimationLoop=function(A){fe=A,lt.setAnimationLoop(A),A===null?Vi.stop():Vi.start()},lt.addEventListener("sessionstart",Zn),lt.addEventListener("sessionend",vu),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,B,L),m=Tt.get(A,y.length),m.init(B),y.push(m),nt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),se.setFromProjectionMatrix(nt,zn,B.reversedDepth),J=this.localClippingEnabled,ee=dt.init(this.clippingPlanes,J),p=$.get(A,v.length),p.init(),v.push(p),lt.enabled===!0&&lt.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&bl(ft,B,-1/0,_.sortObjects)}bl(A,B,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(tt,at),Qt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Qt&&Pt.addToRenderList(p,A),this.info.render.frame++,ee===!0&&dt.beginShadows();let X=m.state.shadowsArray;Et.render(X,A,B),ee===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,k=p.transmissive;if(m.setupLights(),B.isArrayCamera){let ft=B.cameras;if(k.length>0)for(let wt=0,It=ft.length;wt<It;wt++){let At=ft[wt];Mu(q,k,A,At)}Qt&&Pt.render(A);for(let wt=0,It=ft.length;wt<It;wt++){let At=ft[wt];yu(p,A,At,At.viewport)}}else k.length>0&&Mu(q,k,A,B),Qt&&Pt.render(A),yu(p,A,B);L!==null&&C===0&&(xt.updateMultisampleRenderTarget(L),xt.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(_,A,B),_t.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],ee===!0&&dt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function bl(A,B,X,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){q&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);let wt=H.update(A),It=A.material;It.visible&&p.push(A,wt,It,X,Rt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){let wt=H.update(A),It=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){let At=wt.groups;for(let Wt=0,Yt=At.length;Wt<Yt;Wt++){let Bt=At[Wt],re=It[Bt.materialIndex];re&&re.visible&&p.push(A,wt,re,X,Rt.z,Bt)}}else It.visible&&p.push(A,wt,It,X,Rt.z,null)}}let ft=A.children;for(let wt=0,It=ft.length;wt<It;wt++)bl(ft[wt],B,X,q)}function yu(A,B,X,q){let k=A.opaque,ft=A.transmissive,wt=A.transparent;m.setupLightsView(X),ee===!0&&dt.setGlobalState(_.clippingPlanes,X),q&&K.viewport(R.copy(q)),k.length>0&&Oo(k,B,X),ft.length>0&&Oo(ft,B,X),wt.length>0&&Oo(wt,B,X),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Mu(A,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Ye(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Tn:En,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ft=m.state.transmissionRenderTarget[q.id],wt=q.viewport||R;ft.setSize(wt.z*_.transmissionResolutionScale,wt.w*_.transmissionResolutionScale);let It=_.getRenderTarget(),At=_.getActiveCubeFace(),Wt=_.getActiveMipmapLevel();_.setRenderTarget(ft),_.getClearColor(z),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&Pt.render(X);let Yt=_.toneMapping;_.toneMapping=fi;let Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ee===!0&&dt.setGlobalState(_.clippingPlanes,q),Oo(A,X,q),xt.updateMultisampleRenderTarget(ft),xt.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let xe=0,Ie=B.length;xe<Ie;xe++){let be=B[xe],ye=be.object,zt=be.geometry,Ee=be.material,he=be.group;if(Ee.side===jn&&ye.layers.test(q.layers)){let xn=Ee.side;Ee.side=ze,Ee.needsUpdate=!0,bu(ye,X,q,zt,Ee,he),Ee.side=xn,Ee.needsUpdate=!0,re=!0}}re===!0&&(xt.updateMultisampleRenderTarget(ft),xt.updateRenderTargetMipmap(ft))}_.setRenderTarget(It,At,Wt),_.setClearColor(z,G),Bt!==void 0&&(q.viewport=Bt),_.toneMapping=Yt}function Oo(A,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ft=A.length;k<ft;k++){let wt=A[k],It=wt.object,At=wt.geometry,Wt=wt.group,Yt=wt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),It.layers.test(X.layers)&&bu(It,B,X,At,Yt,Wt)}}function bu(A,B,X,q,k,ft){A.onBeforeRender(_,B,X,q,k,ft),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(_,B,X,q,A,ft),k.transparent===!0&&k.side===jn&&k.forceSinglePass===!1?(k.side=ze,k.needsUpdate=!0,_.renderBufferDirect(X,B,q,k,A,ft),k.side=ci,k.needsUpdate=!0,_.renderBufferDirect(X,B,q,k,A,ft),k.side=jn):_.renderBufferDirect(X,B,q,k,A,ft),A.onAfterRender(_,B,X,q,k,ft)}function Bo(A,B,X){B.isScene!==!0&&(B=St);let q=ct.get(A),k=m.state.lights,ft=m.state.shadowsArray,wt=k.state.version,It=Y.getParameters(A,k.state,ft,B,X),At=Y.getProgramCacheKey(It),Wt=q.programs;q.environment=A.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(A.isMeshStandardMaterial?Gt:Xt).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",it),Wt=new Map,q.programs=Wt);let Yt=Wt.get(At);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===wt)return Su(A,It),Yt}else It.uniforms=Y.getUniforms(A),A.onBeforeCompile(It,_),Yt=Y.acquireProgram(It,At),Wt.set(At,Yt),q.uniforms=It.uniforms;let Bt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),Su(A,It),q.needsLights=ap(A),q.lightsStateVersion=wt,q.needsLights&&(Bt.ambientLightColor.value=k.state.ambient,Bt.lightProbe.value=k.state.probe,Bt.directionalLights.value=k.state.directional,Bt.directionalLightShadows.value=k.state.directionalShadow,Bt.spotLights.value=k.state.spot,Bt.spotLightShadows.value=k.state.spotShadow,Bt.rectAreaLights.value=k.state.rectArea,Bt.ltc_1.value=k.state.rectAreaLTC1,Bt.ltc_2.value=k.state.rectAreaLTC2,Bt.pointLights.value=k.state.point,Bt.pointLightShadows.value=k.state.pointShadow,Bt.hemisphereLights.value=k.state.hemi,Bt.directionalShadowMap.value=k.state.directionalShadowMap,Bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Bt.spotShadowMap.value=k.state.spotShadowMap,Bt.spotLightMatrix.value=k.state.spotLightMatrix,Bt.spotLightMap.value=k.state.spotLightMap,Bt.pointShadowMap.value=k.state.pointShadowMap,Bt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function wu(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ir.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Su(A,B){let X=ct.get(A);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function rp(A,B,X,q,k){B.isScene!==!0&&(B=St),xt.resetTextureUnits();let ft=B.fog,wt=q.isMeshStandardMaterial?B.environment:null,It=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,At=(q.isMeshStandardMaterial?Gt:Xt).get(q.envMap||wt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!X.morphAttributes.position,re=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color,Ie=fi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ie=_.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=be!==void 0?be.length:0,zt=ct.get(q),Ee=m.state.lights;if(ee===!0&&(J===!0||A!==b)){let en=A===b&&q.id===M;dt.setState(q,A,en)}let he=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ee.state.version||zt.outputColorSpace!==It||k.isBatchedMesh&&zt.batching===!1||!k.isBatchedMesh&&zt.batching===!0||k.isBatchedMesh&&zt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&zt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&zt.instancing===!1||!k.isInstancedMesh&&zt.instancing===!0||k.isSkinnedMesh&&zt.skinning===!1||!k.isSkinnedMesh&&zt.skinning===!0||k.isInstancedMesh&&zt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&zt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&zt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&zt.instancingMorph===!1&&k.morphTexture!==null||zt.envMap!==At||q.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==Wt||zt.vertexTangents!==Yt||zt.morphTargets!==Bt||zt.morphNormals!==re||zt.morphColors!==xe||zt.toneMapping!==Ie||zt.morphTargetsCount!==ye)&&(he=!0):(he=!0,zt.__version=q.version);let xn=zt.currentProgram;he===!0&&(xn=Bo(q,B,k));let Ss=!1,_n=!1,gr=!1,Te=xn.getUniforms(),Pn=zt.uniforms;if(K.useProgram(xn.program)&&(Ss=!0,_n=!0,gr=!0),q.id!==M&&(M=q.id,_n=!0),Ss||b!==A){K.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",A.projectionMatrix),Te.setValue(U,"viewMatrix",A.matrixWorldInverse);let ln=Te.map.cameraPosition;ln!==void 0&&ln.setValue(U,Mt.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,_n=!0,gr=!0)}if(k.isSkinnedMesh){Te.setOptional(U,k,"bindMatrix"),Te.setOptional(U,k,"bindMatrixInverse");let en=k.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Te.setValue(U,"boneTexture",en.boneTexture,xt))}k.isBatchedMesh&&(Te.setOptional(U,k,"batchingTexture"),Te.setValue(U,"batchingTexture",k._matricesTexture,xt),Te.setOptional(U,k,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",k._indirectTexture,xt),Te.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",k._colorsTexture,xt));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ht.update(k,X,xn),(_n||zt.receiveShadow!==k.receiveShadow)&&(zt.receiveShadow=k.receiveShadow,Te.setValue(U,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Pn.envMap.value=At,Pn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),_n&&(Te.setValue(U,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&op(Pn,gr),ft&&q.fog===!0&&st.refreshFogUniforms(Pn,ft),st.refreshMaterialUniforms(Pn,q,W,j,m.state.transmissionRenderTarget[A.id]),ir.upload(U,wu(zt),Pn,xt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ir.upload(U,wu(zt),Pn,xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(U,"center",k.center),Te.setValue(U,"modelViewMatrix",k.modelViewMatrix),Te.setValue(U,"normalMatrix",k.normalMatrix),Te.setValue(U,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let en=q.uniformsGroups;for(let ln=0,wl=en.length;ln<wl;ln++){let Gi=en[ln];qt.update(Gi,xn),qt.bind(Gi,xn)}}return xn}function op(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function ap(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,B,X){let q=ct.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ct.get(A.texture).__webglTexture=B,ct.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let X=ct.get(A);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let cp=U.createFramebuffer();this.setRenderTarget=function(A,B=0,X=0){L=A,T=B,C=X;let q=!0,k=null,ft=!1,wt=!1;if(A){let At=ct.get(A);if(At.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)xt.setupRenderTarget(A);else if(At.__hasExternalTextures)xt.rebindTextures(A,ct.get(A.texture).__webglTexture,ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(At.__boundDepthTexture!==Bt){if(Bt!==null&&ct.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(A)}}let Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(wt=!0);let Yt=ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?k=Yt[B][X]:k=Yt[B],ft=!0):A.samples>0&&xt.useMultisampledRTT(A)===!1?k=ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?k=Yt[X]:k=Yt,R.copy(A.viewport),N.copy(A.scissor),O=A.scissorTest}else R.copy(pt).multiplyScalar(W).floor(),N.copy(Ut).multiplyScalar(W).floor(),O=$t;if(X!==0&&(k=cp),K.bindFramebuffer(U.FRAMEBUFFER,k)&&q&&K.drawBuffers(A,k),K.viewport(R),K.scissor(N),K.setScissorTest(O),ft){let At=ct.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,X)}else if(wt){let At=B;for(let Wt=0;Wt<A.textures.length;Wt++){let Yt=ct.get(A.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,X,At)}}else if(A!==null&&X!==0){let At=ct.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(A,B,X,q,k,ft,wt,It=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){K.bindFramebuffer(U.FRAMEBUFFER,At);try{let Wt=A.textures[It],Yt=Wt.format,Bt=Wt.type;if(!Q.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&X>=0&&X<=A.height-k&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It),U.readPixels(B,X,q,k,Lt.convert(Yt),Lt.convert(Bt),ft))}finally{let Wt=L!==null?ct.get(L).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,B,X,q,k,ft,wt,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At)if(B>=0&&B<=A.width-q&&X>=0&&X<=A.height-k){K.bindFramebuffer(U.FRAMEBUFFER,At);let Wt=A.textures[It],Yt=Wt.format,Bt=Wt.type;if(!Q.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It),U.readPixels(B,X,q,k,Lt.convert(Yt),Lt.convert(Bt),0);let xe=L!==null?ct.get(L).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,xe);let Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fd(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.deleteBuffer(re),U.deleteSync(Ie),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,X=0){let q=Math.pow(2,-X),k=Math.floor(A.image.width*q),ft=Math.floor(A.image.height*q),wt=B!==null?B.x:0,It=B!==null?B.y:0;xt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,wt,It,k,ft),K.unbindTexture()};let lp=U.createFramebuffer(),hp=U.createFramebuffer();this.copyTextureToTexture=function(A,B,X=null,q=null,k=0,ft=null){ft===null&&(k!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=k,k=0):ft=0);let wt,It,At,Wt,Yt,Bt,re,xe,Ie,be=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(X!==null)wt=X.max.x-X.min.x,It=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Yt=X.min.y,Bt=X.isBox3?X.min.z:0;else{let In=Math.pow(2,-k);wt=Math.floor(be.width*In),It=Math.floor(be.height*In),A.isDataArrayTexture?At=be.depth:A.isData3DTexture?At=Math.floor(be.depth*In):At=1,Wt=0,Yt=0,Bt=0}q!==null?(re=q.x,xe=q.y,Ie=q.z):(re=0,xe=0,Ie=0);let ye=Lt.convert(B.format),zt=Lt.convert(B.type),Ee;B.isData3DTexture?(xt.setTexture3D(B,0),Ee=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xt.setTexture2DArray(B,0),Ee=U.TEXTURE_2D_ARRAY):(xt.setTexture2D(B,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let he=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ss=U.getParameter(U.UNPACK_SKIP_PIXELS),_n=U.getParameter(U.UNPACK_SKIP_ROWS),gr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);let Te=A.isDataArrayTexture||A.isData3DTexture,Pn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let In=ct.get(A),en=ct.get(B),ln=ct.get(In.__renderTarget),wl=ct.get(en.__renderTarget);K.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let Gi=0;Gi<At;Gi++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(A).__webglTexture,k,Bt+Gi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,ft,Ie+Gi)),U.blitFramebuffer(Wt,Yt,wt,It,re,xe,wt,It,U.DEPTH_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||ct.has(A)){let In=ct.get(A),en=ct.get(B);K.bindFramebuffer(U.READ_FRAMEBUFFER,lp),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,hp);for(let ln=0;ln<At;ln++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,In.__webglTexture,k,Bt+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,In.__webglTexture,k),Pn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,ft,Ie+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,ft),k!==0?U.blitFramebuffer(Wt,Yt,wt,It,re,xe,wt,It,U.COLOR_BUFFER_BIT,U.NEAREST):Pn?U.copyTexSubImage3D(Ee,ft,re,xe,Ie+ln,Wt,Yt,wt,It):U.copyTexSubImage2D(Ee,ft,re,xe,Wt,Yt,wt,It);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ee,ft,re,xe,Ie,wt,It,At,ye,zt,be.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,ft,re,xe,Ie,wt,It,At,ye,be.data):U.texSubImage3D(Ee,ft,re,xe,Ie,wt,It,At,ye,zt,be):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,re,xe,wt,It,ye,zt,be.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,re,xe,be.width,be.height,ye,be.data):U.texSubImage2D(U.TEXTURE_2D,ft,re,xe,wt,It,ye,zt,be);U.pixelStorei(U.UNPACK_ROW_LENGTH,he),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ss),U.pixelStorei(U.UNPACK_SKIP_ROWS,_n),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gr),ft===0&&B.generateMipmaps&&U.generateMipmap(Ee),K.unbindTexture()},this.initRenderTarget=function(A){ct.get(A).__webglFramebuffer===void 0&&xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xt.setTextureCube(A,0):A.isData3DTexture?xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xt.setTexture2DArray(A,0):xt.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,K.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var yo=new I;function Un(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let l=.5*o/(o+a),h=1-yo.angleTo(s)/c;return Math.sign(yo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Vc=class s extends $e{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new I,l=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new I,p=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=Un(x,l,"z","y",r,n),f[v+1]=1-Un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Un(x,l,"z","y",r,n),f[v+1]=1-Un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Un(x,l,"x","z",r,t),f[v+1]=Un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Un(x,l,"x","z",r,t),f[v+1]=1-Un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Un(x,l,"x","y",r,t),f[v+1]=1-Un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Un(x,l,"x","y",r,t),f[v+1]=1-Un(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function vf(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=_f(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=_f(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function _f(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Mo=class extends hi{constructor(){super();let t=new $e;t.deleteAttribute("uv");let e=new Ke({side:ze}),n=new Ke,i=new rs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hr(t,n,6),a=new We;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new kt(t,or(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new kt(t,or(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new kt(t,or(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new kt(t,or(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new kt(t,or(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new kt(t,or(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function or(s){return new ro({color:0,emissive:16777215,emissiveIntensity:s})}var ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},g1=new os(-1,1,1,-1,0,1),Zh=class extends le{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},x1=new Zh,Ui=class{constructor(t){this._mesh=new kt(x1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,g1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gc=class extends An{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ln.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ui(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bo=class extends An{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Wc=class extends An{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var wo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gc(ar),this.copyPass.material.blending=Fe,this.clock=new ao}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(o instanceof bo?n=!0:o instanceof Wc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var So=class extends An{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ot}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Eo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ce},cameraProjectionMatrixInverse:{value:new ce},cameraWorldMatrix:{value:new ce},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},To={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Xc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function yf(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=_1(t),n=e.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new I(Math.cos(c),Math.sin(c),0).normalize();i[o*4]=(l.x*.5+.5)*255,i[o*4+1]=(l.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}let r=new Ai(i,t,t);return r.wrapS=un,r.wrapT=un,r.needsUpdate=!0,r}function _1(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,n=Array(e).fill(0),i=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(i===-1&&r===t?(r=t-2,i=0):(r===t&&(r=0),i<0&&(i=t-1)),n[i*t+r]!==0){r-=2,i++;continue}else n[i*t+r]=o++;r++,i--}return n}var Ao={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Jh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ot},cameraProjectionMatrixInverse:{value:new ce},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Jh(s,t,e){let n=v1(s,t,e),i="vec3[SAMPLES](";for(let r=0;r<s;r++){let o=n[r];i+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return i}function v1(s,t,e){let n=[];for(let i=0;i<s;i++){let r=2*Math.PI*t*i/s,o=Math.pow(i/(s-1),e);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}var qc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,i,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,d=c-u,f=l-u,g=t-d,x=e-f,p,m;g>x?(p=1,m=0):(p=0,m=1);let v=g-p+h,y=x-m+h,_=g-1+2*h,S=x-1+2*h,T=c&255,C=l&255,L=this.perm[T+this.perm[C]]%12,M=this.perm[T+p+this.perm[C+m]]%12,b=this.perm[T+1+this.perm[C+1]]%12,R=.5-g*g-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[L],g,x));let N=.5-v*v-y*y;N<0?i=0:(N*=N,i=N*N*this._dot(this.grad3[M],v,y));let O=.5-_*_-S*S;return O<0?r=0:(O*=O,r=O*O*this._dot(this.grad3[b],_,S)),70*(n+i+r)}noise3d(t,e,n){let i,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),d=Math.floor(n+l),f=1/6,g=(h+u+d)*f,x=h-g,p=u-g,m=d-g,v=t-x,y=e-p,_=n-m,S,T,C,L,M,b;v>=y?y>=_?(S=1,T=0,C=0,L=1,M=1,b=0):v>=_?(S=1,T=0,C=0,L=1,M=0,b=1):(S=0,T=0,C=1,L=1,M=0,b=1):y<_?(S=0,T=0,C=1,L=0,M=1,b=1):v<_?(S=0,T=1,C=0,L=0,M=1,b=1):(S=0,T=1,C=0,L=1,M=1,b=0);let R=v-S+f,N=y-T+f,O=_-C+f,z=v-L+2*f,G=y-M+2*f,V=_-b+2*f,j=v-1+3*f,W=y-1+3*f,tt=_-1+3*f,at=h&255,pt=u&255,Ut=d&255,$t=this.perm[at+this.perm[pt+this.perm[Ut]]]%12,se=this.perm[at+S+this.perm[pt+T+this.perm[Ut+C]]]%12,ee=this.perm[at+L+this.perm[pt+M+this.perm[Ut+b]]]%12,J=this.perm[at+1+this.perm[pt+1+this.perm[Ut+1]]]%12,nt=.6-v*v-y*y-_*_;nt<0?i=0:(nt*=nt,i=nt*nt*this._dot3(this.grad3[$t],v,y,_));let Mt=.6-R*R-N*N-O*O;Mt<0?r=0:(Mt*=Mt,r=Mt*Mt*this._dot3(this.grad3[se],R,N,O));let Rt=.6-z*z-G*G-V*V;Rt<0?o=0:(Rt*=Rt,o=Rt*Rt*this._dot3(this.grad3[ee],z,G,V));let St=.6-j*j-W*W-tt*tt;return St<0?a=0:(St*=St,a=St*St*this._dot3(this.grad3[J],j,W,tt)),32*(i+r+o+a)}noise4d(t,e,n,i){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,d,f,g,x=(t+e+n+i)*c,p=Math.floor(t+x),m=Math.floor(e+x),v=Math.floor(n+x),y=Math.floor(i+x),_=(p+m+v+y)*l,S=p-_,T=m-_,C=v-_,L=y-_,M=t-S,b=e-T,R=n-C,N=i-L,O=M>b?32:0,z=M>R?16:0,G=b>R?8:0,V=M>N?4:0,j=b>N?2:0,W=R>N?1:0,tt=O+z+G+V+j+W,at=o[tt][0]>=3?1:0,pt=o[tt][1]>=3?1:0,Ut=o[tt][2]>=3?1:0,$t=o[tt][3]>=3?1:0,se=o[tt][0]>=2?1:0,ee=o[tt][1]>=2?1:0,J=o[tt][2]>=2?1:0,nt=o[tt][3]>=2?1:0,Mt=o[tt][0]>=1?1:0,Rt=o[tt][1]>=1?1:0,St=o[tt][2]>=1?1:0,Qt=o[tt][3]>=1?1:0,de=M-at+l,U=b-pt+l,rt=R-Ut+l,et=N-$t+l,Q=M-se+2*l,K=b-ee+2*l,gt=R-J+2*l,ct=N-nt+2*l,xt=M-Mt+3*l,Xt=b-Rt+3*l,Gt=R-St+3*l,P=N-Qt+3*l,w=M-1+4*l,H=b-1+4*l,Y=R-1+4*l,st=N-1+4*l,$=p&255,Tt=m&255,dt=v&255,Et=y&255,Pt=a[$+a[Tt+a[dt+a[Et]]]]%32,ht=a[$+at+a[Tt+pt+a[dt+Ut+a[Et+$t]]]]%32,bt=a[$+se+a[Tt+ee+a[dt+J+a[Et+nt]]]]%32,Ht=a[$+Mt+a[Tt+Rt+a[dt+St+a[Et+Qt]]]]%32,Lt=a[$+1+a[Tt+1+a[dt+1+a[Et+1]]]]%32,_t=.6-M*M-b*b-R*R-N*N;_t<0?h=0:(_t*=_t,h=_t*_t*this._dot4(r[Pt],M,b,R,N));let qt=.6-de*de-U*U-rt*rt-et*et;qt<0?u=0:(qt*=qt,u=qt*qt*this._dot4(r[ht],de,U,rt,et));let F=.6-Q*Q-K*K-gt*gt-ct*ct;F<0?d=0:(F*=F,d=F*F*this._dot4(r[bt],Q,K,gt,ct));let lt=.6-xt*xt-Xt*Xt-Gt*Gt-P*P;lt<0?f=0:(lt*=lt,f=lt*lt*this._dot4(r[Ht],xt,Xt,Gt,P));let mt=.6-w*w-H*H-Y*Y-st*st;return mt<0?g=0:(mt*=mt,g=mt*mt*this._dot4(r[Lt],w,H,Y,st)),27*(h+u+d+f+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}_dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}};var cr=class s extends An{constructor(t,e,n=512,i=512,r,o,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=yf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ye(this.width,this.height,{type:Tn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Pe({defines:Object.assign({},Eo.defines),uniforms:Ln.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:Fe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new so,this.normalMaterial.blending=Fe,this.pdMaterial=new Pe({defines:Object.assign({},Ao.defines),uniforms:Ln.clone(Ao.uniforms),vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Pe({defines:Object.assign({},To.defines),uniforms:Ln.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,blending:Fe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Pe({uniforms:Ln.clone(ar.uniforms),vertexShader:ar.vertexShader,fragmentShader:ar.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ho,blendDst:cs,blendEquation:bn,blendSrcAlpha:lo,blendDstAlpha:cs,blendEquationAlpha:bn}),this.blendMaterial=new Pe({uniforms:Ln.clone(Xc.uniforms),vertexShader:Xc.vertexShader,fragmentShader:Xc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ba,blendSrc:ho,blendDst:cs,blendEquation:bn,blendSrcAlpha:lo,blendDstAlpha:cs,blendEquationAlpha:bn}),this._fsQuad=new Ui(null),this._originalClearColor=new Ot,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Qi,this.depthTexture.format=Li,this.depthTexture.type=Di,this.normalRenderTarget=new Ye(this.width,this.height,{minFilter:qe,magFilter:qe,type:Tn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Jh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Fe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Fe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Fe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Fe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Fe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,i,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,i,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new qc,n=t*t*4,i=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;i[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,i[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,i[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,i[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Ai(i,t,t,fn,En);return r.wrapS=un,r.wrapT=un,r.needsUpdate=!0,r}};cr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Co=class extends An{constructor(){super(),this.uniforms=Ln.clone(Ro.uniforms),this.material=new io({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ka&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mf=new ce,bf=new Hn,wf=new dn,Sf=new I,Ef=new I;function E(s,t=0,e=0,n=0,i=0,r=0,o=0,a=1,c=1,l=1){return wf.set(i,r,o),bf.setFromEuler(wf),Sf.set(t,e,n),Ef.set(a,c,l),Mf.compose(Sf,bf,Ef),s.applyMatrix4(Mf),s}function Z(s,t,e,n=.02,i=2){let r=Math.max(5e-4,Math.min(n,s/2-1e-4,t/2-1e-4,e/2-1e-4));return new Vc(s,t,e,i,r)}function Ft(s,t,e){return new $e(s,t,e)}function vt(s,t,e,n=24,i=!1){return new ts(s,t,e,n,1,i)}function an(s,t=20,e=14){return new di(s,t,e)}function Se(s,t=24){return new Qr(s.map(e=>new ot(e[0],e[1])),t)}function pn(s,t=.01,e=24,n=8,i=!1){let r=new Zs(s.map(o=>new I(o[0],o[1],o[2])),i,"catmullrom",.5);return new eo(r,e,t,n,i)}function Qe(s,t,e=10,n=28,i=Math.PI*2){let r=new to(s,t,e,n,i);return r.rotateX(Math.PI/2),r}function Rn(s,t,e=0,n=null){let i=new Js(s.map(r=>new ot(r[0],r[1])));if(n)for(let r of n)i.holes.push(new es(r.map(o=>new ot(o[0],o[1]))));return new jr(i,{depth:t,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:2,curveSegments:12})}function Ni(s,t,e=8,n=16){return new Gr(s,t,e,n)}function lr(s){let t=[];for(let e of s){if(!e)continue;let n=e.index?e.toNonIndexed():e;n.attributes.normal||n.computeVertexNormals(),n.attributes.uv||n.setAttribute("uv",new Ce(new Float32Array(n.attributes.position.count*2),2));for(let i of Object.keys(n.attributes))i!=="position"&&i!=="normal"&&i!=="uv"&&n.deleteAttribute(i);n.morphAttributes={},n.clearGroups(),t.push(n)}return t.length?t.length===1?t[0]:vf(t,!1):new le}var Nt=class{constructor(){this.map=new Map}add(t,e,n=!1){if(!e)throw new Error("Builder.add: \u7F3A\u5C11\u6750\u8D28");let i=this.map.get(e);return i||(i={geoms:[],shadow:!n},this.map.set(e,i)),i.geoms.push(t),this}all(t,e,n=!1){for(let i of t)this.add(i,e,n);return this}build(t=""){let e=new _e;e.name=t;for(let[n,i]of this.map){let r=new kt(lr(i.geoms),n);r.castShadow=i.shadow,r.receiveShadow=!0,e.add(r)}return e}};function xs(s=1){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function qn(s,{srgb:t=!0,meters:e=0,aniso:n=8}={}){let i=new ui(s);return i.wrapS=i.wrapT=un,t&&(i.colorSpace=Ae),e>0&&i.repeat.set(1/e,1/e),i.anisotropy=n,i.needsUpdate=!0,i}function Kh(s,t){for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)t(n*s,e*s)}function y1(s,t,e,n,i,r,o,a){for(let c=0;c<n;c++){let l=e()*t,h=e()*t,u=r+e()*(o-r);s.fillStyle=i[Math.floor(e()*i.length)].replace("A",(a*(.5+e()*.5)).toFixed(3)),s.beginPath(),s.arc(l,h,u,0,Math.PI*2),s.fill()}}function Yc({size:s=1024,plankW:t=64,plankL:e=512,hue:n=30,sat:i=42,light:r=56,vary:o=3.5,seed:a=7}={}){let c=xs(a),l=Xn(s,s),h=l.getContext("2d"),u=Xn(s,s),d=u.getContext("2d");d.fillStyle="#8a8a8a",d.fillRect(0,0,s,s);let f=Math.round(s/t),g=Math.round(s/e);for(let x=0;x<f;x++){let p=x*t,m=Math.floor(c()*e),v=[];for(let y=0;y<g;y++)v.push({hue:n+(c()-.5)*5,sat:i+(c()-.5)*6,light:r+(c()-.5)*2*o,grains:Array.from({length:9+Math.floor(c()*7)},()=>({yy:c()*t,a:.03+c()*.08,w:.6+c()*1.4,wob:Array.from({length:e/32+1},()=>(c()-.5)*2.4)}))});for(let y=-1;y<=g;y++){let _=v[(y%g+g)%g],S=m+y*e;h.fillStyle=`hsl(${_.hue.toFixed(1)},${_.sat.toFixed(1)}%,${_.light.toFixed(1)}%)`,h.fillRect(S,p,e+1,t+1);for(let T of _.grains){h.strokeStyle=`rgba(74,42,16,${T.a.toFixed(3)})`,h.lineWidth=T.w,h.beginPath(),h.moveTo(S,p+T.yy);for(let C=1;C<T.wob.length;C++)h.lineTo(S+C*32,p+T.yy+T.wob[C]);h.stroke()}h.fillStyle="rgba(46,26,10,0.5)",h.fillRect(S,p,1.6,t),d.fillStyle="#2a2a2a",d.fillRect(S,p,2,t)}h.fillStyle="rgba(46,26,10,0.45)",h.fillRect(0,p,s,1.6),d.fillStyle="#2a2a2a",d.fillRect(0,p,s,2)}return{map:qn(l),bump:qn(u,{srgb:!1})}}function jh({size:s=1024,base:t="#e6d8bc",cloud:e=["rgba(255,250,236,A)","rgba(190,160,112,A)","rgba(140,112,80,A)"],vein:n=["rgba(140,106,68,A)","rgba(255,252,244,A)"],tiles:i=3,seed:r=3}={}){let o=xs(r),a=Xn(s,s),c=a.getContext("2d"),l=Xn(s,s),h=l.getContext("2d");h.fillStyle="#909090",h.fillRect(0,0,s,s),c.fillStyle=t,c.fillRect(0,0,s,s);for(let u=0;u<46;u++){let d=o()*s,f=o()*s,g=70+o()*220,x=e[Math.floor(o()*e.length)].replace("A",(.07+o()*.12).toFixed(3));Kh(s,(p,m)=>{let v=c.createRadialGradient(d+p,f+m,0,d+p,f+m,g);v.addColorStop(0,x),v.addColorStop(1,x.replace(/[\d.]+\)$/,"0)")),c.fillStyle=v,c.fillRect(d+p-g,f+m-g,g*2,g*2)})}for(let u=0;u<13;u++){let d=o()*s,f=o()*s,g=-.62+(o()-.5)*.9,x=[[d,f]],p=30+Math.floor(o()*40);for(let y=0;y<p;y++)g+=(o()-.5)*.5,d+=Math.cos(g)*16,f+=Math.sin(g)*16,x.push([d,f]);let m=n[u%n.length].replace("A",(.1+o()*.26).toFixed(3)),v=.7+o()*2.2;Kh(s,(y,_)=>{c.strokeStyle=m,c.lineWidth=v,c.lineJoin="round",c.beginPath(),x.forEach((S,T)=>T?c.lineTo(S[0]+y,S[1]+_):c.moveTo(S[0]+y,S[1]+_)),c.stroke()})}if(i>0){let u=s/i;for(let d=0;d<i;d++){let f=Math.round(d*u);c.fillStyle="rgba(120,100,72,0.42)",c.fillRect(f,0,2,s),c.fillRect(0,f,s,2),h.fillStyle="#303030",h.fillRect(f,0,2.5,s),h.fillRect(0,f,s,2.5)}}return{map:qn(a),bump:qn(l,{srgb:!1})}}function M1(s,t){let e=parseInt(s.slice(1),16),n=t/100,i=r=>Math.round(r*n+128*(1-n));return`rgb(${i(e>>16&255)},${i(e>>8&255)},${i(e&255)})`}function $c({size:s=512,tiles:t=2,color:e="#dcdad4",grout:n="#b4b1a9",vary:i=5,seed:r=5}={}){let o=xs(r),a=Xn(s,s),c=a.getContext("2d"),l=Xn(s,s),h=l.getContext("2d");h.fillStyle="#909090",h.fillRect(0,0,s,s),c.fillStyle=n,c.fillRect(0,0,s,s);let u=s/t,d=3;for(let f=0;f<t;f++)for(let g=0;g<t;g++){let x=100-i+(o()-.5)*i;c.fillStyle=M1(e,x),c.fillRect(g*u+d/2,f*u+d/2,u-d,u-d),h.fillStyle="#a8a8a8",h.fillRect(g*u+d/2,f*u+d/2,u-d,u-d)}return y1(c,s,o,500,["rgba(255,255,255,A)","rgba(120,118,110,A)"],.4,1.4,.05),{map:qn(a),bump:qn(l,{srgb:!1})}}function Qh({size:s=512,base:t="#b9ad9c",seed:e=9}={}){let n=xs(e),i=Xn(s,s),r=i.getContext("2d"),o=Xn(s,s),a=o.getContext("2d");r.fillStyle=t,r.fillRect(0,0,s,s);let c=r.getImageData(0,0,s,s),l=c.data,h=a.createImageData(s,s);for(let u=0;u<s*s;u++){let d=(n()-.5)*26;l[u*4]=Math.max(0,Math.min(255,l[u*4]+d)),l[u*4+1]=Math.max(0,Math.min(255,l[u*4+1]+d)),l[u*4+2]=Math.max(0,Math.min(255,l[u*4+2]+d));let f=128+d*2.2;h.data[u*4]=h.data[u*4+1]=h.data[u*4+2]=f,h.data[u*4+3]=255}return r.putImageData(c,0,0),a.putImageData(h,0,0),{map:qn(i),bump:qn(o,{srgb:!1})}}function tu({size:s=512,seed:t=11}={}){let e=xs(t),n=Xn(s,s),i=n.getContext("2d");i.fillStyle="#5d9a47",i.fillRect(0,0,s,s);for(let a=0;a<40;a++){let c=e()*s,l=e()*s,h=60+e()*150,u=e()<.5?"rgba(142,196,96,A)":"rgba(52,112,58,A)",d=(.05+e()*.07).toFixed(3);Kh(s,(f,g)=>{let x=i.createRadialGradient(c+f,l+g,0,c+f,l+g,h);x.addColorStop(0,u.replace("A",d)),x.addColorStop(1,u.replace("A","0")),i.fillStyle=x,i.fillRect(c+f-h,l+g-h,h*2,h*2)})}let r=i.getImageData(0,0,s,s),o=r.data;for(let a=0;a<s*s;a++){let c=(e()-.5)*16;o[a*4]+=c,o[a*4+1]+=c*1.2,o[a*4+2]+=c*.6}return i.putImageData(r,0,0),{map:qn(n)}}function Tf({size:s=256,seed:t=13}={}){let e=xs(t),n=Xn(s,s),i=n.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,s,s);for(let r=0;r<s;r+=4)for(let o=0;o<s;o+=4){let a=118+Math.floor(e()*40)+((o+r)/4%2?10:-10);i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(o,r,3,3)}return qn(n,{srgb:!1})}function Af({size:s=256,seed:t=17}={}){let e=xs(t),n=Xn(s,s),i=n.getContext("2d");i.fillStyle="#e6e6e6",i.fillRect(0,0,s,s);for(let r=0;r<90;r++){let o=e()*s;i.strokeStyle=`rgba(60,40,20,${(.03+e()*.09).toFixed(3)})`,i.lineWidth=.6+e()*2,i.beginPath();let a=o;i.moveTo(0,a);for(let c=0;c<=s;c+=16)a+=(e()-.5)*1.8,i.lineTo(c,a);i.stroke()}return qn(n)}var hr=new Map,w1=(s,t)=>(hr.has(s)||hr.set(s,t()),hr.get(s)),Nn=(s,t)=>w1("std:"+s,()=>new Ke(t)),Zc=null,Jc=null,S1=()=>(Zc||(Zc=Tf(),Zc.repeat.set(6,6)),Zc),E1=()=>(Jc||(Jc=Af(),Jc.repeat.set(2,2)),Jc),D={matte:s=>Nn(`matte:${s}`,{color:s,roughness:.88,metalness:0}),satin:s=>Nn(`satin:${s}`,{color:s,roughness:.55,metalness:0}),gloss:s=>Nn(`gloss:${s}`,{color:s,roughness:.16,metalness:0}),metal:(s,t=.3)=>Nn(`metal:${s}:${t}`,{color:s,roughness:t,metalness:1,envMapIntensity:2.4}),chrome:()=>D.metal("#dfe4e8",.12),brass:()=>D.metal("#c9a45c",.28),darkMetal:()=>D.metal("#33363b",.42),fabric:s=>Nn(`fabric:${s}`,{color:s,roughness:.96,metalness:0,bumpMap:S1(),bumpScale:.35}),leather:s=>Nn(`leather:${s}`,{color:s,roughness:.42,metalness:0}),wood:s=>Nn(`wood:${s}`,{color:s,roughness:.62,metalness:0,map:E1()}),glass:(s="#d6eef2",t=.3)=>Nn(`glass:${s}:${t}`,{color:s,roughness:.04,metalness:0,transparent:!0,opacity:t,envMapIntensity:1.8,depthWrite:!1}),mirror:()=>Nn("mirror",{color:"#e9eff3",roughness:.03,metalness:1,envMapIntensity:1.4}),emissive:(s,t=1.6)=>{let e=`emit:${s}:${t}`;if(!hr.has("std:"+e)){let n=new Ke({color:"#ffffff",emissive:s,emissiveIntensity:t,roughness:.6});n.userData.glow=!0,n.userData.base=t,hr.set("std:"+e,n)}return hr.get("std:"+e)},ceramic:(s="#f4f3ef")=>D.gloss(s),stone:(s="#e7e3db")=>Nn(`stone:${s}`,{color:s,roughness:.32,metalness:0}),leaf:(s="#4c8f48")=>Nn(`leaf:${s}`,{color:s,roughness:.75,metalness:0}),water:(s="#8fd3e8")=>Nn(`water:${s}`,{color:s,roughness:.05,metalness:0,transparent:!0,opacity:.55,envMapIntensity:2})},ur={oak:{name:"\u539F\u6728\u5730\u677F",swatch:"#c99b68",meters:2.4,rough:.5,gen:()=>Yc({hue:30,sat:42,light:56,seed:7})},walnut:{name:"\u80E1\u6843\u6728",swatch:"#7b5438",meters:2.4,rough:.48,gen:()=>Yc({hue:22,sat:36,light:36,seed:21})},maple:{name:"\u67AB\u6728",swatch:"#e3c99e",meters:2.4,rough:.5,gen:()=>Yc({hue:38,sat:46,light:71,seed:33})},"marble-beige":{name:"\u7C73\u9EC4\u5927\u7406\u77F3",swatch:"#e6d8bc",meters:2.4,rough:.2,gen:()=>jh({base:"#e6d8bc",tiles:3,seed:3})},"marble-grey":{name:"\u4E91\u7070\u5927\u7406\u77F3",swatch:"#cfd2d4",meters:2.4,rough:.2,gen:()=>jh({base:"#d3d6d8",cloud:["rgba(255,255,255,A)","rgba(150,158,166,A)","rgba(110,118,128,A)"],vein:["rgba(96,104,114,A)","rgba(250,252,254,A)"],tiles:3,seed:41})},"tile-grey":{name:"\u7070\u74F7\u7816",swatch:"#d6d5d0",meters:2.4,rough:.28,gen:()=>$c({color:"#d6d5d0",grout:"#b0ada5",tiles:4,seed:5})},"tile-white":{name:"\u767D\u74F7\u7816",swatch:"#f1f0ec",meters:2.4,rough:.25,gen:()=>$c({color:"#f1f0ec",grout:"#c9c7c1",tiles:4,seed:6})},"tile-dark":{name:"\u6DF1\u7070\u7816",swatch:"#5f6368",meters:2.4,rough:.32,gen:()=>$c({color:"#6a6e73",grout:"#3f4246",tiles:4,seed:8})},"carpet-beige":{name:"\u7C73\u8272\u5730\u6BEF",swatch:"#c9bca6",meters:1.2,rough:1,gen:()=>Qh({base:"#c9bca6",seed:9})},"carpet-grey":{name:"\u7070\u8272\u5730\u6BEF",swatch:"#9aa0a6",meters:1.2,rough:1,gen:()=>Qh({base:"#9aa0a6",seed:10})}},eu=new Map;function Rf(s){if(eu.has(s))return eu.get(s);let t=ur[s]||ur.oak,{map:e,bump:n}=t.gen();e.repeat.set(1/t.meters,1/t.meters),n.repeat.set(1/t.meters,1/t.meters);let i=new Ke({map:e,bumpMap:n,bumpScale:1.2,roughness:t.rough,metalness:0});return eu.set(s,i),i}var _s=[{id:"white",name:"\u8C61\u7259\u767D",color:"#f4f1ea"},{id:"cream",name:"\u5976\u6CB9",color:"#efe3cc"},{id:"greige",name:"\u7070\u8910",color:"#d8cfc2"},{id:"sage",name:"\u9F20\u5C3E\u8349\u7EFF",color:"#b9c7b2"},{id:"mist",name:"\u96FE\u84DD",color:"#b7c7d6"},{id:"blush",name:"\u8C46\u6C99\u7C89",color:"#e3c5bd"},{id:"sand",name:"\u6C99\u8272",color:"#d9c2a0"},{id:"slate",name:"\u77F3\u677F\u7070",color:"#8b949c"},{id:"navy",name:"\u85CF\u9752",color:"#3d4d63"},{id:"charcoal",name:"\u70AD\u7070",color:"#4a4d52"}];var Cf=.1,nu=.005,T1=.32,Pf=1.3,If=s=>{let t=_s.find(e=>e.id===s);return new Ot(t?t.color:"#f4f1ea")},iu=new Ot("#fbf9f4"),Kc=new Ot("#f8f6f1"),jc=new Ot("#f3f0ea"),su=class{constructor(){this.p=[],this.n=[],this.c=[]}quad(t,e,n,i,r,o){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],l=a[1]*c[2]-a[2]*c[1],h=a[2]*c[0]-a[0]*c[2],u=a[0]*c[1]-a[1]*c[0],d=Math.hypot(l,h,u)||1;l/=d,h/=d,u/=d,l*r[0]+h*r[1]+u*r[2]<0&&([e,i]=[i,e],l=-l,h=-h,u=-u);for(let f of[t,e,n,t,n,i])this.p.push(f[0],f[1],f[2]),this.n.push(l,h,u),this.c.push(o.r,o.g,o.b)}toGeometry(){let t=new le;return t.setAttribute("position",new Vt(this.p,3)),t.setAttribute("normal",new Vt(this.n,3)),t.setAttribute("color",new Vt(this.c,3)),t}};function A1(s,t,e,n,i,r){let o=i-e,a=r-n,c=o*o+a*a,l=c>0?((s-e)*o+(t-n)*a)/c:0;return l=Math.max(0,Math.min(1,l)),{d:Math.hypot(s-(e+o*l),t-(n+a*l)),t:l}}function R1(s){let t=new Map;for(let n of s){let i=n.x2-n.x1,r=n.z2-n.z1,o=Math.hypot(i,r)||1e-6;t.set(n.id,{dir:{x:i/o,z:r/o},len:o,nA:{x:-r/o,z:i/o},ext0:0,ext1:0,cap0:!0,cap1:!0})}let e=(n,i)=>{for(let r of s){if(r===i)continue;let o=t.get(r.id),a=n[0]-r.x1,c=n[1]-r.z1,l=a*o.dir.x+c*o.dir.z,h=a*o.nA.x+c*o.nA.z;if(Math.abs(h)<=r.t/2+nu&&l>=-o.ext0-nu&&l<=o.len+o.ext1+nu)return!0}return!1};for(let n of s){let i=t.get(n.id);[0,1].forEach(r=>{let o=r?n.x2:n.x1,a=r?n.z2:n.z1,c=0,l=!1;for(let p of s){if(p===n)continue;let m=t.get(p.id),v=A1(o,a,p.x1,p.z1,p.x2,p.z2),y=Math.min(Math.hypot(o-p.x1,a-p.z1),Math.hypot(o-p.x2,a-p.z2));if(!(v.d>Cf&&y>Cf)){if(Math.abs(i.dir.x*m.dir.x+i.dir.z*m.dir.z)>.98){l=!0;continue}c=Math.max(c,p.t/2)}}l&&(c=0),r===0?i.ext0=c:i.ext1=c;let h=r?1:-1,u=o+i.dir.x*c*h,d=a+i.dir.z*c*h,f=[u+i.nA.x*(n.t/2),d+i.nA.z*(n.t/2)],g=[u-i.nA.x*(n.t/2),d-i.nA.z*(n.t/2)],x=!(e(f,n)&&e(g,n));r===0?i.cap0=x:i.cap1=x})}return t}function C1(s,t,e,n){let i=new su,r=(p,m,v)=>[s.x1+t.dir.x*p+t.nA.x*v,m,s.z1+t.dir.z*p+t.nA.z*v],o=p=>[t.nA.x*p,0,t.nA.z*p],a=s.t/2,c=If(s.ca),l=If(s.cb),h=-t.ext0,u=t.len+t.ext1,d=[],f=h;for(let p of e){let m=p.u-p.w/2,v=p.u+p.w/2;if(v<=f+1e-4)continue;let y=Math.max(m,f);y>f+1e-4&&d.push({u0:f,u1:y,y0:0,y1:n,base:!0});let _=p.sill||0,S=_+p.h;_>.001&&d.push({u0:y,u1:v,y0:0,y1:Math.min(_,n),base:!1}),S<n-.001&&d.push({u0:y,u1:v,y0:S,y1:n,base:!1}),f=v}u>f+1e-4&&d.push({u0:f,u1:u,y0:0,y1:n,base:!0});for(let p of d)if(!(p.y1-p.y0<1e-4||p.u1-p.u0<1e-4))for(let m of[1,-1]){let v=m*a;if(i.quad(r(p.u0,p.y0,v),r(p.u1,p.y0,v),r(p.u1,p.y1,v),r(p.u0,p.y1,v),o(m),m>0?c:l),p.base&&n>=.12){let S=v,T=v+m*.012;i.quad(r(p.u0,0,T),r(p.u1,0,T),r(p.u1,.08,T),r(p.u0,.08,T),o(m),Kc),i.quad(r(p.u0,.08,S),r(p.u1,.08,S),r(p.u1,.08,T),r(p.u0,.08,T),[0,1,0],Kc),i.quad(r(p.u0,0,S),r(p.u0,0,T),r(p.u0,.08,T),r(p.u0,.08,S),[-t.dir.x,0,-t.dir.z],Kc),i.quad(r(p.u1,0,S),r(p.u1,0,T),r(p.u1,.08,T),r(p.u1,.08,S),[t.dir.x,0,t.dir.z],Kc)}}let g=h,x=(p,m)=>{m-p<1e-4||i.quad(r(p,n,-a),r(m,n,-a),r(m,n,a),r(p,n,a),[0,1,0],iu)};for(let p of e){let m=p.sill||0,v=Math.max(p.u-p.w/2,h),y=Math.min(p.u+p.w/2,u);m<n-.001&&m+p.h>=n-.001&&y>g&&(x(g,v),g=y)}x(g,u),t.cap0&&i.quad(r(h,0,-a),r(h,0,a),r(h,n,a),r(h,n,-a),[-t.dir.x,0,-t.dir.z],iu),t.cap1&&i.quad(r(u,0,-a),r(u,0,a),r(u,n,a),r(u,n,-a),[t.dir.x,0,t.dir.z],iu);for(let p of e){let m=p.u-p.w/2,v=p.u+p.w/2,y=p.sill||0;if(y>=n-.001)continue;let _=Math.max(0,y),S=Math.min(y+p.h,n);m>h+.001&&i.quad(r(m,_,-a),r(m,_,a),r(m,S,a),r(m,S,-a),[t.dir.x,0,t.dir.z],jc),v<u-.001&&i.quad(r(v,_,-a),r(v,_,a),r(v,S,a),r(v,S,-a),[-t.dir.x,0,-t.dir.z],jc),y+p.h<n-.001&&i.quad(r(m,S,-a),r(v,S,-a),r(v,S,a),r(m,S,a),[0,-1,0],jc),y>.001&&i.quad(r(m,_,-a),r(v,_,-a),r(v,_,a),r(m,_,a),[0,1,0],jc)}return i.toGeometry()}function P1(s,t,e){let i=[];i.push([Ft(s,t,.04).translate(s/2,t/2+.008,0),e.leaf]);let r=Math.max(.12,s-.22);for(let[c,l]of[[.16,Math.min(.8,t-.5)],[Math.min(.92,t-.4),t-.14]])if(!(l-c<.1))for(let h of[-1,1])i.push([Ft(r,l-c,.01).translate(s/2,(c+l)/2,h*(.04/2+.003)),e.leaf]);let o=s-.07,a=Math.min(1,t-.15);for(let c of[-1,1])i.push([vt(.024,.024,.012,16).rotateX(Math.PI/2).translate(o,a,c*(.04/2+.006)),e.handle]),i.push([vt(.008,.008,.04,10).rotateX(Math.PI/2).translate(o,a,c*(.04/2+.026)),e.handle]),i.push([Ft(.11,.016,.014).translate(o-.05,a,c*(.04/2+.046)),e.handle]);return i}var Qc=class{constructor(){this.group=new _e,this.group.name="walls",this.entries=new Map,this.mode="cut",this.toCam={x:0,z:1},this.plan=null,this.rooms=[],this.material=new Ke({vertexColors:!0,roughness:.92,metalness:0}),this.clip=new hn(new I(0,-1,0),1e6);let t=[this.clip],e=n=>{let i=new Ke(n);return i.clippingPlanes=t,i};this.mats={frame:e({color:"#f7f4ee",roughness:.5}),leaf:e({color:"#d9bf9a",roughness:.6}),dark:e({color:"#3b3e43",roughness:.45,metalness:.6}),glass:e({color:"#cfe9f3",roughness:.05,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:1.8}),handle:e({color:"#dfe4e8",roughness:.15,metalness:1})},this._needsTargets=!0}setPlan(t){this.plan=t,this.rooms=t.rooms,this.rebuild()}setMode(t){this.mode=t,this._needsTargets=!0}setCamera(t){if(!this.plan)return;let e=this._bounds(),n=t.x-e.cx,i=t.z-e.cz,r=Math.hypot(n,i)||1,o=n/r,a=i/r;o*this.toCam.x+a*this.toCam.z>.9998||(this.toCam={x:o,z:a},this.mode==="cut"&&(this._needsTargets=!0))}_bounds(){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let r of this.plan.walls)t=Math.min(t,r.x1,r.x2),n=Math.max(n,r.x1,r.x2),e=Math.min(e,r.z1,r.z2),i=Math.max(i,r.z1,r.z2);return isFinite(t)?{cx:(t+n)/2,cz:(e+i)/2}:{cx:0,cz:0}}_insideRoom(t,e){for(let n of this.rooms){let i=!1,r=n.poly;for(let o=0,a=r.length-1;o<r.length;a=o++){let c=r[o][0],l=r[o][1],h=r[a][0],u=r[a][1];l>e!=u>e&&t<(h-c)*(e-l)/(u-l)+c&&(i=!i)}if(i)return!0}return!1}rebuild(){let t=this.plan,e=R1(t.walls),n=new Set;for(let i of t.walls){n.add(i.id);let r=this.entries.get(i.id);r||(r={mesh:new kt(new le,this.material),opsGroup:new _e,curH:t.meta.wallHeight,tgtH:t.meta.wallHeight,cut:!1},r.mesh.castShadow=!0,r.mesh.receiveShadow=!0,r.mesh.userData={type:"wall",id:i.id},this.group.add(r.mesh),this.group.add(r.opsGroup),this.entries.set(i.id,r)),r.wall=i,r.info=e.get(i.id),r.ops=t.openings.filter(o=>o.wall===i.id).sort((o,a)=>o.u-a.u),this._rebuildOpenings(r),r.dirty=!0}for(let[i,r]of this.entries)n.has(i)||(this.group.remove(r.mesh),this.group.remove(r.opsGroup),r.mesh.geometry.dispose(),this._disposeOpenings(r),this.entries.delete(i));this._needsTargets=!0,this._targets();for(let i of this.entries.values())i.curH=i.tgtH,this._rebuildMesh(i)}_disposeOpenings(t){for(let e of t.opsGroup.children)e.traverse(n=>n.geometry&&n.geometry.dispose());t.opsGroup.clear()}_rebuildOpenings(t){this._disposeOpenings(t);let e=t.wall,n=e.t/2;for(let i of t.ops){let r=new Map,o=(g,x,p=!1)=>{let m=r.get(x);m||r.set(x,m={geoms:[],shadow:!p}),m.geoms.push(g)},a=(g,x,p,m,v,y)=>Ft(Math.abs(x-g),Math.abs(m-p),Math.abs(y-v)).translate((g+x)/2,(p+m)/2,(v+y)/2),c=i.u-i.w/2,l=i.u+i.w/2,h=i.sill||0,u=i.h,d=this.mats,f=new _e;if(f.userData={type:"opening",id:i.id,wall:e.id},i.kind==="door"||i.kind==="double"||i.kind==="open"){let x=n+.008;o(a(c,c+.035,0,u,-x,x),d.frame),o(a(l-.035,l,0,u,-x,x),d.frame),o(a(c+.035,l-.035,u-.035,u,-x,x),d.frame);let p=.07,m=.014;for(let v of[-1,1]){let y=v*n,_=v*(n+m);o(a(c-p,c,0,u+p,y,_),d.frame),o(a(l,l+p,0,u+p,y,_),d.frame),o(a(c,l,u,u+p,y,_),d.frame)}if(i.kind!=="open"){let v=i.swing||1,y=u-.035-.012,_=(S,T)=>{let C=T==="end"?Math.PI:0,L=T==="end"?v*Math.PI/2:-v*Math.PI/2,M=T==="end"?l-.035-.02:c+.035+.02,b=v*(n-.02);for(let[R,N]of P1(S,y,d))R.rotateY(C+L).translate(M,0,b),o(R,N)};if(i.kind==="double"){let S=(i.w-.07)/2-.004;_(S,"start"),_(S,"end")}else _(i.w-2*.035-.004,i.hinge||"start")}}else if(i.kind==="sliding"){let x=i.w/4,p=.035,m=.028;o(a(c,l,u-.05,u,-n+.01,n-.01),d.dark),o(a(c,l,0,.006,-.045,.045),d.dark);let v=(y,_,S)=>{o(a(y,y+p,.012,u-.05,S-m/2,S+m/2),d.dark),o(a(_-p,_,.012,u-.05,S-m/2,S+m/2),d.dark),o(a(y+p,_-p,.012,.012+p,S-m/2,S+m/2),d.dark),o(a(y+p,_-p,u-.05-p,u-.05,S-m/2,S+m/2),d.dark),o(a(y+p,_-p,.012+p,u-.05-p,S-.005,S+.005),d.glass,!0)};v(c,c+x,.022),v(l-x,l,.022),v(c+.02,c+x+.02,-.022),v(l-x-.02,l-.02,-.022)}else{let x=Math.min(.08,e.t*.6),p=i.style==="white"?d.frame:d.dark;o(a(c,c+.05,h,h+u,-x/2,x/2),p),o(a(l-.05,l,h,h+u,-x/2,x/2),p),o(a(c+.05,l-.05,h+u-.05,h+u,-x/2,x/2),p),o(a(c+.05,l-.05,h,h+.05,-x/2,x/2),p);let m=Math.max(1,Math.round(i.w/.72));for(let v=1;v<m;v++){let y=c+v*i.w/m;o(a(y-.02,y+.02,h+.05,h+u-.05,-x/2+.008,x/2-.008),p)}if(u>1.6){let v=h+u*.66;o(a(c+.05,l-.05,v-.02,v+.02,-x/2+.008,x/2-.008),p)}o(a(c+.05,l-.05,h+.05,h+u-.05,-.006,.006),d.glass,!0),o(a(c-.03,l+.03,h-.03,h,-n-.035,n+.035),d.frame)}for(let[g,x]of r){let p=new kt(lr(x.geoms),g);p.castShadow=x.shadow,p.receiveShadow=!0,p.userData={type:"opening",id:i.id,wall:e.id},f.add(p)}f.position.set(e.x1,0,e.z1),f.rotation.y=Math.atan2(-t.info.dir.z,t.info.dir.x),f.userData.sill=h,f.userData.top=h+u,t.opsGroup.add(f)}}_targets(){let t=this.plan.meta.wallHeight,e=!1;for(let n of this.entries.values()){let i=t;if(this.mode==="half")i=Pf;else if(this.mode==="none")i=.04;else if(this.mode==="cut"){let r=n.wall,o=n.info,a=(r.x1+r.x2)/2,c=(r.z1+r.z2)/2,l=r.t/2+.2,h=this._insideRoom(a+o.nA.x*l,c+o.nA.z*l),u=this._insideRoom(a-o.nA.x*l,c-o.nA.z*l),d=!1;if(h!==u){let f=h?-1:1;d=(o.nA.x*this.toCam.x+o.nA.z*this.toCam.z)*f>(n.cut?.12:.34)}n.cut=d,d&&(i=T1,e=!0)}n.tgtH=i}this.clip.constant=this.mode==="half"?Pf:1e6,this._needsTargets=!1,this.lowered=e}_rebuildMesh(t){t.mesh.geometry.dispose(),t.mesh.geometry=C1(t.wall,t.info,t.ops,t.curH),t.mesh.visible=t.curH>.05;for(let e of t.opsGroup.children)e.visible=t.curH>e.userData.sill+.25}update(t){if(!this.plan)return!1;let e=!1;this._needsTargets&&(this._targets(),e=!0);let n=1-Math.exp(-t*14);for(let i of this.entries.values()){let r=i.tgtH-i.curH;if(Math.abs(r)<.004){r!==0&&(i.curH=i.tgtH,this._rebuildMesh(i),e=!0);continue}i.curH+=r*n,this._rebuildMesh(i),e=!0}return e}settle(){if(this.plan){this._targets();for(let t of this.entries.values())t.curH=t.tgtH,this._rebuildMesh(t)}}pickables(){let t=[];for(let e of this.entries.values()){e.mesh.visible&&t.push(e.mesh);for(let n of e.opsGroup.children)n.visible&&t.push(...n.children)}return t}entry(t){return this.entries.get(t)}};function I1(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=s[n][0]*s[e][1]-s[e][0]*s[n][1];return Math.abs(t)/2}function D1(s){let t=0,e=0,n=0;for(let i=0,r=s.length-1;i<s.length;r=i++){let o=s[r][0]*s[i][1]-s[i][0]*s[r][1];t+=o,e+=(s[r][0]+s[i][0])*o,n+=(s[r][1]+s[i][1])*o}return Math.abs(t)<1e-9?[s[0][0],s[0][1]]:[e/(3*t),n/(3*t)]}function Df(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let o=e[i][0],a=e[i][1],c=e[r][0],l=e[r][1];a>t!=l>t&&s<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n}var tl=class{constructor(){this.group=new _e,this.group.name="rooms",this.entries=new Map,this.plan=null}setPlan(t){this.plan=t;let e=new Set;for(let n of t.rooms){e.add(n.id);let i=this.entries.get(n.id);i||(i={mesh:new kt(new le,null)},i.mesh.receiveShadow=!0,i.mesh.userData={type:"room",id:n.id},this.group.add(i.mesh),this.entries.set(n.id,i)),i.room=n,i.mesh.geometry.dispose(),i.mesh.geometry=this._geometry(n.poly),i.mesh.material=Rf(n.floor),i.area=this.areaOf(n);let r=D1(n.poly);i.center=Df(r[0],r[1],n.poly)?r:n.poly[0]}for(let[n,i]of this.entries)e.has(n)||(this.group.remove(i.mesh),i.mesh.geometry.dispose(),this.entries.delete(n))}_geometry(t){let e=t.map(c=>new ot(c[0],c[1])),n=Mn.triangulateShape(e,[]),i=[],r=[],o=[];for(let c of n){let[l,h,u]=c.map(f=>t[f]);(h[0]-l[0])*(u[1]-l[1])-(h[1]-l[1])*(u[0]-l[0])>0&&([h,u]=[u,h]);for(let f of[l,h,u])i.push(f[0],0,f[1]),r.push(f[0],f[1]),o.push(0,1,0)}let a=new le;return a.setAttribute("position",new Vt(i,3)),a.setAttribute("normal",new Vt(o,3)),a.setAttribute("uv",new Vt(r,2)),a}areaOf(t){let e=I1(t.poly),n=this.plan.walls;for(let i=0,r=t.poly.length-1;i<t.poly.length;r=i++){let o=t.poly[r][0],a=t.poly[r][1],c=t.poly[i][0],l=t.poly[i][1],h=Math.hypot(c-o,l-a),u=(o+c)/2,d=(a+l)/2,f=null,g=.16;for(let x of n){let p=x.x2-x.x1,m=x.z2-x.z1,v=p*p+m*m;if(v<1e-9)continue;let y=((u-x.x1)*p+(d-x.z1)*m)/v;y=Math.max(0,Math.min(1,y));let _=Math.hypot(u-(x.x1+p*y),d-(x.z1+m*y));_<g&&(g=_,f=x)}f&&(e-=h*f.t/2)}return Math.max(0,e)}totalArea(){let t=0;for(let e of this.entries.values())t+=e.area;return t}roomAt(t,e){for(let n of this.entries.values())if(Df(t,e,n.room.poly))return n.room;return null}pickables(){return[...this.entries.values()].map(t=>t.mesh)}};var ve={oak:"#c79a66",white:"#f1ede4",oat:"#d8cdb9",terracotta:"#c4866a",sage:"#8fa39a",charcoal:"#3a3d42",ink:"#15181c"},L1=s=>Math.max(0,Math.min(1,s));function U1(s){let t=String(s).trim().replace("#","");t.length===3&&(t=t.split("").map(n=>n+n).join(""));let e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}var N1=(s,t,e)=>"#"+[s,t,e].map(n=>Math.round(L1(n/255)*255).toString(16).padStart(2,"0")).join("");function Fi(s,t){let[e,n,i]=U1(s),r=t>=0?255:0,o=Math.abs(t);return N1(e+(r-e)*o,n+(r-n)*o,i+(r-i)*o)}function F1(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jt(s,t=1,e=null){let n=s.index?s.toNonIndexed():s,i=n.attributes.position,r=n.attributes.uv;for(let o=0;o<i.count;o+=3){let a=i.getX(o),c=i.getY(o),l=i.getZ(o),h=i.getX(o+1),u=i.getY(o+1),d=i.getZ(o+1),f=i.getX(o+2),g=i.getY(o+2),x=i.getZ(o+2),p=Math.abs((u-c)*(x-l)-(d-l)*(g-c)),m=Math.abs((d-l)*(f-a)-(h-a)*(x-l)),v=Math.abs((h-a)*(g-c)-(u-c)*(f-a)),y=m>=p&&m>=v,_=!y&&p>=v,S=e==="y"?!y:e==="z"?y:!1;for(let T=0;T<3;T++){let C=i.getX(o+T),L=i.getY(o+T),M=i.getZ(o+T),b=y?C:_?M:C,R=y?M:L;if(S){let N=b;b=R,R=N}r.setXY(o+T,b*t,R*t)}}return n}function ou(s,t,e,n=.55,i=.55,r=18,o=10){let a=new di(1,r,o),c=a.attributes.position,l=a.attributes.normal,h=(g,x)=>Math.sign(g)*Math.pow(Math.abs(g),x),u=s/2,d=t/2,f=e/2;for(let g=0;g<c.count;g++){let x=c.getX(g),p=c.getY(g),m=c.getZ(g),v=Math.hypot(x,m),y=Math.max(-1,Math.min(1,p)),_=v>1e-6?x/v:1,S=v>1e-6?m/v:0;c.setXYZ(g,u*h(v,n)*h(_,i),d*h(y,n),f*h(v,n)*h(S,i));let T=h(v,2-n)*h(_,2-i)/u,C=h(y,2-n)/d,L=h(v,2-n)*h(S,2-i)/f,M=Math.hypot(T,C,L)||1;l.setXYZ(g,T/M,C/M,L/M)}return a}var Xe=(s,t,e,n=.3,i=20,r=10)=>jt(ou(s,t,e,n,n,i,r),1.2);function ys(s,t,e,n,i,r,o,a){let c=jt(ou(s,t,e,.6,.6),1.2);return E(c,0,0,0,o,0,0),E(c,n,i,r,0,a,0)}function Of(s,t,e=5){let n=s.length,i=[];for(let r=0;r<n;r++){let o=Array.isArray(t)?t[r]:t,a=s[r],c=s[(r+n-1)%n],l=s[(r+1)%n];if(!o){i.push([a[0],a[1]]);continue}let h=[c[0]-a[0],c[1]-a[1]],u=[l[0]-a[0],l[1]-a[1]],d=Math.hypot(h[0],h[1]),f=Math.hypot(u[0],u[1]),g=[h[0]/d,h[1]/d],x=[u[0]/f,u[1]/f],p=Math.acos(Math.max(-1,Math.min(1,g[0]*x[0]+g[1]*x[1]))),m=Math.min(o/Math.tan(p/2),d/2,f/2),v=m*Math.tan(p/2),y=g[0]+x[0],_=g[1]+x[1],S=Math.hypot(y,_)||1,T=v/Math.sin(p/2),C=[a[0]+y/S*T,a[1]+_/S*T],L=[a[0]+g[0]*m,a[1]+g[1]*m],M=[a[0]+x[0]*m,a[1]+x[1]*m],b=Math.atan2(L[1]-C[1],L[0]-C[0]),R=Math.atan2(M[1]-C[1],M[0]-C[0])-b;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;for(let N=0;N<=e;N++){let O=b+R*N/e;i.push([C[0]+Math.cos(O)*v,C[1]+Math.sin(O)*v])}}return i}var il=(s,t,e,n=6)=>Of([[-s/2,-t/2],[s/2,-t/2],[s/2,t/2],[-s/2,t/2]],e,n),ru=(s,t=32)=>Array.from({length:t},(e,n)=>[Math.cos(n/t*Math.PI*2)*s,Math.sin(n/t*Math.PI*2)*s]);function Lf(s,t,e,n=10,i=0){let r=[],o=i+s;for(let a=0;a<=n;a++){let c=-e+2*e*a/n;r.push([(s+t/2)*Math.sin(c),o-(s+t/2)*Math.cos(c)])}for(let a=n;a>=0;a--){let c=-e+2*e*a/n;r.push([(s-t/2)*Math.sin(c),o-(s-t/2)*Math.cos(c)])}return r}function Yn(s,t,e=.006,n={}){let{bottom:i=!0,swap:r=!1,uvs:o=1}=n,a=[];for(let M=0;M<s.length;M++){let b=s[M],R=s[(M+1)%s.length];Math.hypot(R[0]-b[0],R[1]-b[1])>1e-6&&a.push([b[0],b[1]])}let c=0;for(let M=0;M<a.length;M++){let b=a[M],R=a[(M+1)%a.length];c+=b[0]*R[1]-R[0]*b[1]}c<0&&a.reverse();let l=a.length,h=[];for(let M=0;M<l;M++){let b=a[M],R=a[(M+1)%l],N=R[0]-b[0],O=R[1]-b[1],z=Math.hypot(N,O)||1;h.push([O/z,-N/z])}let u=[],d=new Array(l),f=new Array(l);for(let M=0;M<l;M++){let b=h[(M+l-1)%l],R=h[M],N=b[0]*R[0]+b[1]*R[1],O=1/Math.max(.3,1+N);if(u.push([(b[0]+R[0])*O,(b[1]+R[1])*O]),N>.7){let z=b[0]+R[0],G=b[1]+R[1],V=Math.hypot(z,G)||1,j=[z/V,G/V];d[M]=j,f[(M+l-1)%l]=j}else d[M]=R,f[(M+l-1)%l]=b}let g=[],x=[],p=[],m=M=>{g.push(M.p[0],M.p[1],M.p[2]),x.push(M.n[0],M.n[1],M.n[2]),p.push(r?M.t[1]:M.t[0],r?M.t[0]:M.t[1])},v=(M,b,R)=>{m(M),m(b),m(R)},y=Math.max(0,Math.min(e,t/2-1e-4)),_=Math.SQRT1_2,S=(M,b,R,N,O,z,G)=>{let V=Math.sqrt(Math.max(0,1-z*z));return{p:[M[0]-b[0]*R,N,M[1]-b[1]*R],n:[O[0]*V,z,O[1]*V],t:[G*o,N*o]}},T=0;for(let M=0;M<l;M++){let b=(M+1)%l,R=a[M],N=a[b],O=d[M],z=f[M],G=u[M],V=u[b],j=T,W=T+Math.hypot(N[0]-R[0],N[1]-R[1]);T=W;let tt=y>0?[[S(R,G,0,0,O,0,j),S(N,V,0,0,z,0,W)],[S(R,G,0,t-y,O,0,j),S(N,V,0,t-y,z,0,W)],[S(R,G,y*(1-_),t-y*(1-_),O,_,j),S(N,V,y*(1-_),t-y*(1-_),z,_,W)],[S(R,G,y,t,O,1,j),S(N,V,y,t,z,1,W)]]:[[S(R,G,0,0,O,0,j),S(N,V,0,0,z,0,W)],[S(R,G,0,t,O,0,j),S(N,V,0,t,z,0,W)]];for(let at=0;at+1<tt.length;at++){let pt=tt[at][0],Ut=tt[at][1],$t=tt[at+1][1],se=tt[at+1][0];v(pt,$t,Ut),v(pt,se,$t)}}let C=(M,b,R)=>{let N=Mn.triangulateShape(M.map(O=>new ot(O[0],O[1])),[]);for(let O of N){let z=M[O[0]],G=M[O[1]],V=M[O[2]],W=(G[0]-z[0])*(V[1]-z[1])-(G[1]-z[1])*(V[0]-z[0])<0===R?[z,G,V]:[z,V,G];for(let tt of W)m({p:[tt[0],b,tt[1]],n:[0,R?1:-1,0],t:[tt[0]*o,tt[1]*o]})}};C(a.map((M,b)=>[M[0]-u[b][0]*y,M[1]-u[b][1]*y]),t,!0),i&&C(a,0,!1);let L=new le;return L.setAttribute("position",new Vt(g,3)),L.setAttribute("normal",new Vt(x,3)),L.setAttribute("uv",new Vt(p,2)),L}var O1=(s,t,e,n=.05,i=.008,r=6)=>Yn(il(s,t,n,r),e,i);function cn(s,t,e,n,i,r,o,a=.026,c=.018,l=12,h=null){let u=e-r,d=n,f=i-o,g=Math.hypot(u,d,f),x=Math.atan2(f,d),p=-Math.asin(u/g),m=c*Math.sin(Math.acos(d/g));if(s.add(E(jt(vt(a,c,g,l),1,"y"),(e+r)/2,n/2+m,(i+o)/2,x,0,p),t),h){let v=.036/g;s.add(E(vt(c+.003,c+.002,.036,l),r+u*v/2,d*v/2+m,o+f*v/2,x,0,p),h)}}function el(s,t,e,n,i,r=.12,o=!1,a=.011,c=.0045){let l=vt(c,c,r,8);s.add(o?E(l,e,n,i+a+c):E(l,e,n,i+a+c,0,0,Math.PI/2),t);let h=r/2-c*2.2;for(let u of[-1,1]){let d=vt(c*.8,c*.8,a,6);s.add(E(d,o?e:e+u*h,o?n+u*h:n,i+a/2,Math.PI/2),t)}}function Uf(s,t,e,n,i,r=.009,o=.005){s.add(E(vt(r*.5,r*.5,o,6),e,n,i+o/2,Math.PI/2),t),s.add(E(an(r,8,6),e,n,i+o+r*.5,0,0,0,1,1,.7),t)}function mn(s,t,e,n,i,r,o,a,c,l={}){let{ry:h=0,rz:u=0,lying:d=!1}=l,f=.003,g=.004,x=[[Ft(f,a,c),-o/2+f/2,0,0,t],[Ft(f,a,c),o/2-f/2,0,0,t],[Ft(o,a,g),0,0,c/2-g/2,t],[Ft(o-2*f,a-.008,c-g-.004),0,-.002,-g/2+.001,e]];for(let[p,m,v,y,_]of x)E(p,m,v,y),d?s.add(E(p,n,i+o/2,r,0,h,Math.PI/2),_):s.add(E(p,n,i+a/2,r,0,h,u),_)}function nl(s,t,e,n,i,r,o,a,c=!0){let l=F1(a),h=n;for(;;){let u=.024+l()*.022,d=.19+l()*.075,f=.16+l()*.05;if(h+u>i-(c?.085:0))break;mn(s,t[Math.floor(l()*t.length)],e,h+u/2,r,o-f/2,u,d,f),h+=u+.0015}c&&mn(s,t[Math.floor(l()*t.length)],e,h+.026/2+.014,r,o-.18/2,.026,.23,.18,{rz:-.22})}function Nf(s,t,e,n,i,r,o=1,a=11){let c=[[0,0],[.036,0],[.05,.068],[.054,.072],[.054,.086],[.047,.086],[.044,.07],[0,.07]];s.add(E(Se(c.map(([l,h])=>[l*o,h*o]),16),n,i,r),t);for(let l=0;l<a;l++){let h=l/a*Math.PI*2+l%2*.4,u=.45+l*7%5*.17,d=(.085+l*13%4*.015)*o,f=an(.5,8,5);E(f,0,0,0,0,0,0,.036*o,.01*o,d),E(f,0,0,d/2),E(f,0,0,0,-u,0,0),s.add(E(f,n,i+.068*o,r,0,h,0),e)}}function vs(s,t,e,n,i,r=1,o=0){let a=o===1?[[0,0],[.03,0],[.052,.012],[.074,.036],[.08,.05],[.074,.05],[.064,.03],[0,.03]]:[[0,0],[.028,0],[.046,.03],[.05,.065],[.04,.11],[.022,.14],[.02,.165],[.027,.18],[.021,.18],[.016,.165],[0,.165]];s.add(E(Se(a.map(([c,l])=>[c*r,l*r]),16),e,n,i),t)}function Ff(s,{W:t,H:e,color:n,pillows:i=2,panels:r=4}){let o=D.fabric(n),a=D.fabric(ve.white),c=D.fabric(ve.oat),l=D.fabric(ve.terracotta),h=D.fabric(Fi(n,-.35)),u=D.wood(ve.oak),d=-t/2;for(let v of[-1,1])for(let y of[-1,1])cn(s,u,v*(t/2-.08),.1,y*.88,v*(t/2-.07),y*.89,.032,.024);s.add(E(jt(Z(t-.02,.2,1.9,.02,2),1,"x"),0,.2,.04),u),s.add(E(jt(Z(t,e-.1,.04,.012,1),1,"y"),0,.1+(e-.1)/2,-.98),u);let f=(t-.04)/r,g=e-.36;for(let v=0;v<r;v++)s.add(E(Xe(f-.006,g,.07,.25),d+.02+f/2+v*f,.3+g/2,-.93),c);s.add(E(jt(Z(t-.1,.22,1.86,.05,2),1.2),0,.39,.045),a);let x=t-.04,p=1.36/4;for(let v=0;v<4;v++)s.add(E(Xe(x,.17,p),0,.525,-.38+p/2+v*p),o);s.add(E(jt(Z(x+.02,.06,.27,.03,2),1.2),0,.615,-.27),a);let m=i===2?(t-.1)/4:0;for(let v of i===2?[-1,1]:[0])s.add(E(jt(ou(.68,.15,.4,.55,.6),1.2),v*m,.575,-.66,.22,0,0),a),s.add(ys(.4,.12,.4,v*m*.95,.66,-.47,.55,-v*.12),l);s.add(E(jt(Z(x+.03,.045,.4,.02,2),1.2),0,.632,.74),h);for(let v of[-1,1])s.add(E(jt(Z(.04,.17,.4,.02,2),1.2),v*(x/2-.002),.58,.74),h)}var Bf=[{id:"sofa-3",name:"\u4E09\u4EBA\u6C99\u53D1",cat:"living",w:2.2,d:.95,h:.82,colors:["#8d9aa6","#c9b79c","#5f7f7a"],build({color:s="#8d9aa6"}={}){let t=new Nt,e=D.fabric(s),n=D.fabric(Fi(s,-.2)),i=D.wood(ve.oak),r=D.fabric(ve.terracotta),o=D.fabric("#ece5d8"),a=2.2,c=.95,l=.18,h=.15,u=.1,d=.17,f=u+d,g=a-l*2,x=.012,p=3,m=(g-x*(p-1))/p;t.add(E(jt(Z(a-.04,d,c-.03,.03,2),1.2),0,u+d/2,0),n),t.add(E(jt(Z(g+.04,.48,h,.05,2),1.2),0,f+.24,-c/2+h/2),n);for(let _ of[-1,1])t.add(E(Xe(l,.5,c),_*(a-l)/2,u+.25,0),e);let v=-c/2+h-.01,y=c/2-.005;for(let _=0;_<p;_++){let S=-g/2+m/2+_*(m+x);t.add(E(Xe(m,.17,y-v),S,f+.085,(v+y)/2),e),t.add(E(Xe(m,.4,.19),S,.62,-c/2+h+.12,-.16),e)}t.add(ys(.38,.14,.36,-g/2+.2,.6,.04,1.15,.3),r),t.add(ys(.38,.14,.36,g/2-.2,.6,.04,1.15,-.3),o);for(let _ of[-1,1])for(let S of[-1,1])cn(t,i,_*.98,u,S*.38,_*1,S*.4);return t.build("sofa-3")}},{id:"sofa-l",name:"L \u578B\u8F6C\u89D2\u6C99\u53D1",cat:"living",w:2.5,d:3.67,h:.82,colors:["#c9b79c","#8d9aa6","#5f7f7a"],build({color:s="#c9b79c"}={}){let t=new Nt,e=D.fabric(s),n=D.fabric(Fi(s,-.2)),i=D.wood(ve.oak),r=D.fabric(ve.terracotta),o=D.fabric("#ece5d8"),a=D.fabric(ve.sage),c=-1.25,l=1.25,h=-1.835,u=1.835,d=.18,f=.18,g=.1,x=.1,p=.17,m=x+p,v=.012,y=3,_=c+d,S=l-g,T=l-.76,C=h+1.04,L=u-d,M=[[c+.015,h+.015],[l-.015,h+.015],[l-.015,u-.015],[T+.015,u-.015],[T+.015,C+.015],[c+.015,C+.015]];t.add(E(jt(Yn(M,p,.012),1.2),0,x,0),n);let b=Of([[_-.02,h],[l,h],[l,L+.02],[S,L+.02],[S,h+f],[_-.02,h+f]],[0,.06,0,0,.03,0],5);t.add(E(jt(Yn(b,.48,.02),1.2),0,m,0),n),t.add(E(Xe(d,.5,1.04),c+d/2,x+.25,h+.52),e),t.add(E(Xe(.76,.5,d),l-.38,x+.25,u-d/2),e);let R=(S-_-v*(y-1))/y,N=h+f-.01,O=C-.005;for(let at=0;at<y;at++){let pt=_+R/2+at*(R+v);t.add(E(Xe(R,.17,O-N),pt,m+.085,(N+O)/2),e),t.add(E(Xe(R,.4,.19),pt,.62,h+f+.12,-.16),e)}let z=(L-C-v*y)/y,G=T+.005,V=S-.005;for(let at=0;at<y;at++){let pt=C+v+z/2+at*(z+v);t.add(E(Xe(V-G,.17,z),(G+V)/2,m+.085,pt),e),t.add(E(Xe(.15,.4,z),S-.111,.62,pt,0,0,-.16),e)}let j=h+f+.25,W=C-v;t.add(E(Xe(.15,.4,W-j),S-.111,.62,(j+W)/2,0,0,-.16),e),t.add(ys(.38,.14,.38,.84,.62,-1.32,1.1,-Math.PI/4),r),t.add(ys(.36,.14,.36,_+.2,.6,-1,1.15,.45),o),t.add(ys(.36,.14,.36,.8,.6,L-.2,1.15,-.9),a);let tt=[[c+.09,h+.09],[l-.09,h+.09],[l-.09,u-.09],[T+.09,u-.09],[T+.09,C-.09],[c+.09,C-.09],[.1,h+.09],[l-.09,.45]];for(let[at,pt]of tt){let Ut=Math.sign(at)||0,$t=Math.sign(pt-.5)||0;cn(t,i,at,x,pt,at+Ut*.02,pt+$t*.02)}return t.build("sofa-l")}},{id:"armchair",name:"\u5355\u4EBA\u6C99\u53D1",cat:"living",w:.8,d:.85,h:.8,colors:["#c9b79c","#5f7f7a","#8d9aa6"],build({color:s="#c9b79c"}={}){let t=new Nt,e=D.fabric(s),n=D.fabric(Fi(s,-.2)),i=D.wood(ve.oak),r=D.fabric(ve.terracotta),o=.8,a=.85,c=.14,l=.13,h=.12,u=.15,d=h+u,f=o-c*2;t.add(E(jt(Z(o-.04,u,a-.03,.03,2),1.2),0,h+u/2,0),n),t.add(E(jt(Z(f+.04,.46,l,.05,2),1.2),0,d+.23,-a/2+l/2),n);for(let p of[-1,1])t.add(E(Xe(c,.48,a),p*(o-c)/2,h+.24,0),e);let g=-a/2+l-.01,x=a/2-.005;t.add(E(Xe(f-.01,.17,x-g),0,d+.085,(g+x)/2),e),t.add(E(Xe(f-.01,.38,.19),0,.61,-a/2+l+.12,-.16),e),t.add(ys(.34,.12,.24,0,.56,.03,1,0),r);for(let p of[-1,1])for(let m of[-1,1])cn(t,i,p*.33,h,m*.36,p*.35,m*.38,.024,.017);return t.build("armchair")}},{id:"coffee-table",name:"\u8336\u51E0",cat:"living",w:.85,d:1.25,h:.42,colors:["#e9e5dc","#cfc8bb","#6b6f73"],build({color:s="#e9e5dc"}={}){let t=new Nt,e=D.stone(s),n=D.wood(ve.oak),i=D.brass(),r=D.ceramic(),o=D.leaf(),a=D.matte("#5f7f7a"),c=D.matte(ve.terracotta),l=D.matte("#f3efe6");t.add(E(O1(.85,1.25,.04,.09,.008),0,.38,0),e);for(let h of[-1,1])for(let u of[-1,1])cn(t,n,h*.34,.38,u*.54,h*.37,u*.57,.024,.016);for(let h of[-1,1])t.add(E(jt(Z(.66,.045,.022,.006,1),1,"x"),0,.3575,h*.54),n),t.add(E(jt(Z(.022,.045,1.06,.006,1),1,"z"),h*.34,.3575,0),n);return t.add(E(Yn(il(.7,1.1,.05),.022,.006,{swap:!0}),0,.13,0),n),t.add(E(Yn(ru(.15,28),.008,.003),-.14,.42,-.2),i),t.add(E(Qe(.148,.007,6,28),-.14,.428,-.2),i),vs(t,r,-.17,.428,-.23,.62),mn(t,a,l,.17,.42,.36,.028,.26,.19,{lying:!0,ry:.12}),mn(t,c,l,.17,.448,.36,.022,.24,.17,{lying:!0,ry:-.2}),Nf(t,r,o,.17,.42,-.38,1.1),t.build("coffee-table")}},{id:"side-table",name:"\u8FB9\u51E0",cat:"living",w:.6,d:.6,h:.55,colors:["#c79a66","#8a6244","#dcc09a"],build({color:s="#c79a66"}={}){let t=new Nt,e=D.wood(s),n=D.brass();t.add(E(Yn(ru(.3,40),.03,.008),0,.52,0),e),t.add(E(Yn(ru(.222,32),.016,.005),0,.19,0),e);for(let i of[-Math.PI/2,Math.PI/6,5*Math.PI/6])cn(t,e,Math.cos(i)*.19,.525,Math.sin(i)*.19,Math.cos(i)*.255,Math.sin(i)*.255,.02,.013,10,n);return t.build("side-table")}},{id:"tv-console",name:"\u7535\u89C6\u67DC",cat:"living",w:2,d:.45,h:1.3,colors:["#e9e4da","#8d9aa6","#5f7f7a"],build({color:s="#e9e4da"}={}){let t=new Nt,e=D.satin(s),n=D.wood(ve.oak),i=D.brass(),r=D.darkMetal(),o=D.gloss(ve.ink),a=D.matte("#5f7f7a"),c=D.matte("#f3efe6"),l=D.ceramic(),h=.14,u=h,d=.5,f=.185,g=.024;for(let x of[-1,1])for(let p of[-1,1])cn(t,n,x*.9,h,p*.15,x*.93,p*.17,.026,.018);t.add(E(Z(1.99,g,.41,.008,1),0,u+g/2,-.02),e),t.add(E(Z(2,.026,.45,.01,1),0,d-.013,0),e);for(let x of[-1,1])t.add(E(Z(g,.31,.41,.008,1),x*.983,.32,-.02),e),t.add(E(Z(.02,.31,.39,.006,1),x*.33,.32,-.025),e);t.add(E(Z(1.95,.31,.012,.004,1),0,.32,-.212),e),t.add(E(Z(.64,.018,.37,.006,1),0,.32,-.035),e);for(let x of[-1,1])t.add(E(Z(.628,.301,.018,.006,1),x*.658,.3195,f+.009),e),el(t,i,x*.658,.435,f+.018,.14,!1,.011,.0045);return t.add(E(Z(.34,.05,.24,.008,1),-.08,.189,-.03),r),mn(t,a,c,.13,.329,-.03,.03,.24,.17,{lying:!0,ry:.06}),vs(t,l,-.2,.329,-.03,.7),t.add(E(Z(.46,.014,.22,.006,1),0,.507,-.06),r),t.add(E(Z(.07,.07,.03,.006,1),0,.545,-.085),r),t.add(E(Z(1.32,.74,.03,.008,1),0,.93,-.085),r),t.add(E(Z(1.29,.71,.006,.003,1),0,.93,-.069),o),t.build("tv-console")}},{id:"dining-table",name:"\u9910\u684C",cat:"living",w:1.6,d:.9,h:.75,colors:["#c79a66","#8a6244","#dcc09a"],build({color:s="#c79a66"}={}){let t=new Nt,e=D.wood(s),n=D.fabric("#e9e2d3"),i=D.fabric(ve.sage);t.add(E(Yn(il(1.6,.9,.07),.04,.01),0,.71,0),e);for(let r of[-1,1])for(let o of[-1,1])cn(t,e,r*.7,.71,o*.35,r*.745,o*.395,.034,.024,14);for(let r of[-1,1])t.add(E(jt(Z(1.36,.07,.024,.006,1),1,"x"),0,.675,r*.34),e),t.add(E(jt(Z(.024,.07,.66,.006,1),1,"z"),r*.69,.675,0),e);t.add(E(jt(Z(1.5,.006,.28,.003,1),1.2),0,.752,0),n);for(let r of[-1,1])t.add(E(jt(Z(.025,.007,.28,.003,1),1.2),r*.66,.7525,0),i);return t.build("dining-table")}},{id:"dining-chair",name:"\u9910\u6905",cat:"living",w:.46,d:.5,h:.85,colors:["#8d9aa6","#c9b79c","#5f7f7a"],build({color:s="#8d9aa6"}={}){let t=new Nt,e=D.wood(ve.oak),n=D.fabric(s);for(let r of[-1,1])cn(t,e,r*.185,.43,.215,r*.19,.22,.017,.013,10),cn(t,e,r*.185,.85,-.232,r*.19,-.215,.013,.018,10),t.add(E(jt(Z(.016,.02,.4,.005,1),1,"z"),r*.187,.17,0),e);t.add(E(jt(Z(.4,.04,.4,.008,1),1,"x"),0,.43,0),e),t.add(E(Xe(.44,.055,.43),0,.465,.01),n);let i=Yn(Lf(.32,.046,.62,8,0),.26,.018);return E(i,0,-.13,0),t.add(E(jt(i,1.2),0,.72,-.205,-.14,0,0),n),t.build("dining-chair")}},{id:"bookshelf",name:"\u4E66\u67B6",cat:"living",w:.9,d:.35,h:1.9,colors:["#c79a66","#dcc09a","#8a6244"],build({color:s="#c79a66"}={}){let t=new Nt,e=D.wood(s),n=D.wood(Fi(s,-.25)),i=[D.matte("#5f7f7a"),D.matte(ve.terracotta),D.matte("#e6dccb")],r=D.matte("#f3efe6"),o=D.ceramic(),a=D.leaf(),c=.9,l=.022,h=0,u=c-2*l,d=.13;for(let x of[-1,1])t.add(E(jt(Z(l,1.82,.35,.008,1),1,"y"),x*(c-l)/2,.99,h),e);t.add(E(jt(Z(u,l,.35,.006,1),1,"x"),0,1.9-l/2,h),e),t.add(E(jt(Z(u,l,.35,.006,1),1,"x"),0,.091,h),e),t.add(E(Z(u,1.78,.008,.002,1),0,.99,-.168),n),t.add(E(Z(u,.08,.3,.004,1),0,.04,-.025),n);for(let x of[.45,.8,1.15,1.5])t.add(E(jt(Z(u,.02,.31,.006,1),1,"x"),0,x,-.02),e);nl(t,i,r,-.42,0,.102,d,11),t.add(E(Z(.28,.2,.25,.012,1),.25,.202,-.02),i[2]),vs(t,o,-.3,.46,-.01,.95),mn(t,i[0],r,-.03,.46,-.01,.03,.25,.18,{lying:!0,ry:.05}),mn(t,i[1],r,-.03,.49,-.01,.026,.24,.17,{lying:!0,ry:-.08}),mn(t,i[2],r,-.03,.516,-.01,.022,.22,.16,{lying:!0,ry:.1}),nl(t,i,r,.14,.42,.46,d,23,!1),nl(t,i,r,-.42,.12,.81,d,37),Nf(t,o,a,.3,.81,-.01,1.05);let f=Z(.2,.26,.016,.004,1),g=Z(.15,.21,.004,.001,1);return E(g,0,0,.008),t.add(E(f,-.27,1.29,-.09,-.14,0,0),e),t.add(E(g,-.27,1.29,-.09,-.14,0,0),i[1]),mn(t,i[2],r,.03,1.16,-.01,.028,.25,.18,{lying:!0,ry:-.06}),mn(t,i[0],r,.03,1.188,-.01,.024,.23,.17,{lying:!0,ry:.09}),vs(t,o,.3,1.16,-.01,.9,1),nl(t,i,r,-.42,-.1,1.51,d,53),vs(t,o,.08,1.51,-.01,1.1),mn(t,i[1],r,.3,1.51,-.01,.03,.24,.18,{lying:!0,ry:.07}),mn(t,i[2],r,.3,1.54,-.01,.024,.22,.16,{lying:!0,ry:-.12}),t.build("bookshelf")}},{id:"shoe-cabinet",name:"\u7384\u5173\u67DC",cat:"living",w:1,d:.35,h:1.05,colors:["#e9e4da","#8fa39a","#c9b79c"],build({color:s="#e9e4da"}={}){let t=new Nt,e=D.satin(s),n=D.wood(ve.oak),i=D.brass(),r=D.ceramic(),o=D.matte("#5f7f7a"),a=D.matte(ve.terracotta),c=D.matte("#f3efe6"),l=.14;for(let u of[-1,1])for(let d of[-1,1])cn(t,n,u*.44,l,d*.11,u*.46,d*.125,.024,.016);t.add(E(Z(.99,.66,.315,.012,1),0,.47,-.0175),e);let h=(.99-.016)/3;for(let u=-1;u<=1;u++){let d=u*(h+.004);t.add(E(Z(h,.648,.018,.006,1),d,.47,.149),e),Uf(t,i,d,.74,.158,.009,.005)}for(let u of[-1,1])t.add(E(Z(.02,.19,.315,.006,1),u*.485,.895,-.0175),e);return t.add(E(Z(.95,.19,.012,.004,1),0,.895,-.169),e),t.add(E(jt(Z(1,.025,.35,.008,1),1,"x"),0,.9875,0),n),vs(t,r,.27,1,.01,.95,1),mn(t,o,c,-.26,1,0,.026,.24,.17,{lying:!0,ry:.1}),mn(t,a,c,-.26,1.026,0,.02,.22,.16,{lying:!0,ry:-.15}),t.build("shoe-cabinet")}},{id:"pouf",name:"\u811A\u51F3",cat:"living",w:.5,d:.5,h:.4,colors:["#c9b79c","#5f7f7a","#c47f5a"],build({color:s="#c9b79c"}={}){let t=new Nt,e=D.fabric(s),n=D.fabric(Fi(s,-.25)),i=D.wood(ve.oak);t.add(E(vt(.19,.19,.03,28),0,.015,0),i);let r=[[0,.03],[.17,.03],[.222,.05],[.247,.1],[.25,.2],[.245,.29],[.222,.345],[.17,.38],[.1,.396],[0,.4]];return t.add(jt(Se(r,32),1.2),e),t.add(E(Qe(.243,.006,5,36),0,.1,0),n),t.add(E(Qe(.222,.006,5,36),0,.345,0),n),t.add(E(an(.024,10,6),0,.396,0,0,0,0,1,.35,1),n),t.build("pouf")}},{id:"bed-double",name:"\u53CC\u4EBA\u5E8A",cat:"bedroom",w:1.8,d:2,h:1,colors:["#8d9aa6","#c9b79c","#5f7f7a"],build({color:s="#8d9aa6"}={}){let t=new Nt;return Ff(t,{W:1.8,H:1,color:s,pillows:2,panels:4}),t.build("bed-double")}},{id:"bed-single",name:"\u5355\u4EBA\u5E8A",cat:"bedroom",w:1.2,d:2,h:.9,colors:["#c9b79c","#8d9aa6","#5f7f7a"],build({color:s="#c9b79c"}={}){let t=new Nt;return Ff(t,{W:1.2,H:.9,color:s,pillows:1,panels:3}),t.build("bed-single")}},{id:"nightstand",name:"\u5E8A\u5934\u67DC",cat:"bedroom",w:.45,d:.4,h:.5,colors:["#e9e4da","#8fa39a","#c9b79c"],build({color:s="#e9e4da"}={}){let t=new Nt,e=D.satin(s),n=D.satin(Fi(s,-.12)),i=D.wood(ve.oak),r=D.brass();for(let o of[-1,1])for(let a of[-1,1])cn(t,i,o*.185,.15,a*.15,o*.195,a*.16,.02,.014);t.add(E(Z(.44,.325,.36,.012,1),0,.3125,-.015),n),t.add(E(jt(Z(.45,.025,.4,.008,1),1,"x"),0,.4875,0),i);for(let o of[.235,.395])t.add(E(Z(.42,.15,.018,.006,1),0,o,.174),e),el(t,r,0,o,.183,.12,!1,.009,.004);return t.build("nightstand")}},{id:"wardrobe",name:"\u8863\u67DC",cat:"bedroom",w:1.6,d:.6,h:2.2,colors:["#e9e4da","#8fa39a","#8d9aa6"],build({color:s="#e9e4da"}={}){let t=new Nt,e=D.satin(s),n=D.satin(Fi(s,-.35)),i=D.wood(ve.oak),r=D.brass();t.add(E(Z(1.56,.08,.52,.004,1),0,.04,-.04),n),t.add(E(Z(1.59,2.09,.55,.012,1),0,1.125,-.025),e),t.add(E(jt(Z(1.6,.03,.59,.008,1),1,"x"),0,2.185,-.005),i);let o=(1.59-.02)/4;for(let a=0;a<4;a++){let c=-.791+o/2+a*(o+.004);t.add(E(Z(o,2.07,.02,.006,1),c,1.125,.26),e)}for(let a of[-.3965,.3965])for(let c of[-1,1])el(t,r,a+c*.035,1.15,.27,.7,!0,.014,.006);return t.build("wardrobe")}},{id:"dresser",name:"\u68B3\u5986\u53F0",cat:"bedroom",w:1,d:.45,h:1.3,colors:["#e9e4da","#c9b79c","#8fa39a"],build({color:s="#e9e4da"}={}){let t=new Nt,e=D.satin(s),n=D.wood(ve.oak),i=D.brass(),r=D.mirror(),o=D.ceramic(),a=D.matte(ve.terracotta);for(let h of[-1,1])for(let u of[-1,1])cn(t,n,h*.44,.12,u*.165,h*.455,u*.175,.024,.016);t.add(E(Z(.99,.66,.4,.012,1),0,.45,-.025),e),t.add(E(jt(Z(1,.022,.45,.008,1),1,"x"),0,.789,0),n);let c=(.99-.012)/2,l=(.66-.016)/3;for(let h of[-1,1])for(let u=0;u<3;u++){let d=h*(c/2+.002),f=.124+l/2+u*(l+.004);t.add(E(Z(c,l,.018,.006,1),d,f,.184),e),el(t,i,d,f,.193,.16,!1,.014,.005)}return t.add(E(Qe(.232,.008,8,44),0,1.06,-.15,Math.PI/2),i),t.add(E(vt(.23,.23,.008,44),0,1.06,-.152,Math.PI/2),r),t.add(E(vt(.007,.007,.06,8),0,.825,-.15),i),t.add(E(vt(.06,.07,.012,20),0,.806,-.15),i),vs(t,o,-.3,.8,0,.75),t.add(E(Z(.13,.05,.09,.008,1),.3,.825,.02),a),t.build("dresser")}},{id:"desk",name:"\u4E66\u684C",cat:"bedroom",w:1.2,d:.6,h:.75,colors:["#c79a66","#8a6244","#dcc09a"],build({color:s="#c79a66"}={}){let t=new Nt,e=D.wood(s),n=D.satin(ve.white),i=D.brass();t.add(E(Yn(il(1.2,.6,.05),.035,.008),0,.715,0),e);for(let r of[-1,1])for(let o of[-1,1])cn(t,e,r*.54,.715,o*.24,r*.565,o*.26,.028,.02);t.add(E(jt(Z(1.04,.07,.02,.006,1),1,"x"),0,.68,-.235),e);for(let r of[-1,1])t.add(E(jt(Z(.02,.07,.46,.006,1),1,"z"),r*.53,.68,0),e);return t.add(E(Z(.46,.13,.44,.008,1),.26,.65,.03),n),t.add(E(Z(.44,.114,.016,.006,1),.26,.65,.258),n),Uf(t,i,.26,.65,.266,.009,.005),t.build("desk")}},{id:"desk-chair",name:"\u4E66\u684C\u6905",cat:"bedroom",w:.5,d:.5,h:.9,colors:["#5f7f7a","#8d9aa6","#c9b79c"],build({color:s="#5f7f7a"}={}){let t=new Nt,e=D.fabric(s),n=D.satin(ve.charcoal),i=D.darkMetal();for(let o=0;o<5;o++){let a=o/5*Math.PI*2+Math.PI/10;t.add(E(Z(.23,.02,.036,.006,1),Math.cos(a)*.115,.06,Math.sin(a)*.115,0,-a,0),i),t.add(E(an(.022,8,6),Math.cos(a)*.218,.022,Math.sin(a)*.218),i)}t.add(E(vt(.035,.045,.05,12),0,.07,0),i),t.add(E(vt(.02,.02,.3,10),0,.24,0),i),t.add(E(Z(.46,.03,.44,.012,1),0,.4,0),n),t.add(E(Xe(.44,.06,.42),0,.44,0),e);let r=Yn(Lf(.3,.045,.66,8,0),.34,.014);return E(r,0,-.17,0),t.add(E(jt(r,1.2),0,.72,-.185,-.1,0,0),e),t.add(E(Z(.06,.22,.02,.006,1),0,.5,-.218,-.1,0,0),n),t.build("desk-chair")}},{id:"bench",name:"\u5E8A\u5C3E\u51F3",cat:"bedroom",w:1.2,d:.4,h:.45,colors:["#c9b79c","#8d9aa6","#5f7f7a"],build({color:s="#c9b79c"}={}){let t=new Nt,e=D.fabric(s),n=D.wood(ve.oak);for(let i of[-1,1])for(let r of[-1,1])cn(t,n,i*.54,.33,r*.14,i*.56,r*.15,.024,.017);for(let i of[-1,1])t.add(E(jt(Z(1.06,.05,.022,.006,1),1,"x"),0,.305,i*.135),n),t.add(E(jt(Z(.022,.05,.25,.006,1),1,"z"),i*.53,.305,0),n);t.add(E(jt(Z(1.08,.02,.02,.006,1),1,"x"),0,.12,0),n);for(let i of[-.4,0,.4])t.add(E(Xe(.392,.1,.4),i,.385,0),e);return t.build("bench")}}];var pe=Math.PI,Hf=new Ot,Vf=(s,t)=>"#"+Hf.set(s).multiplyScalar(t).getHexString();var B1=s=>{let t={};return Hf.set(s).getHSL(t,Ae),t.l>.86&&t.s<.3};function Ms(s,t,e,n=e,i=3,r=0,o=0){let a=s/2,c=t/2;e=Math.max(5e-4,Math.min(e,a,c)),n=Math.max(5e-4,Math.min(n,a,c));let h=[[a-n,-(c-n),n,0],[-(a-n),-(c-n),n,pe/2],[-(a-e),c-e,e,pe],[a-e,c-e,e,pe*1.5]].map(([d,f,g,x])=>{let p=[];for(let m=0;m<=i;m++){let v=x+m/i*pe/2;p.push([o+d+g*Math.cos(v),r+f-g*Math.sin(v)])}return p}),u=[];for(let d=0;d<4;d++){let f=h[d],g=h[(d+1)%4];for(let v of f)u.push(v);let x=f[i],p=g[0],m=Math.hypot(p[0]-x[0],p[1]-x[1]);if(m>1e-6){let v=Math.min(.004,m/3),y=(p[0]-x[0])/m,_=(p[1]-x[1])/m;u.push([x[0]+y*v,x[1]+_*v],[p[0]-y*v,p[1]-_*v])}else u.push([x[0],x[1]],[x[0],x[1]])}return u}function z1(s,{capStart:t=!0,capEnd:e=!0}={}){let n=s[0].length,i=[],r=[];for(let c of s)for(let l of c)i.push(l[0],l[1],l[2]);for(let c=0;c<s.length-1;c++)for(let l=0;l<n;l++){let h=c*n+l,u=c*n+(l+1)%n,d=(c+1)*n+(l+1)%n,f=(c+1)*n+l;r.push(h,u,f,u,d,f)}let o=(c,l)=>{let h=c*n,u=0,d=0,f=0;for(let x=0;x<n;x++)u+=i[(h+x)*3],d+=i[(h+x)*3+1],f+=i[(h+x)*3+2];let g=i.length/3;i.push(u/n,d/n,f/n);for(let x=0;x<n;x++){let p=h+x,m=h+(x+1)%n;l?r.push(g,m,p):r.push(g,p,m)}};t&&o(0,!0),e&&o(s.length-1,!1);let a=new le;return a.setAttribute("position",new Vt(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function Cn(s,t){return z1(s.map(e=>{var i,r,o,a,c,l,h;return(e.pts||Ms(e.w,e.d,(r=(i=e.rf)!=null?i:e.r)!=null?r:.01,(a=(o=e.rb)!=null?o:e.r)!=null?a:.01,(c=e.n)!=null?c:3,(l=e.zc)!=null?l:0,(h=e.xc)!=null?h:0)).map(([u,d])=>[u,e.y,d])}),t)}function k1(s,t=2e-4){let e=s.index?s.toNonIndexed():s,n=e.attributes.position,i=n.count,r=f=>`${Math.round(n.getX(f)/t)}_${Math.round(n.getY(f)/t)}_${Math.round(n.getZ(f)/t)}`,o=new Map,a=new I,c=new I,l=new I,h=new I,u=new I;for(let f=0;f<i;f+=3){a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,f+1),l.fromBufferAttribute(n,f+2),h.subVectors(c,a),u.subVectors(l,a),h.cross(u);for(let g=0;g<3;g++){let x=r(f+g),p=o.get(x);p||(p=[0,0,0],o.set(x,p)),p[0]+=h.x,p[1]+=h.y,p[2]+=h.z}}let d=new Float32Array(i*3);for(let f=0;f<i;f++){let g=o.get(r(f)),x=Math.hypot(g[0],g[1],g[2])||1;d[f*3]=g[0]/x,d[f*3+1]=g[1]/x,d[f*3+2]=g[2]/x}return e.setAttribute("normal",new Ce(d,3)),e}function zf(s,t,e,{r:n=.01,bevel:i=.004,y0:r=0,zc:o=0,holes:a=null,n:c=3}={}){let l=Math.max(0,Math.min(i,e/2-1e-4)),h=(d,f,g,x,p)=>Ms(d-2*p,f-2*p,Math.max(5e-4,g-p),Math.max(5e-4,g-p),c,x).map(([m,v])=>[m,-v]),u=Rn(h(s,t,n,o,l),e-2*l,l,a?a.map(([d,f,g,x])=>h(d,f,g,x,0)):null);return u.rotateX(-pe/2),u.translate(0,r+l,0),u}function bs(s,t,e,n,i,r,o=!1,a=.016,c=.0045){let l=a-c,h=Ni(c,r-2*c,3,8);o?E(h,e,n,i+l):E(h,e,n,i+l,0,0,pe/2),s.add(h,t);for(let u of[-1,1]){let d=u*(r/2-Math.min(.03,r*.2));s.add(E(vt(c*.85,c*.85,l+.002,8),o?e:e+d,o?n+d:n,i+l/2,pe/2),t)}}function au(s,t,{x:e,y:n,z:i,r=.008,len:o=.2,front:a=.3,back:c=.26,t:l=.012,drift:h=.003,axis:u="x"}){let d=r+l/2+.001,f=Math.max(.001,r-l/2+.001),g=6,x=[];x.push([-d-h,-c],[-d,-c*.45]);for(let m=0;m<=g;m++){let v=pe-m/g*pe;x.push([d*Math.cos(v),d*Math.sin(v)])}x.push([d,-a*.45],[d+h,-a]),x.push([d+h-l,-a],[f,-a*.45]);for(let m=0;m<=g;m++){let v=m/g*pe;x.push([f*Math.cos(v),f*Math.sin(v)])}x.push([-f,-c*.45],[-d-h+l,-c]);let p=Rn(x,o-.004,.002);p.translate(0,0,-(o-.004)/2),k1(p),u==="x"?E(p,e,n,i,0,-pe/2,0):E(p,e,n,i),s.add(p,t)}function H1(s,t,e,n,i,{hgt:r=.27,reach:o=.15,r:a=.011}={}){let c=(l,h)=>[e,n+l,i+h];s.all([E(vt(.024,.027,.012,16),e,n+.006,i),E(vt(.016,.017,.075,12),e,n+.0495,i),pn([c(.08,0),c(.19,0),c(r-.012,.018),c(r,o*.55),c(r-.035,o*.95),c(r-.075,o)],a,26,8),E(vt(a+.002,a+.002,.016,10),e,n+r-.083,i+o),E(vt(.011,.011,.03,10),e+.03,n+.045,i,0,0,pe/2),E(Ni(.005,.055,3,8),e+.047,n+.078,i)],t)}function kf(s,t,e,n,i,r){s.add(E(Se([[.001,0],[.026,0],[.031,.012],[.031,.085],[.024,.105],[.012,.112],[.012,.118],[.001,.118]],14),t,e,n),i),s.add(E(vt(.009,.009,.024,10),t,e+.129,n),r),s.add(E(Z(.012,.008,.05,.003,1),t,e+.143,n+.016),r)}var ti=.1,$n=.04,Oi=.018,fr=.005,dr="#ebe7df";function sl(s,{w:t,d:e,h:n,color:i,cols:r,handleMat:o,zFront:a=e/2-.02,open:c=!1}){let l=D.satin(i),h=n-$n,u=-e/2,d=a-Oi,f=h-ti,g=(ti+h)/2,x=d-.05;s.add(E(Z(t-.006,ti,x-u,.004,1),0,ti/2,(u+x)/2),D.matte(Vf(i,.5))),c?(s.add(E(Z(.018,f,d-u,.004,1),-t/2+.018/2,g,(u+d)/2),l),s.add(E(Z(.018,f,d-u,.004,1),t/2-.018/2,g,(u+d)/2),l),s.add(E(Z(t-2*.018,f,.018,.004,1),0,g,u+.018/2),l)):s.add(E(Z(t,f,d-u,.006,1),0,g,(u+d)/2),l),s.add(E(Ft(t-.03,f-.02,.004),0,g,d+.002),D.matte("#2c2f33"));let p=ti+.004,m=h-.004,v=-t/2;for(let y of r){let _=v+fr/2,S=v+y.w-fr/2,T=(_+S)/2,C=S-_;if(y.kind==="door")s.add(E(Z(C,m-p,Oi,.006,1),T,(p+m)/2,d+Oi/2),l),bs(s,o,y.hinge==="L"?S-.045:_+.045,m-.2,a,.2,!0);else{let L=y.drawers.reduce((b,R)=>b+R,0),M=m;for(let b of y.drawers){let R=b/L*(m-p),N=M-R+fr/2,O=M-fr/2;s.add(E(Z(C,O-N,Oi,.006,1),T,(N+O)/2,d+Oi/2),l),bs(s,o,T,(N+O)/2,a,Math.min(.2,C*.5),!1),M-=R}}v+=y.w}}function V1(s,t,e,n,i,r,o){s.add(E(vt(.062,.066,.004,20),t,e+.002,n),i),s.add(E(vt(.042,.046,.008,18),t,e+.008,n),r),s.add(E(vt(.032,.036,.004,16),t,e+.014,n),o),s.add(E(vt(.036,.03,.003,16),t,e+.0175,n),r),s.add(E(Qe(.086,.005,6,24),t,e+.011,n),r);for(let a=0;a<4;a++){let c=a*(pe/2)+pe/4;s.add(E(Z(.052,.012,.01,.003,1),t+Math.cos(c)*.104,e+.009,n+Math.sin(c)*.104,0,-c,0),r)}}var rl=["#f1ede4","#6f7f86","#c9b79c"],Gf=[{id:"counter-1",name:"\u5355\u95E8\u6A71\u67DC",cat:"kitchen",w:.9,d:.6,h:.9,colors:rl,build({color:s="#f1ede4"}={}){let t=new Nt;return sl(t,{w:.9,d:.6,h:.9,color:s,handleMat:D.brass(),cols:[{w:.52,kind:"door",hinge:"L"},{w:.38,kind:"drawers",drawers:[2,2,6]}]}),t.add(E(Z(.9,$n,.6,.008,2),0,.9-$n/2,0),D.stone(dr)),t.build("counter-1")}},{id:"counter-2",name:"\u53CC\u95E8\u6A71\u67DC",cat:"kitchen",w:1.8,d:.6,h:.9,colors:rl,build({color:s="#f1ede4"}={}){let t=new Nt;return sl(t,{w:1.8,d:.6,h:.9,color:s,handleMat:D.brass(),cols:[{w:.45,kind:"door",hinge:"L"},{w:.45,kind:"door",hinge:"R"},{w:.45,kind:"door",hinge:"R"},{w:.45,kind:"drawers",drawers:[2,2,6]}]}),t.add(E(Z(1.8,$n,.6,.008,2),0,.9-$n/2,0),D.stone(dr)),t.build("counter-2")}},{id:"counter-sink",name:"\u6C34\u69FD\u6A71\u67DC",cat:"kitchen",w:1.8,d:.6,h:.9,colors:rl,build({color:s="#f1ede4"}={}){let t=new Nt,e=1.8,n=.6,i=.9,r=D.brass(),o=D.metal("#c5cad0",.24);sl(t,{w:e,d:n,h:i,color:s,handleMat:r,open:!0,cols:[{w:.9,kind:"door",hinge:"L"},{w:.9,kind:"door",hinge:"R"}]});let a=.7,c=.4,l=.075,h=.03;t.add(zf(e,n,$n,{r:.01,bevel:.005,y0:i-$n,holes:[[a+.012,c+.012,l+.006,h]]}),D.stone(dr)),t.add(Cn([{y:i,w:a+.06,d:c+.06,r:l+.025,zc:h},{y:i+.003,w:a+.06,d:c+.06,r:l+.025,zc:h},{y:i+.003,w:a,d:c,r:l,zc:h},{y:i-.045,w:a,d:c,r:l,zc:h},{y:i-.165,w:a-.05,d:c-.05,r:l-.015,zc:h},{y:i-.18,w:a-.11,d:c-.11,r:l-.035,zc:h}],{capStart:!1}),o),t.add(E(vt(.036,.036,.004,16),0,i-.178,h),D.chrome()),t.add(E(vt(.022,.022,.006,12),0,i-.177,h),D.darkMetal()),H1(t,r,0,i,h-c/2-.055);for(let u=0;u<7;u++)t.add(E(Z(.3,.005,.014,.002,1),.62,i+.0015,-.15+u*.06),D.stone(dr));return kf(t,-.6,i,-.17,D.ceramic("#f4f2ec"),r),t.build("counter-sink")}},{id:"stove-unit",name:"\u7076\u53F0\u70E4\u7BB1",cat:"kitchen",w:.9,d:.6,h:.9,colors:rl,build({color:s="#f1ede4"}={}){let t=new Nt,e=.9,n=.6,i=D.satin(s),r=D.metal("#c9cdd1",.3),o=D.gloss("#15171a"),a=D.darkMetal(),c=D.brass(),l=.878,h=n/2-.036,u=-n/2,d=h-.02,f=(ti+l)/2;t.add(E(Z(e,l-ti,d-u,.006,1),0,f,(u+d)/2),i),t.add(E(Z(e-.006,ti,d-u-.05,.004,1),0,ti/2,(u+d-.05)/2),D.matte(Vf(s,.5))),t.add(E(Ft(e-.03,l-ti-.02,.004),0,f,d+.002),D.matte("#2c2f33")),t.add(E(Z(e,.012,n,.006,1),0,l+.006,0),o);for(let v of[-1,1])V1(t,v*.22,l+.012,-.03,r,a,c);t.add(E(Z(e-.006,.135,.02,.005,1),0,.8025,d+.01),r);for(let v of[-.27,-.09,.09,.27])t.add(E(vt(.022,.025,.018,18),v,.8025,h+.009,pe/2),D.chrome()),t.add(E(Ft(.004,.016,.003),v,.812,h+.0185),a);let g=.115,x=.725;t.add(E(Z(e-.006,x-g,.02,.008,1),0,(g+x)/2,d+.01),i);let p=Ms(.56,.3,.03,.03,4).map(([v,y])=>[v,y]),m=Ms(.61,.35,.045,.045,4).map(([v,y])=>[v,y]);return t.add(E(Rn(p,.006,0),0,.39,h-.002),o),t.add(E(Rn(m,.004,.001,[p]),0,.39,h),r),bs(t,r,0,.672,h,.7,!1,.03,.01),t.build("stove-unit")}},{id:"fridge",name:"\u51B0\u7BB1",cat:"kitchen",w:.7,d:.7,h:1.85,colors:["#c9cdd1","#f3f1ec","#4b4f55"],build({color:s="#c9cdd1"}={}){let t=new Nt,e=.7,n=.7,i=1.85,r=B1(s)?D.satin(s):D.metal(s,.36),o=D.chrome(),a=.032,c=n/2-.034,l=c-a,h=-n/2,u=.05;t.add(E(Z(e,i-u-.004,l-h,.018,2),0,u+(i-u-.004)/2,(h+l)/2),r),t.add(E(Ft(e-.03,u,l-h-.05),0,u/2,(h+l-.05)/2),D.darkMetal());let d=e-.008;return t.add(E(Z(d,.76-(u+.004),a,.012,2),0,(u+.004+.76)/2,l+a/2),r),t.add(E(Z(d,i-.002-.768,a,.012,2),0,(.768+i-.002)/2,l+a/2),r),t.add(E(Ft(e-.02,.03,.004),0,.764,l+.004),D.matte("#2c2f33")),bs(t,o,d/2-.06,1.2,c,.62,!0,.03,.011),bs(t,o,d/2-.06,.42,c,.4,!0,.03,.011),t.add(E(Z(.05,.11,.004,.002,1),-d/2+.07,1.5,c+.001),D.gloss("#1b1e22")),t.build("fridge")}},{id:"range-hood",name:"\u6CB9\u70DF\u673A",cat:"kitchen",w:.9,d:.5,h:.5,mount:1.55,colors:["#e9e6e0","#6f7f86","#c9cdd1"],build({color:s="#e9e6e0"}={}){let t=new Nt,e=1.55,n=.9,i=.5,r=.5,o=D.satin(s),a=D.metal("#c9cdd1",.3),c=-i/2;t.add(Cn([{y:e,w:n,d:i,r:.028},{y:e+.016,w:n,d:i,r:.028}]),a),t.add(Cn([{y:e+.016,w:n-.008,d:i-.008,r:.024},{y:e+.067,w:n-.008,d:i-.008,r:.024},{y:e+.07,w:n-.008,d:i-.008,r:.024},{y:e+.167,w:.36,d:.29,r:.022,zc:c+.149},{y:e+.17,w:.36,d:.29,r:.022,zc:c+.149}],{capStart:!1}),o),t.add(Cn([{y:e+.17,w:.33,d:.27,r:.018,zc:c+.139},{y:e+.47,w:.33,d:.27,r:.018,zc:c+.139}],{capStart:!1,capEnd:!1}),o),t.add(Cn([{y:e+.46,w:.35,d:.29,r:.02,zc:c+.147},{y:e+.494,w:.35,d:.29,r:.02,zc:c+.147},{y:e+r,w:.325,d:.265,r:.016,zc:c+.147}]),a),t.add(E(Ft(.2,.024,.004),0,e+.042,i/2-.002),D.gloss("#1b1e22"));for(let l of[-.06,0,.06])t.add(E(vt(.005,.005,.002,10),l,e+.042,i/2+5e-4,pe/2),a);return t.build("range-hood")}},{id:"island",name:"\u53A8\u623F\u4E2D\u5C9B",cat:"kitchen",w:1.4,d:.8,h:.9,colors:["#6f7f86","#f1ede4","#c9b79c"],build({color:s="#6f7f86"}={}){let t=new Nt,e=D.brass();sl(t,{w:1.28,d:.76,h:.9,color:s,zFront:.2,handleMat:e,cols:[{w:.42,kind:"door",hinge:"L"},{w:.42,kind:"door",hinge:"R"},{w:.44,kind:"drawers",drawers:[2,2,6]}]}),t.add(E(Z(1.4,$n,.8,.012,2),0,.9-$n/2,0),D.stone(dr));let n=.68,i=.8;t.add(E(Ni(.008,.44,3,8),n,i,-.08,pe/2),e);for(let r of[-.28,.12])t.add(E(vt(.006,.006,.046,8),.661,i,r,0,0,pe/2),e);return au(t,D.fabric("#d9cdb6"),{x:n,y:i,z:-.08,r:.008,len:.26,front:.42,back:.36,axis:"z",drift:.002}),t.build("island")}},{id:"toilet",name:"\u9A6C\u6876",cat:"bath",w:.4,d:.7,h:.8,colors:["#f6f5f1","#ebe6da","#dfe5e6"],build({color:s="#f6f5f1"}={}){let t=new Nt,e=D.ceramic(s),n=D.brass();t.add(Cn([{y:0,w:.27,d:.64,rf:.11,rb:.03,zc:0},{y:.035,w:.27,d:.64,rf:.11,rb:.03,zc:0},{y:.12,w:.21,d:.5,rf:.1,rb:.05,zc:.07},{y:.21,w:.235,d:.52,rf:.11,rb:.05,zc:.07},{y:.31,w:.34,d:.62,rf:.16,rb:.05,zc:.03},{y:.372,w:.385,d:.67,rf:.19,rb:.045,zc:.012},{y:.385,w:.375,d:.66,rf:.185,rb:.04,zc:.012}]),e),t.add(Cn([{y:.385,w:.388,d:.515,rf:.19,rb:.06,zc:.092},{y:.404,w:.388,d:.515,rf:.19,rb:.06,zc:.092},{y:.408,w:.375,d:.5,rf:.185,rb:.055,zc:.092}]),e),t.add(Cn([{y:.408,w:.372,d:.5,rf:.185,rb:.055,zc:.094},{y:.428,w:.372,d:.5,rf:.185,rb:.055,zc:.094},{y:.442,w:.335,d:.462,rf:.165,rb:.05,zc:.094}]),e);for(let i of[-1,1])t.add(E(vt(.011,.011,.05,10),i*.07,.412,-.172,0,0,pe/2),n);return t.add(Cn([{y:.385,w:.355,d:.16,r:.035,zc:-.27},{y:.76,w:.385,d:.17,r:.04,zc:-.265}]),e),t.add(Cn([{y:.76,w:.392,d:.176,r:.042,zc:-.262},{y:.788,w:.392,d:.176,r:.042,zc:-.262},{y:.8,w:.36,d:.145,r:.035,zc:-.262}]),e),t.add(E(vt(.024,.024,.008,18),0,.802,-.262),n),t.build("toilet")}},{id:"vanity",name:"\u6D17\u624B\u53F0",cat:"bath",w:.8,d:.5,h:1.85,colors:["#f1ede4","#6f7f86","#c9b79c"],build({color:s="#f1ede4"}={}){let t=new Nt,e=.8,n=.5,i=.85,r=D.satin(s),o=D.brass(),a=D.ceramic("#f7f6f2"),c=D.wood("#b98d5f"),l=-n/2,h=n/2-.02,u=h-Oi,d=.16,f=i-$n,g=f-d,x=(d+f)/2;for(let b of[-1,1])for(let R of[-1,1])t.add(E(vt(.024,.015,d+.01,10),b*.345,(d+.01)/2,R*.19,R*.07,0,-b*.07),c);let p=.018;t.add(E(Z(p,g,u-l,.004,1),-e/2+p/2,x,(l+u)/2),r),t.add(E(Z(p,g,u-l,.004,1),e/2-p/2,x,(l+u)/2),r),t.add(E(Z(e-2*p,g,p,.004,1),0,x,l+p/2),r),t.add(E(Z(e-2*p,p,u-l-p,.004,1),0,d+p/2,(l+p+u)/2),r),t.add(E(Ft(e-.03,g-.02,.004),0,x,u+.002),D.matte("#2c2f33"));let m=e/2-fr/2;for(let b of[-1,1])t.add(E(Z(m,g-.008,Oi,.006,1),b*(e/4+fr/4),x,u+Oi/2),r),bs(t,o,b*.04,f-.12,h,.14,!0);let v=.44,y=.28,_=.11,S=.03;t.add(zf(e,n,$n,{r:.012,bevel:.005,y0:f,holes:[[v+.012,y+.012,_+.006,S]]}),D.stone(dr)),t.add(Cn([{y:i,w:v+.05,d:y+.05,r:_+.02,zc:S},{y:i+.01,w:v+.05,d:y+.05,r:_+.02,zc:S},{y:i+.012,w:v,d:y,r:_,zc:S},{y:i-.045,w:v,d:y,r:_,zc:S},{y:i-.125,w:v-.05,d:y-.05,r:_-.02,zc:S},{y:i-.14,w:v-.11,d:y-.11,r:_-.045,zc:S}],{capStart:!1}),a),t.add(E(vt(.026,.026,.004,14),0,i-.138,S),o);let T=S-y/2-.05;t.all([E(vt(.022,.025,.01,14),0,i+.005,T),E(vt(.015,.016,.15,12),0,i+.085,T),pn([[0,i+.125,T],[0,i+.15,T+.035],[0,i+.145,T+.085],[0,i+.118,T+.105]],.01,14,8),E(Ni(.006,.06,3,8),.012,i+.166,T,0,0,pe/2)],o),kf(t,.31,i,-.13,D.ceramic("#e6ddd0"),o);let C=1.48,L=Ms(.714,.734,.127,.127,4).map(([b,R])=>[b,R]),M=Ms(.66,.68,.1,.1,4).map(([b,R])=>[b,R]);return t.add(E(Rn(L,.02,.003,[M]),0,C,l+.003),o),t.add(E(Rn(Ms(.67,.69,.105,.105,4).map(([b,R])=>[b,R]),.008,0),0,C,l+.008),D.mirror()),t.build("vanity")}},{id:"shower",name:"\u6DCB\u6D74\u623F",cat:"bath",w:.9,d:.9,h:2,colors:["#3b3e43","#c9a45c","#d8dde1"],build({color:s="#3b3e43"}={}){let t=new Nt,e=D.metal(s,.36),n=D.brass(),i=D.glass("#cfe9ee",.2),r=D.ceramic("#f4f3ef"),o=.9,a=.9,c=2;t.add(Cn([{y:0,w:o,d:a,r:.03},{y:.045,w:o,d:a,r:.03},{y:.055,w:o-.02,d:a-.02,r:.03},{y:.055,w:o-.09,d:a-.09,r:.045},{y:.032,w:o-.11,d:a-.11,r:.045}]),r),t.add(E(vt(.04,.04,.004,16),0,.034,0),D.chrome());let l=o/2-.012,h=a/2-.012,u=.05,d=c-.024;for(let m of[-1,1])for(let v of[-1,1])t.add(E(Ft(.024,d-u,.024),m*l,(u+d)/2,v*h),e);t.add(E(Ft(o,.024,.024),0,c-.012,h),e);for(let m of[-1,1])t.add(E(Ft(.024,.024,a),m*l,c-.012,0),e);let f=o/2-.026,g=d-u,x=(u+d)/2;t.add(E(Ft(o-.05,g,.008),0,x,f),i,!0);for(let m of[-1,1])t.add(E(Ft(.008,g,a-.05),m*f,x,0),i,!0);bs(t,n,.24,1.05,f+.004,.32,!0,.02,.008);for(let m of[.35,1.65])t.add(E(Ft(.05,.07,.014),-f+.02,m,f+.004),e);let p=-a/2+.03;t.add(E(vt(.011,.011,.93,10),0,1.485,p),n),t.add(pn([[0,1.93,p],[0,1.962,p+.05],[0,1.955,p+.2],[0,1.93,p+.25]],.011,12,8),n),t.add(E(vt(.02,.02,.03,10),0,1.915,p+.25),n),t.add(E(vt(.115,.115,.012,24),0,1.9,p+.25),n),t.add(E(vt(.1,.1,.004,24),0,1.893,p+.25),D.matte("#8f9499")),t.add(E(Ni(.02,.2,4,10),0,1.05,p+.012,0,0,pe/2),n);for(let m of[-1,1])t.add(E(vt(.03,.03,.012,14),m*.08,1.05,p-.018,pe/2),n);return t.add(E(vt(.012,.015,.17,10),.13,1.27,p+.01,0,0,-.2),n),t.add(E(vt(.03,.03,.012,14),.113,1.36,p+.02,pe/2-.2,0,0),n),t.add(pn([[.05,1.03,p+.01],[.07,.86,p+.015],[.12,.92,p+.015],[.148,1.185,p+.01]],.007,18,6),n),t.build("shower")}},{id:"bathtub",name:"\u6D74\u7F38",cat:"bath",w:1.6,d:.75,h:.6,colors:["#f6f5f1","#e6ecf0","#ebe4d6"],build({color:s="#f6f5f1"}={}){let t=new Nt,e=D.ceramic(s),n=D.brass();t.add(Cn([{y:.09,w:1.42,d:.62,r:.12},{y:.16,w:1.46,d:.65,r:.13},{y:.5,w:1.585,d:.735,r:.15},{y:.575,w:1.6,d:.75,r:.16},{y:.6,w:1.585,d:.735,r:.155},{y:.6,w:1.5,d:.65,r:.12},{y:.575,w:1.47,d:.62,r:.11},{y:.22,w:1.36,d:.52,r:.1},{y:.17,w:1.3,d:.46,r:.09}]),e);for(let r of[-1,1])for(let o of[-1,1])t.add(E(Se([[.001,0],[.03,0],[.036,.018],[.022,.05],[.03,.1],[.001,.1]],12),r*.55,0,o*.21),n);let i=-.772;t.all([E(vt(.02,.022,.012,12),i,.606,0),E(vt(.014,.015,.06,10),i,.64,0),pn([[i,.66,0],[i+.01,.705,0],[i+.06,.71,0],[i+.105,.69,0],[i+.125,.66,0]],.011,14,8),E(vt(.013,.013,.016,10),i+.127,.652,0)],n);for(let r of[-1,1])t.add(E(vt(.012,.014,.03,10),i,.615,r*.075),n),t.add(E(Ni(.006,.05,3,8),i,.645,r*.075,pe/2,0,0),n);return t.add(E(vt(.03,.03,.004,14),.5,.172,0),n),t.build("bathtub")}},{id:"washer",name:"\u6D17\u8863\u673A",cat:"bath",w:.6,d:.6,h:.85,colors:["#f4f3ef","#cfd4d8","#5a6068"],build({color:s="#f4f3ef"}={}){let t=new Nt,e=D.satin(s),n=D.chrome(),i=D.gloss("#1b1d20"),r=.262,o=-.3,a=.82;t.add(E(Z(.6,a-.02,r-o,.02,2),0,.02+(a-.02)/2,(o+r)/2),e),t.add(E(Z(.6,.03,.6,.01,2),0,a+.015,0),e),t.add(E(Ft(.56,.03,.5),0,.015,-.02),D.matte("#2c2f33"));let c=.4;t.add(E(Se([[.15,0],[.205,0],[.216,.01],[.216,.024],[.2,.031],[.172,.031],[.156,.024],[.15,0]],32),0,c,r,pe/2),n),t.add(E(Se([[.156,.022],[.12,.027],[.06,.032],[.001,.034]],32),0,c,r,pe/2),i),t.add(E(Z(.03,.09,.008,.003,1),.19,c,r+.03),i);let l=.755;t.add(E(Z(.57,.1,.006,.003,1),0,l,r+.001),e),t.add(E(Z(.17,.07,.006,.003,1),-.19,l,r+.004),e),t.add(E(Z(.09,.014,.006,.003,1),-.19,l-.018,r+.006),i),t.add(E(vt(.028,.031,.02,20),0,l,r+.012,pe/2),n),t.add(E(Ft(.004,.02,.003),0,l+.012,r+.0225),i),t.add(E(Z(.13,.045,.005,.002,1),.145,l,r+.005),i);for(let h=0;h<3;h++)t.add(E(vt(.008,.008,.006,10),.1+h*.045,l-.036,r+.005,pe/2),n);return t.add(E(vt(.03,.03,.004,16),.2,.085,r+.001,pe/2),e),t.build("washer")}},{id:"towel-rack",name:"\u6BDB\u5DFE\u67B6",cat:"bath",w:.6,d:.12,h:.5,mount:1,colors:["#c9a45c","#d8dde1","#3b3e43"],build({color:s="#c9a45c"}={}){let t=new Nt,e=1,n=D.metal(s,.3),i=D.wood("#b98d5f");t.add(E(Z(.6,.018,.12,.006,1),0,e+.491,0),i);for(let a of[-1,1])t.add(E(Z(.02,.15,.1,.005,1),a*.27,e+.425,-.01),n);let r=e+.4,o=.02;return t.add(E(Ni(.008,.52,3,8),0,r,o,0,0,pe/2),n),au(t,D.fabric("#a9b8a4"),{x:-.135,y:r,z:o,len:.22,front:.34,back:.3}),au(t,D.fabric("#e6dccb"),{x:.13,y:r,z:o,len:.2,front:.27,back:.24}),t.add(E(Ft(.216,.022,.003),-.135,r-.3,o+.0165),D.fabric("#f2efe8")),t.add(E(Ft(.196,.022,.003),.13,r-.23,o+.0165),D.fabric("#b7c6d2")),t.build("towel-rack")}}];var Le=Math.PI,ol=Le*2,pr=Le/180,cu=new Ot,Wf=new Ot;function uu(s,t,e){return cu.set(s),Wf.set(t),cu.lerp(Wf,e),"#"+cu.getHexString()}var al=(s,t)=>uu(s,"#ffffff",t),mi=(s,t)=>uu(s,"#2a2520",t);function Xf(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Po(s,t=.2){let e=s.attributes.position,n=s.attributes.uv;for(let i=0;i<e.count;i++)n.setXY(i,e.getX(i)*t,e.getZ(i)*t);return s}function qf(s,t,e,n){let i=t[0]-s[0],r=t[1]-s[1],o=t[2]-s[2],a=Math.hypot(i,r,o),c=Ft(e,a,n);return E(c,0,0,0,Math.acos(Math.max(-1,Math.min(1,r/a))),0,0),E(c,(s[0]+t[0])/2,(s[1]+t[1])/2,(s[2]+t[2])/2,0,Math.atan2(i,o),0),c}function Yf({len:s=.3,wid:t=.16,droop:e=.2,fold:n=.15,nu:i=6,nv:r=2,tip:o=.75,belly:a=.7}={}){let c=r+1,l=new Float32Array(c*(i+1)*3),h=new Float32Array(c*(i+1)*2);for(let x=0;x<=i;x++){let p=x/i,m=t*.5*Math.pow(Math.max(0,Math.sin(Le*Math.pow(p,o))),a);for(let v=0;v<=r;v++){let y=v/r*2-1,_=x*c+v;l[_*3]=y*m,l[_*3+1]=-e*s*p*p+n*m*Math.abs(y),l[_*3+2]=s*p,h[_*2]=v/r,h[_*2+1]=p}}let u=[];for(let x=0;x<i;x++)for(let p=0;p<r;p++){let m=x*c+p,v=m+1,y=m+c,_=y+1;u.push(m,y,v,v,y,_)}let d=new le;d.setAttribute("position",new Ce(l,3)),d.setAttribute("uv",new Ce(h,2)),d.setIndex(u),d.computeVertexNormals();let f=d.clone(),g=f.index.array;for(let x=0;x<g.length;x+=3){let p=g[x+1];g[x+1]=g[x+2],g[x+2]=p}return f.computeVertexNormals(),[d,f]}function $f(s,t,e,n,i,r,o=0){return E(s,0,0,0,-r,0,o),E(s,0,0,0,0,i,0),E(s,t,e,n),s}function lu(s,t=24){return[Se(s,t),Se([...s].reverse(),t)]}var G1=s=>E(s,0,0,0,Le/2,0,0);function Zf(s,t,e,n,i,r=14){let o=[];for(let a=0;a<=r;a++){let c=n+(i-n)*a/r;o.push([s+Math.cos(c)*e,t+Math.sin(c)*e])}return o}function hu(s,t){for(let e of s.map.values())for(let n of e.geoms)n.translate(0,t,0);return s}var Jf=[{id:"rug-rect",name:"\u957F\u5730\u6BEF",cat:"decor",w:2,d:4.5,h:.015,colors:["#b8b2a6","#cbb89d","#8fa0ad","#a7b09e"],onTop:!1,lamp:null,build({color:s="#b8b2a6"}={}){let t=new Nt,e=2,n=4.5,i=.0125,r=.2,o=D.fabric(s),a=D.fabric(mi(s,.3)),c=D.fabric(mi(s,.5)),l=D.fabric(al(s,.34)),h=(S,T,C,L,M,b,R)=>t.add(Po(E(Ft(S,M,T),C,M/2,L,0,b,0),r),R);t.add(Po(E(Z(e,i,n,.004,1),0,i/2,0),r),o);let u=.07;h(u,n,-(e-u)/2,0,.015,0,a),h(u,n,(e-u)/2,0,.015,0,a),h(e-2*u,u,0,-(n-u)/2,.015,0,a),h(e-2*u,u,0,(n-u)/2,.015,0,a);let d=e/2-.22,f=n/2-.22,g=.016;h(g,2*f+g,-d,0,.0146,0,c),h(g,2*f+g,d,0,.0146,0,c),h(2*d-g,g,0,-f,.0146,0,c),h(2*d-g,g,0,f,.0146,0,c);let x=d-.05,p=f-.05;for(let S of[-1,1])h(2*x,.04,0,S*(p-.02),.014,0,l),h(2*x,.014,0,S*(p-.085),.014,0,l),h(2*x,.014,0,S*(p-.12),.014,0,l);let m=x-.01,v=p-.17,y=.4,_=Math.SQRT2;for(let S=-6;S<=5;S++){let T=(S+.5)*y,C=Math.max(-m*_-T,-v*_+T),L=Math.min(m*_-T,v*_+T);if(L-C<.1)continue;let M=(C+L)/2,b=L-C;h(b,.016,(T+M)/_,(M-T)/_,.0138,-Le/4,c),h(b,.016,(T+M)/_,(T-M)/_,.0138,Le/4,c)}return t.build("rug-rect")}},{id:"rug-round",name:"\u5706\u5F62\u5730\u6BEF",cat:"decor",w:1.8,d:1.8,h:.015,colors:["#c9bba3","#93a3ae","#b7c2ae","#c98f6b"],onTop:!1,lamp:null,build({color:s="#c9bba3"}={}){let t=new Nt,e=.2,n=D.fabric(s),i=D.fabric(al(s,.48)),r=D.fabric(mi(s,.3)),o=D.fabric("#c98f6b"),a=(c,l,h)=>t.add(Po(E(vt(c,c,l,48),0,l/2,0),e),h);return a(.888,.0125,n),a(.7,.0131,i),a(.52,.0137,n),a(.35,.0143,r),a(.2,.0149,i),a(.085,.0153,o),t.add(E(Qe(.89,.009,6,48),0,.009,0),r),t.build("rug-round")}},{id:"rug-small",name:"\u5367\u5BA4\u5730\u6BEF",cat:"decor",w:1.6,d:2.3,h:.015,colors:["#d8cbb5","#b9c6d0","#c6cfbd","#dcbca9"],onTop:!1,lamp:null,build({color:s="#d8cbb5"}={}){let t=new Nt,e=1.6,n=2.16,i=.0125,r=.2,o=D.fabric(s),a=D.fabric(mi(s,.32)),c=D.fabric(al(s,.42)),l=D.fabric("#b9694a"),h=(g,x,p,m,v,y,_)=>t.add(Po(E(Ft(g,v,x),p,v/2,m,0,y,0),r),_);t.add(Po(E(Z(e,i,n,.004,1),0,i/2,0),r),o);let u=.05;h(u,n,-(e-u)/2,0,.015,0,a),h(u,n,(e-u)/2,0,.015,0,a),h(e-2*u,u,0,-(n-u)/2,.015,0,a),h(e-2*u,u,0,(n-u)/2,.015,0,a);for(let g of[-1,1])h(e-.3,.05,0,g*.8,.0138,0,a),h(e-.3,.018,0,g*.865,.0138,0,l),h(e-.3,.018,0,g*.905,.0138,0,a);h(.66,.66,0,0,.0138,Le/4,a),h(.46,.46,0,0,.0144,Le/4,c),h(.22,.22,0,0,.015,Le/4,l);let d=D.fabric(mi(s,.2)),f=38;for(let g=0;g<f;g++){let x=-.76+g/(f-1)*1.52,p=.058+g*7%5*.003;for(let m of[-1,1])t.add(E(Ft(.018,.005,p),x,.0025,m*(n/2+p/2)),d)}return t.build("rug-small")}},{id:"plant-large",name:"\u5927\u578B\u7EFF\u690D",cat:"decor",w:.6,d:.6,h:1.7,colors:["#4c8f48","#3f7a4a","#6a9a4e"],onTop:!1,lamp:null,build({color:s="#4c8f48"}={}){let t=new Nt,e=Xf(11),n=D.wood("#c19a6b"),i=.14;for(let u of[-1,1])for(let d of[-1,1])t.add(E(vt(.013,.01,i,8),u*.118,i/2,d*.118,-d*.1,0,u*.1),n);t.add(E(Ft(.25,.016,.02),0,.112,0),n),t.add(E(Ft(.02,.016,.25),0,.112,0),n),t.add(Se([[5e-4,.12],[.1,.12],[.122,.132],[.148,.2],[.158,.26]],28),D.matte("#c9a27e")),t.add(Se([[.158,.26],[.164,.32],[.16,.385],[.155,.42],[.164,.428],[.164,.442],[.151,.442],[.147,.42]],28),D.ceramic("#eee8de")),t.add(E(vt(.148,.148,.01,24),0,.418,0),D.matte("#4b3c30"));let r=[[0,.41,0],[.012,.72,.006],[-.012,1.02,-.008],[.008,1.3,.004],[0,1.52,0]];t.add(pn(r,.017,16,7),D.wood("#8b6b4c"));let o=u=>{for(let d=0;d<r.length-1;d++){let f=r[d],g=r[d+1];if(u<=g[1]||d===r.length-2){let x=(u-f[1])/(g[1]-f[1]);return[f[0]+(g[0]-f[0])*x,u,f[2]+(g[2]-f[2])*x]}}return[0,u,0]},a=D.leaf(s),c=D.leaf(mi(s,.32)),l=D.leaf(uu(s,"#a9d36b",.42)),h=19;for(let u=0;u<h;u++){let d=u/(h-1),f=.885+d*.6,g=u*2.39996+e()*.35,x=(20+d*50+(e()-.5)*8)*pr,p=.31-d*.08+(e()-.5)*.04,m=.255/Math.cos(x);p>m&&(p=m);let v=p*(.55+e()*.08),y=.1+(1-d)*.25,_=o(f),S=d>.82?l:u%2?a:c,T=(e()-.5)*.35;for(let C of Yf({len:p,wid:v,droop:y,fold:.18,nu:6,nv:2,tip:.72,belly:.7}))t.add($f(C,_[0],_[1],_[2],g,x,T),S)}return t.build("plant-large")}},{id:"plant-small",name:"\u5C0F\u76C6\u683D",cat:"decor",w:.3,d:.3,h:.45,colors:["#5f9d57","#4c8f48","#7fae68"],onTop:!0,lamp:null,build({color:s="#5f9d57"}={}){let t=new Nt;t.add(E(vt(.076,.068,.012,24),0,.006,0),D.ceramic("#d9cfc0")),t.add(Se([[5e-4,.008],[.048,.008],[.055,.014],[.066,.06],[.07,.112],[.07,.128],[.076,.132],[.076,.142],[.066,.142],[.062,.126]],24),D.ceramic("#f1ece2")),t.add(E(vt(.063,.063,.008,20),0,.126,0),D.matte("#4b3c30"));let e=D.matte("#6f7f52");t.add(pn([[0,.125,0],[.005,.2,.003],[-.004,.3,-.002]],.0045,6,5),e);let n=D.leaf(s),i=D.leaf(al(s,.26)),r=14;for(let o=0;o<r;o++){let a=o/(r-1),c=o*2.39996+.5,l=.068+(1-a)*.032,h=.03+(1-a)*.012,u=.225+a*.215,d=(18+(1-a)*22)*pr,f=Math.sin(c)*l,g=Math.cos(c)*l,x=.15+a*.13;t.add(pn([[0,x,0],[f*.5,(x+u)/2+.025,g*.5],[f,u,g]],.0022,5,4),e);let p=an(1,10,4);E(p,0,0,0,0,0,0,h,.0035,h),E(p,0,0,0,d,0,0),E(p,0,0,0,0,c,0),E(p,f,u,g),t.add(p,o%3===0?i:n)}return t.build("plant-small")}},{id:"vase",name:"\u82B1\u74F6",cat:"decor",w:.22,d:.22,h:.5,colors:["#e9e2d6","#c98f6b","#8fa3ad","#9aa88f","#3f4a4f"],onTop:!0,lamp:null,build({color:s="#e9e2d6"}={}){let t=new Nt,e=Xf(23),n=.085;t.add(Se([[5e-4,0],[.04,0],[.05,.006],[.066,.04],[.074,n]],24),D.matte(mi(s,.16))),t.add(Se([[.074,n],[.076,.105],[.07,.155],[.05,.2],[.036,.235],[.033,.262],[.039,.272],[.041,.284],[.034,.284],[.03,.268]],24),D.ceramic(s));let i=D.matte("#7d8468"),r=D.leaf("#8fa893"),o=D.leaf("#6f8a78"),a=5;for(let l=0;l<a;l++){let h=l*(ol/a)+.35+e()*.3,u=.03+e()*.04,d=.4+e()*.075,f=[Math.sin(h)*u,d,Math.cos(h)*u],g=[Math.sin(h)*u*.3,.27+(d-.27)*.5,Math.cos(h)*u*.3];t.add(pn([[0,.255,0],g,f],.0026,6,4),i);let x=5;for(let p=0;p<x;p++){let m=p/(x-1),v=g[0]+(f[0]-g[0])*m,y=g[1]+(f[1]-g[1])*m,_=g[2]+(f[2]-g[2])*m,S=1-m*.35;for(let T of[-1,1]){let C=h+T*(Le/2)+p*.5,L=p%2?r:o;for(let M of Yf({len:.034*S,wid:.026*S,droop:.2,fold:.1,nu:3,nv:2,tip:.9,belly:.6}))t.add($f(M,v,y,_,C,.5,0),L)}}}let c=D.matte("#e2d2b4");for(let l=0;l<3;l++){let h=l*2.1+1,u=.02+l*.008,d=.44+l*.015,f=[Math.sin(h)*u,d,Math.cos(h)*u];t.add(pn([[0,.255,0],[f[0]*.4,.33,f[2]*.4],f],.002,5,4),i),t.add(E(an(1,8,6),f[0],d,f[2],0,0,0,.011,.03,.011),c)}return t.build("vase")}},{id:"books",name:"\u4E66\u672C",cat:"decor",w:.3,d:.22,h:.25,colors:["#3f5a4c","#3d4d63","#7b4a3a","#c9a13b"],onTop:!0,lamp:null,build({color:s="#3f5a4c"}={}){let t=new Nt,e=D.matte("#f2ede1"),n=D.matte("#c9c0ae"),i=.004,r=(h,u,d,f,g,x)=>{let p=[E(Z(h,i,d,.0015,1),0,f+i/2,0),E(Z(h,i,d,.0015,1),0,f+u-i/2,0),E(Z(i,u,d,.0015,1),-h/2+i/2,f+u/2,0)];for(let m of p)t.add(E(m,0,0,0,0,g,0),x);t.add(E(Ft(h-.012,u-2*i,d-.012),0,0,0,0,g,0).translate(0,f+u/2,0),e)};r(.26,.06,.19,0,0,D.matte(s)),r(.24,.055,.175,.06,.11,D.matte("#b9694a")),r(.225,.05,.165,.115,-.09,D.matte("#e6dcc8")),r(.205,.045,.15,.165,.07,D.matte("#c9a13b"));let o=.21,a=.1,c=7*pr,l=(h,u)=>t.add(E(h,0,0,0,0,a,0),u);l(E(Z(.27,.006,.18,.002,1),0,o+.003,0),D.matte(s));for(let h of[-1,1]){let u=Z(.128,.02,.17,.004,1);E(u,h*.064,.01,0),E(u,0,0,0,0,0,h*c),E(u,h*.004,o+.006,0),l(u,e);for(let d=0;d<4;d++){let f=Ft(.085,8e-4,.007);E(f,h*.066,.0204,-.055+d*.03),E(f,0,0,0,0,0,h*c),E(f,h*.004,o+.006,0),l(f,n)}}return l(E(Ft(.008,.0015,.03),.02,o+.0075,.085),D.matte("#b9694a")),t.build("books")}},{id:"wall-art",name:"\u88C5\u9970\u753B",cat:"decor",w:1.2,d:.04,h:.8,mount:1.3,colors:["#d9e2e3","#e8dcc6","#d7c7b5","#c9d3c4"],onTop:!1,lamp:null,build({color:s="#d9e2e3"}={}){let t=new Nt,e=1.2,n=.8,i=.04,r=.032;t.all([E(Z(e,r,i,.006,1),0,n/2-r/2,0),E(Z(e,r,i,.006,1),0,-n/2+r/2,0),E(Z(r,n-2*r,i,.006,1),-e/2+r/2,0,0),E(Z(r,n-2*r,i,.006,1),e/2-r/2,0,0)],D.wood("#c19a6b"));let o=D.matte("#f4f0e8");return t.add(E(Ft(e-2*r+.004,n-2*r+.004,.004),0,0,-.008),o),t.add(E(Ft(.92,.56,.003),0,0,-.0055),D.matte(s)),t.add(E(vt(.085,.085,.002,28),.25,.13,-.003,Le/2,0,0),D.matte("#d0876a")),t.add(E(Rn([[-.46,-.28],[-.46,-.04],[-.33,.07],[-.2,-.03],[-.02,.17],[.14,0],[.28,.09],[.46,-.06],[.46,-.28]],.002),0,0,-.002),D.matte("#93a4ad")),t.add(E(Rn([[-.46,-.28],[-.46,-.13],[-.3,-.07],[-.1,-.15],[.12,-.09],[.3,-.17],[.46,-.11],[.46,-.28]],.002),0,0,0),D.matte("#7f9484")),t.add(E(Rn([[-.46,-.28],[-.46,-.2],[-.22,-.22],[.05,-.18],[.3,-.23],[.46,-.19],[.46,-.28]],.002),0,0,.002),D.matte("#3f4a4f")),hu(t,n/2).build("wall-art")}},{id:"wall-art-2",name:"\u88C5\u9970\u753B\uFF08\u7AD6\uFF09",cat:"decor",w:.6,d:.04,h:.9,mount:1.2,colors:["#efe7d8","#d9e2e3","#e3d3c3","#c9d3c4"],onTop:!1,lamp:null,build({color:s="#efe7d8"}={}){let t=new Nt,e=.6,n=.9,i=.04,r=.03;t.all([E(Z(e,r,i,.006,1),0,n/2-r/2,0),E(Z(e,r,i,.006,1),0,-n/2+r/2,0),E(Z(r,n-2*r,i,.006,1),-e/2+r/2,0,0),E(Z(r,n-2*r,i,.006,1),e/2-r/2,0,0)],D.wood("#8a6a4c"));let o=D.matte("#f4f0e8");return t.add(E(Ft(e-2*r+.004,n-2*r+.004,.004),0,0,-.008),o),t.add(E(Ft(.44,.74,.003),0,0,-.0055),D.matte(s)),t.add(E(vt(.085,.085,.002,28),.1,.26,-.003,Le/2,0,0),D.matte("#d8a23c")),t.add(E(Rn([[-.15,-.37],[.15,-.37],...Zf(0,.05,.15,0,Le,16)],.002),0,0,-.002),D.matte("#c9805f")),t.add(E(Rn(Zf(-.04,-.37,.18,0,Le,16),.002),0,0,0),D.matte("#8fa08a")),t.add(E(Ft(.36,.012,.0012),.02,-.06,.003,0,0,-.3),D.matte("#3f4a4f")),t.add(E(vt(.032,.032,.001,20),-.05,.03,.0025,Le/2,0,0),o),hu(t,n/2).build("wall-art-2")}},{id:"wall-clock",name:"\u6302\u949F",cat:"decor",w:.4,d:.05,h:.4,mount:1.6,colors:["#ece6da","#c9a45c","#3f4a4f","#b9694a"],onTop:!1,lamp:null,build({color:s="#ece6da"}={}){let t=new Nt;t.add(G1(Se([[.166,-.02],[.194,-.02],[.2,-.012],[.2,.012],[.194,.02],[.166,.02],[.166,-.02]],40)),D.metal(s,.32)),t.add(E(vt(.168,.168,.006,40),0,0,-.006,Le/2,0,0),D.matte("#f6f2ea"));let e=D.darkMetal();for(let i=0;i<12;i++){let r=i%3===0,o=Ft(r?.012:.007,r?.034:.022,.003);E(o,0,.142,0),E(o,0,0,0,0,0,-i*ol/12),t.add(E(o,0,0,0),e)}let n=(i,r,o,a,c,l)=>{let h=Ft(i,r,.003);E(h,0,r/2-o,0),E(h,0,0,0,0,0,-a*pr),t.add(E(h,0,0,c),l)};return n(.012,.09,.014,305,.004,e),n(.008,.128,.018,60,.007,e),n(.004,.15,.03,210,.01,D.matte("#c9805f")),t.add(E(vt(.011,.011,.008,16),0,0,.013,Le/2,0,0),D.brass()),hu(t,.2).build("wall-clock")}},{id:"floor-mirror",name:"\u843D\u5730\u955C",cat:"decor",w:.5,d:.35,h:1.6,colors:["#c19a6b","#8a6a4c","#ece6da","#3f4a4f"],onTop:!1,lamp:null,build({color:s="#c19a6b"}={}){let t=new Nt,e=9*pr,n=.028,i=(1.6-n*Math.sin(e))/Math.cos(e),r=i/2*Math.cos(e)+n/2*Math.sin(e),o=.032,a=g=>E(g,0,r,o,-e,0,0),c=.035,l=D.wood(s);t.all([a(E(Z(.5,c,n,.006,1),0,i/2-c/2,0)),a(E(Z(.5,c,n,.006,1),0,-i/2+c/2,0)),a(E(Z(c,i-2*c,n,.006,1),-.25+c/2,0,0)),a(E(Z(c,i-2*c,n,.006,1),.25-c/2,0,0)),a(E(Ft(.44,i-.06,.004),0,0,-n/2+.004))],l),t.add(a(E(Ft(.432,i-2*c+.002,.004),0,0,n/2-.006)),D.mirror());let h=i*.28,u=r+h*Math.cos(e)-n/2*Math.sin(e),d=o-h*Math.sin(e)-n/2*Math.cos(e)+.004,f=-.165;return t.add(pn([[-.15,u,d],[-.15,.06,f],[-.135,.014,f],[.135,.014,f],[.15,.06,f],[.15,u,d]],.008,20,6),D.darkMetal()),t.build("floor-mirror")}},{id:"storage-basket",name:"\u6536\u7EB3\u7B50",cat:"decor",w:.45,d:.35,h:.35,colors:["#c9b08a","#b9a48c","#a8b0a0"],onTop:!0,lamp:null,build({color:s="#c9b08a"}={}){let t=new Nt,e=1.2857,n=.96,i=D.matte(mi(s,.42));t.add(E(vt(.152,.14,.25,28),0,.125,0,0,0,0,e,1,n),i);let r=D.fabric(s),o=D.fabric(mi(s,.14));for(let u=0;u<7;u++){let d=u<2?.93+u*.035:1,f=Qe(.155,.02,6,28);E(f,0,.022+u*.036,0,0,0,0,e*d,1,n*d),t.add(f,u%2?o:r)}let a=.258+.042,c=.035,l=D.fabric("#e9dfd0");t.add(E(vt(.046,.046,.4,20),0,a,c,0,0,Le/2),l),t.add(E(vt(.026,.026,.404,14),0,a,c,0,0,Le/2),i);let h=D.fabric("#c98f6b");for(let u of[-.12,.12])t.add(E(Qe(.046,.004,5,20),u,a,c,0,0,Le/2),h);return t.add(E(Z(.2,.04,.12,.014,2),-.06,.278,-.094,0,.12,0),D.fabric("#8fa3ad")),t.add(E(Z(.19,.036,.115,.014,2),-.055,.314,-.092,0,-.08,0),D.fabric("#a9b8c2")),t.add(E(Ft(.05,.03,.004),0,.2,.17),D.leather("#a8703f")),t.build("storage-basket")}},{id:"floor-lamp",name:"\u843D\u5730\u706F",cat:"light",w:.4,d:.4,h:1.65,colors:["#c9a45c","#33363b","#ece6da"],onTop:!1,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:1.45},build({color:s="#c9a45c"}={}){let t=new Nt,e=D.metal(s,.3);t.add(Se([[5e-4,0],[.148,0],[.155,.006],[.152,.018],[.05,.026],[.022,.03],[5e-4,.03]],32),e),t.add(E(vt(.011,.011,1.3,12),0,.68,0),e),t.add(E(vt(.022,.016,.03,12),0,1.325,0),e),t.all(lu([[.19,1.33],[.15,1.62]],32),D.emissive("#ffe2b0",1.2)),t.add(E(Qe(.19,.005,6,32),0,1.33,0),e),t.add(E(Qe(.15,.005,6,32),0,1.62,0),e),t.add(E(vt(.017,.017,.06,12),0,1.59,0),D.darkMetal()),t.add(E(an(.042,14,10),0,1.5,0),D.emissive("#fff3d6",2));for(let n=0;n<3;n++){let i=n*ol/3+.4;t.add(qf([0,1.6,0],[Math.cos(i)*.15,1.62,Math.sin(i)*.15],.006,.004),e)}return t.add(E(an(.012,10,8),0,1.638,0),e),t.build("floor-lamp")}},{id:"table-lamp",name:"\u53F0\u706F",cat:"light",w:.28,d:.28,h:.5,colors:["#e8e2d6","#c98f6b","#8fa3ad","#9aa88f","#3f4a4f"],onTop:!0,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:.35},build({color:s="#e8e2d6"}={}){let t=new Nt;t.add(Se([[5e-4,0],[.052,0],[.06,.006],[.074,.04],[.08,.085],[.072,.13],[.05,.175],[.032,.205],[.027,.235],[.03,.245],[5e-4,.245]],24),D.ceramic(s));let e=D.brass();t.add(E(vt(.011,.011,.05,10),0,.265,0),e),t.add(E(vt(.02,.014,.014,12),0,.29,0),e),t.all(lu([[.135,.29],[.105,.49]],28),D.emissive("#ffe2b0",1.2)),t.add(E(Qe(.135,.004,6,28),0,.29,0),e),t.add(E(Qe(.105,.004,6,28),0,.49,0),e),t.add(E(vt(.014,.014,.04,10),0,.31,0),D.darkMetal()),t.add(E(an(.03,12,8),0,.36,0),D.emissive("#fff3d6",2));for(let n=0;n<3;n++){let i=n*ol/3+.4;t.add(qf([0,.47,0],[Math.cos(i)*.106,.486,Math.sin(i)*.106],.005,.003),e)}return t.add(E(an(.009,8,6),0,.491,0),e),t.build("table-lamp")}},{id:"pendant-lamp",name:"\u540A\u706F",cat:"light",w:.5,d:.5,h:.9,mount:1.9,colors:["#e9dcc3","#a9b8b4","#b7c7d6","#d9a878"],onTop:!1,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:2},build({color:s="#e9dcc3"}={}){let t=new Nt,e=D.brass();return t.add(Se([[5e-4,.866],[.03,.866],[.056,.876],[.056,.894],[.05,.9],[5e-4,.9]],24),e),t.add(E(vt(.004,.004,.64,6),0,.546,0),D.darkMetal()),t.all(lu([[.243,0],[.24,.035],[.226,.08],[.198,.125],[.156,.165],[.1,.195],[.045,.212],[5e-4,.218]],32),D.glass(s,.34),!0),t.add(E(Qe(.243,.006,6,32),0,.006,0),e),t.add(Se([[5e-4,.2],[.05,.2],[.058,.21],[.05,.235],[.02,.25],[5e-4,.25]],24),e),t.add(E(vt(.02,.02,.05,12),0,.18,0),e),t.add(E(an(.052,16,10),0,.115,0),D.emissive("#fff3d6",2.2)),t.build("pendant-lamp")}},{id:"ceiling-light",name:"\u5438\u9876\u706F",cat:"light",w:.5,d:.5,h:.1,mount:2.7,colors:["#ece6da","#c9a45c","#33363b","#8fa3ad"],onTop:!1,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:2.6},build({color:s="#ece6da"}={}){let t=new Nt;return t.add(E(vt(.25,.25,.014,40),0,.093,0),D.satin("#f1eee8")),t.add(Se([[.205,.03],[.243,.03],[.25,.038],[.25,.086],[.205,.086],[.205,.03]],40),D.metal(s,.3)),t.add(Se([[5e-4,.004],[.1,.01],[.17,.022],[.205,.036],[.205,.04]],40),D.emissive("#ffe2b0",1.3)),t.build("ceiling-light")}},{id:"wall-lamp",name:"\u58C1\u706F",cat:"light",w:.2,d:.15,h:.3,mount:1.7,colors:["#c9a45c","#33363b","#ece6da"],onTop:!1,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:1.9},build({color:s="#c9a45c"}={}){let t=new Nt,e=D.metal(s,.3);t.add(E(vt(.052,.052,.012,28),0,.055,-.069,Le/2,0,0),e),t.add(pn([[0,.055,-.066],[0,.055,-.036],[0,.072,-.012],[0,.108,0],[0,.14,0]],.006,12,6),e),t.add(E(vt(.022,.03,.02,16),0,.135,0),e);let n=[];for(let i=0;i<=5;i++){let r=(64+i*5.2)*pr;n.push([Math.max(5e-4,.0775*Math.cos(r)),.205+.0775*Math.sin(r)])}return t.add(Se(n,24),e),t.add(E(an(.007,8,6),0,.285,0),e),t.add(E(an(.075,20,14),0,.205,0),D.emissive("#ffe2b0",1.3)),t.build("wall-lamp")}},{id:"led-strip",name:"\u706F\u5E26",cat:"light",w:1.8,d:.03,h:.03,mount:2.4,colors:["#ffd9a0","#fff0d2","#ffc98a"],onTop:!1,lamp:{color:"#ffd9a0",intensity:1,distance:5,height:2.4},build({color:s="#ffd9a0"}={}){let t=new Nt,e=D.darkMetal();t.add(E(Ft(1.776,.026,.02),0,.015,-.005),e),t.add(E(Ft(1.76,.018,.016),0,.01,.006),D.emissive(s,1.6));for(let n of[-1,1])t.add(E(Z(.012,.03,.03,.003,1),n*.894,.015,0),e);return t.build("led-strip")}}];var Kf=[{id:"living",name:"\u5BA2\u5385",icon:"sofa"},{id:"bedroom",name:"\u5367\u5BA4",icon:"bed"},{id:"kitchen",name:"\u53A8\u623F",icon:"kitchen"},{id:"bath",name:"\u536B\u751F\u95F4",icon:"bath"},{id:"decor",name:"\u88C5\u9970",icon:"plant"},{id:"light",name:"\u706F\u5177",icon:"lamp"}],Io=[...Bf,...Gf,...Jf],jf=new Map(Io.map(s=>[s.id,s]));function gn(s){return jf.get(s)||null}function Qf(s){return Io.filter(t=>t.cat===s)}function mr(s,t={}){let e=jf.get(s);if(!e)throw new Error("\u672A\u77E5\u5BB6\u5177: "+s);let n=e.build({color:t.color||e.colors&&e.colors[0]});return n.userData.def=e,n}var Bi=class s{constructor(){this.group=new _e,this.group.name="items",this.entries=new Map}setPlan(t){this.plan=t;let e=new Set;for(let n of t.items){if(!gn(n.type))continue;e.add(n.id);let i=this.entries.get(n.id);if(!i){let r=new _e;r.userData={type:"item",id:n.id},this.group.add(r),i={obj:r,key:""},this.entries.set(n.id,i)}i.data=n,this._sync(i)}for(let[n,i]of this.entries)e.has(n)||(this.group.remove(i.obj),this._dispose(i),this.entries.delete(n))}_dispose(t){t.obj.traverse(e=>{e.isMesh&&e.geometry.dispose()}),t.obj.clear()}_sync(t){let e=t.data,n=gn(e.type),i=`${e.type}|${e.color||""}`;if(t.key!==i){this._dispose(t);let o=mr(e.type,{color:e.color});o.traverse(a=>{a.isMesh&&(a.userData={type:"item",id:e.id})}),o.userData.baseY=new Be().setFromObject(o).min.y,t.obj.add(o),t.model=o,t.key=i}t.def=n;let r=n.mount?Math.max(0,n.mount-(t.model.userData.baseY||0)):e.y||0;t.obj.position.set(e.x,r,e.z),t.obj.rotation.y=(e.rot||0)*Math.PI/180,t.obj.updateMatrixWorld(!0)}refresh(t){let e=this.entries.get(t);if(!e||!this.plan)return;let n=this.plan.items.find(r=>r.id===t);if(!n)return;e.data=n;let i=e.def&&e.def.mount?Math.max(0,e.def.mount-(e.model.userData.baseY||0)):n.y||0;e.obj.position.set(n.x,i,n.z),e.obj.rotation.y=(n.rot||0)*Math.PI/180,e.obj.updateMatrixWorld(!0)}entry(t){return this.entries.get(t)}pickables(){let t=[];for(let e of this.entries.values())t.push(...e.obj.children);return t}static halfExtents(t,e){let n=(e||0)*Math.PI/180,i=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));return{hx:i*t.w/2+r*t.d/2,hz:r*t.w/2+i*t.d/2}}topAt(t,e,n=null,i=null){let r=null;for(let o of this.entries.values()){if(o.data.id===n||o.data.id===i)continue;let a=o.def;if(!a||a.mount||a.onTop||a.h<.2)continue;let{hx:c,hz:l}=s.halfExtents(a,o.data.rot);if(Math.abs(t-o.data.x)<=c&&Math.abs(e-o.data.z)<=l){let h=(o.data.y||0)+a.h;(!r||h>r.y)&&(r={y:h,id:o.data.id})}}return r}};function W1(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.clearRect(0,0,256,256),e.fillStyle="rgba(255,255,255,0.26)",e.fillRect(256/2-1.25,0,2.5,256),e.fillRect(0,256/2-1.25,256,2.5),e.fillStyle="rgba(255,255,255,0.6)",e.fillRect(0,0,2.5,256),e.fillRect(256-2.5,0,2.5,256),e.fillRect(0,0,256,2.5),e.fillRect(0,256-2.5,256,2.5);let n=new ui(t);return n.wrapS=n.wrapT=un,n.colorSpace=Ae,n.anisotropy=8,n}function tp(s){let t=Kt.lights_fragment_begin,e=t.indexOf("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )"),n=t.indexOf("#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )");if(e<0||n<=e)return s;let i=t.slice(0,e)+t.slice(n);return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_begin>",i)},s.customProgramCacheKey=()=>"ground-no-point-lights",s}var cl=class{constructor(){this.group=new _e,this.group.name="ground";let t=tu({size:512,seed:11}).map;t.repeat.set(60,60),this.outer=new kt(new on(400,400),tp(new Ke({map:t,roughness:1,color:"#a3b394"}))),this.outer.rotation.x=-Math.PI/2,this.outer.position.y=-.06,this.outer.receiveShadow=!0,this.group.add(this.outer);let e=tu({size:512,seed:23}).map;this.lotTex=e,this.lot=new kt(new on(1,1),tp(new Ke({map:e,roughness:1}))),this.lot.rotation.x=-Math.PI/2,this.lot.position.y=-.02,this.lot.receiveShadow=!0,this.group.add(this.lot),this.gridTex=W1(),this.grid=new kt(new on(1,1),new Jn({map:this.gridTex,transparent:!0,depthWrite:!1,opacity:.85})),this.grid.rotation.x=-Math.PI/2,this.grid.position.y=-.012,this.grid.renderOrder=1,this.group.add(this.grid),this.border=new _e;let n=new Jn({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1});this.borderMat=n;for(let i=0;i<4;i++){let r=new kt(new on(1,1),n);r.rotation.x=-Math.PI/2,r.position.y=-.01,r.renderOrder=2,this.border.add(r)}this.group.add(this.border),this.lotRect={x0:-5,z0:-5,x1:15,z1:15}}setLot(t,e=3.6){let n=Math.floor((t.x0-e)*2)/2,i=Math.floor((t.z0-e)*2)/2,r=Math.ceil((t.x1+e)*2)/2,o=Math.ceil((t.z1+e)*2)/2,a=r-n,c=o-i;this.lotRect={x0:n,z0:i,x1:r,z1:o},this.lot.scale.set(a,c,1),this.lot.position.set((n+r)/2,-.02,(i+o)/2),this.lotTex.repeat.set(a/5,c/5),this.grid.scale.set(a,c,1),this.grid.position.set((n+r)/2,-.012,(i+o)/2),this.gridTex.repeat.set(a,c);let l=.07,[h,u,d,f]=this.border.children;h.scale.set(a+l,l,1),h.position.set((n+r)/2,-.01,i),u.scale.set(a+l,l,1),u.position.set((n+r)/2,-.01,o),d.scale.set(l,c+l,1),d.position.set(n,-.01,(i+o)/2),f.scale.set(l,c+l,1),f.position.set(r,-.01,(i+o)/2)}setGridVisible(t){this.grid.visible=t}};var ll=(s,t,e)=>Math.max(t,Math.min(e,s)),Do=new I,hl=class{constructor(t){this.camera=t,this.target=new I(0,.8,0),this.theta=-.42,this.phi=.72,this.dist=40,this.g={target:this.target.clone(),theta:this.theta,phi:this.phi,dist:this.dist},this.minPhi=.08,this.maxPhi=1.46,this.minDist=2.5,this.maxDist=140,this.fov=30,this.apply()}setFov(t){Math.abs(t-this.fov)<.01||(this.fov=t,this.camera.fov=t,this.camera.updateProjectionMatrix())}jump(){this.target.copy(this.g.target),this.theta=this.g.theta,this.phi=this.g.phi,this.dist=this.g.dist,this.apply()}update(t){let e=1-Math.exp(-t*11),n=!1;this.target.distanceToSquared(this.g.target)>1e-8?(this.target.lerp(this.g.target,e),n=!0):this.target.copy(this.g.target);for(let i of["theta","phi","dist"]){let r=this.g[i]-this[i];Math.abs(r)>1e-4?(this[i]+=r*e,n=!0):this[i]=this.g[i]}return this.apply(),n}apply(){let t=Math.sin(this.phi),e=Math.cos(this.phi);this.camera.position.set(this.target.x+this.dist*t*Math.sin(this.theta),this.target.y+this.dist*e,this.target.z+this.dist*t*Math.cos(this.theta)),this.camera.lookAt(this.target),this.camera.updateMatrixWorld()}orbit(t,e){this.g.theta+=t,this.g.phi=ll(this.g.phi+e,this.minPhi,this.maxPhi)}zoomBy(t,e){let n=ll(this.g.dist*t,this.minDist,this.maxDist),i=n/this.g.dist;e&&this.g.target.lerp(e,1-i),this.g.dist=n}panBy(t,e){this.g.target.x+=t,this.g.target.z+=e}focus(t,e,n){this.g.target.set(t,.8,e),n&&(this.g.dist=ll(n,this.minDist,this.maxDist))}fit(t,e,n={},i=!0){let r=this.camera,o=e.w,a=e.h,c=.35,l=[];for(let M of[t.x0-c,t.x1+c])for(let b of[t.z0-c,t.z1+c])for(let R of[0,3])l.push(new I(M,R,b));let h=-1+2*(n.l||0)/o,u=1-2*(n.r||0)/o,d=-1+2*(n.b||0)/a,f=1-2*(n.t||0)/a;i||(this.g.theta=-.42,this.g.phi=.72);let g=this.g.theta,x=this.g.phi,p=Math.sin(x),m=Math.cos(x),v=(M,b)=>{r.position.set(M.x+b*p*Math.sin(g),M.y+b*m,M.z+b*p*Math.cos(g)),r.lookAt(M),r.updateMatrixWorld()},y=(M,b)=>{v(M,b);let R=1/0,N=-1/0,O=1/0,z=-1/0;for(let G of l)Do.copy(G).project(r),R=Math.min(R,Do.x),N=Math.max(N,Do.x),O=Math.min(O,Do.y),z=Math.max(z,Do.y);return{x0:R,x1:N,y0:O,y1:z}},_=M=>M.x0>=h&&M.x1<=u&&M.y0>=d&&M.y1<=f,S=new I(t.cx,.8,t.cz),T=Math.tan(Th.degToRad(this.fov)/2),C=Math.atan(T*r.aspect),L=this.g.dist;for(let M=0;M<4;M++){let b=this.minDist,R=this.maxDist;for(let pt=0;pt<26;pt++){let Ut=(b+R)/2;_(y(S,Ut))?R=Ut:b=Ut}L=R;let N=y(S,L),O=(h+u)/2-(N.x0+N.x1)/2,z=(d+f)/2-(N.y0+N.y1)/2,G=Math.cos(g),V=-Math.sin(g),j=-Math.sin(g),W=-Math.cos(g),tt=-O*L*C,at=-z*L*T/Math.max(.2,m);S.x+=G*tt+j*at,S.z+=V*tt+W*at}this.g.target.copy(S),this.g.dist=ll(L,this.minDist,this.maxDist),this.apply()}};var De=s=>new Ot(s),dl=(s,t,e)=>new I(s,t,e).normalize(),ul={day:{skyTop:De("#4f8fdc"),skyMid:De("#b6d6f4"),skyBot:De("#e8f1f5"),sunColor:De("#fff0d8"),sunI:2.7,sunDir:dl(.5,.8,.42),hemiSky:De("#cfe0ff"),hemiGround:De("#b7a78d"),hemiI:.62,env:.34,lamp:0,glow:.3,exposure:1,stars:0},dusk:{skyTop:De("#35478a"),skyMid:De("#f2a274"),skyBot:De("#f8d9b2"),sunColor:De("#ffa765"),sunI:2.2,sunDir:dl(-.88,.26,.34),hemiSky:De("#8a9ad2"),hemiGround:De("#6d5a48"),hemiI:.5,env:.26,lamp:.8,glow:1.1,exposure:1,stars:.3},night:{skyTop:De("#070c20"),skyMid:De("#18264a"),skyBot:De("#24335a"),sunColor:De("#9db9ff"),sunI:.5,sunDir:dl(.38,.82,.42),hemiSky:De("#3a4d7c"),hemiGround:De("#17181f"),hemiI:.45,env:.12,lamp:1,glow:1.45,exposure:1,stars:1}},X1=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p;
}`,q1=`
uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars;
varying vec3 vDir;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 c = mix(mid, top, smoothstep(0.0, 0.7, h));
  c = mix(c, bottom, smoothstep(0.02, -0.3, h));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunColor * (pow(s, 220.0) * 1.4 + pow(s, 10.0) * 0.16);
  if (stars > 0.01) {
    vec3 g = floor(d * 140.0);
    float r = hash(g);
    float st = step(0.9972, r) * smoothstep(0.02, 0.35, h);
    c += vec3(0.85, 0.9, 1.0) * st * stars * (0.5 + 0.5 * hash(g + 3.1));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ep={high:{dpr:2,shadow:4096,post:!0},mid:{dpr:1.5,shadow:2048,post:!1},low:{dpr:1,shadow:1024,post:!1}},fl=class{constructor(t){this.container=t;let e=document.createElement("canvas");e.className="scene",t.appendChild(e),this.canvas=e;let n=new kc({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1});n.outputColorSpace=Ae,n.toneMapping=Qs,n.shadowMap.enabled=!0,n.shadowMap.type=Oa,n.localClippingEnabled=!0,this.renderer=n,this.scene=new hi,this.camera=new Oe(30,1,.5,700),this.rig=new hl(this.camera),this.skyUniforms={top:{value:De("#4f8fdc")},mid:{value:De("#b6d6f4")},bottom:{value:De("#e8f1f5")},sunDir:{value:dl(.5,.8,.42)},sunColor:{value:De("#fff0d8")},stars:{value:0}},this.sky=new kt(new di(400,32,16),new Pe({uniforms:this.skyUniforms,vertexShader:X1,fragmentShader:q1,side:ze,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky);let i=new sr(n);this.scene.environment=i.fromScene(new Mo,.04).texture,i.dispose(),this.scene.environmentIntensity=.5,this.hemi=new ss("#e3edff","#b9a98e",.95),this.scene.add(this.hemi),this.sun=new as("#fff0d8",3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,this.scene.add(this.sun),this.scene.add(this.sun.target),this.lampGroup=new _e,this.scene.add(this.lampGroup),this.ground=new cl,this.rooms=new tl,this.walls=new Qc,this.items=new Bi,this.overlay=new _e,this.overlay.name="overlay",this.scene.add(this.ground.group,this.rooms.group,this.walls.group,this.items.group,this.overlay),this.raycaster=new co,this.groundPlane=new hn(new I(0,1,0),0),this._ndc=new ot,this._v=new I,this.time=this._cloneTime(ul.day),this.timeGoal="day",this.timeFrom=null,this.timeK=1,this.quality="mid",this.composer=null,this.dirty=6,this._camKey="",this.frameCbs=new Set,this.bounds={x0:0,z0:0,x1:10,z1:10,w:10,d:10,cx:5,cz:5},this._slow=0,this._fast=0,this.autoQuality=!0,this.stats={fps:60,ms:16},this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize),this.setQuality("mid")}_cloneTime(t){return{skyTop:t.skyTop.clone(),skyMid:t.skyMid.clone(),skyBot:t.skyBot.clone(),sunColor:t.sunColor.clone(),sunI:t.sunI,sunDir:t.sunDir.clone(),hemiSky:t.hemiSky.clone(),hemiGround:t.hemiGround.clone(),hemiI:t.hemiI,env:t.env,lamp:t.lamp,glow:t.glow,exposure:t.exposure,stars:t.stars}}setPlan(t){this.plan=t,this.bounds=Tu(t),this.rooms.setPlan(t),this.walls.setPlan(t),this.items.setPlan(t),this.ground.setLot(this.bounds),this._fitSun(),this._rebuildLamps(),this.invalidate()}_fitSun(){let t=this.bounds,e=Math.hypot(t.w,t.d)/2+4,n=this.sun.shadow.camera;n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=1,n.far=160,n.updateProjectionMatrix(),this.sun.target.position.set(t.cx,0,t.cz),this._applyTime()}_rebuildLamps(){for(let e of this.lampGroup.children)e.dispose&&e.dispose();this.lampGroup.clear(),this.glowMats=new Set,this.items.group.traverse(e=>{if(e.isMesh){let n=Array.isArray(e.material)?e.material:[e.material];for(let i of n)i.userData&&i.userData.glow&&this.glowMats.add(i)}});let t=0;for(let e of this.items.entries.values()){let n=e.def;if(!n||!n.lamp||t>=8)continue;let i=new rs(n.lamp.color||"#ffd9a0",0,(n.lamp.distance||5)*.9,1.9);i.position.set(e.data.x,(e.data.y||0)+(n.lamp.height||1.2),e.data.z),i.userData.base=n.lamp.intensity||1,this.lampGroup.add(i),t++}this._applyLamps()}_applyLamps(){let t=this.time;for(let e of this.lampGroup.children)e.intensity=e.userData.base*21*t.lamp;if(this.glowMats)for(let e of this.glowMats)e.emissiveIntensity=(e.userData.base||1)*t.glow}syncLamp(){this._rebuildLamps()}setWallMode(t){this.walls.setMode(t),this.invalidate()}setTime(t,e=!1){ul[t]&&(this.timeGoal=t,this.timeFrom=this._cloneTime(this.time),this.timeK=e?1:0,e&&(this.time=this._cloneTime(ul[t]),this._applyTime()),this.invalidate())}_updateTime(t){if(this.timeK>=1)return!1;this.timeK=Math.min(1,this.timeK+t*1.6);let e=1-Math.pow(1-this.timeK,3),n=this.timeFrom,i=ul[this.timeGoal],r=this.time;for(let o of["skyTop","skyMid","skyBot","sunColor","hemiSky","hemiGround"])r[o].copy(n[o]).lerp(i[o],e);r.sunDir.copy(n.sunDir).lerp(i.sunDir,e).normalize();for(let o of["sunI","hemiI","env","lamp","glow","exposure","stars"])r[o]=n[o]+(i[o]-n[o])*e;return this._applyTime(),!0}_applyTime(){let t=this.time,e=this.skyUniforms;e.top.value.copy(t.skyTop),e.mid.value.copy(t.skyMid),e.bottom.value.copy(t.skyBot),e.sunDir.value.copy(t.sunDir),e.sunColor.value.copy(t.sunColor),e.stars.value=t.stars,this.hemi.color.copy(t.hemiSky),this.hemi.groundColor.copy(t.hemiGround),this.hemi.intensity=t.hemiI,this.sun.color.copy(t.sunColor),this.sun.intensity=t.sunI;let n=this.bounds;this.sun.position.set(n.cx+t.sunDir.x*80,t.sunDir.y*80,n.cz+t.sunDir.z*80),this.sun.target.updateMatrixWorld(),this.scene.environmentIntensity=t.env,this.renderer.toneMappingExposure=t.exposure,this._applyLamps()}setQuality(t){let e=ep[t]||ep.mid;this.quality=t;let n=Math.min(window.devicePixelRatio||1,e.dpr);this.renderer.setPixelRatio(n),this.sun.shadow.mapSize.x!==e.shadow&&(this.sun.shadow.mapSize.set(e.shadow,e.shadow),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),e.post&&!this.composer&&this._buildComposer(),this.usePost=e.post,this.resize()}_buildComposer(){let t=this.renderer.getDrawingBufferSize(new ot),e=new Ye(t.x,t.y,{samples:4,type:Tn}),n=new wo(this.renderer,e);n.addPass(new So(this.scene,this.camera));let i=new cr(this.scene,this.camera,t.x,t.y);i.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:1,scale:1.1,samples:12,distanceFallOff:1,screenSpaceRadius:!1}),i.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:1,rings:2,samples:12}),i.blendIntensity=.85;let r=i._overrideVisibility.bind(i),o=i._restoreVisibility.bind(i);i._overrideVisibility=()=>{r(),this.overlay.visible=!1,this.ground.grid.visible=!1},i._restoreVisibility=()=>{o(),this.overlay.visible=!0,this.ground.grid.visible=this.gridOn},n.addPass(i),n.addPass(new Co),this.composer=n,this.gtao=i}setGrid(t){this.gridOn=t,this.ground.setGridVisible(t),this.invalidate()}resize(){let t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.width=t,this.height=e,this.renderer.setSize(t,e,!1);let n=t/e;if(this.camera.aspect=n,this.rig.setFov(n<1?40:30),this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e),this.gtao)){let i=this.renderer.getPixelRatio();this.gtao.setSize(Math.max(2,Math.round(t*i*.6)),Math.max(2,Math.round(e*i*.6)))}this.invalidate()}fitView(t=!0,e){this.rig.fit(this.bounds,{w:this.width,h:this.height},e,t)}invalidate(t=4){this.dirty=Math.max(this.dirty,t)}_camChanged(){let t=this.rig,e=`${t.target.x},${t.target.y},${t.target.z},${t.theta},${t.phi},${t.dist}`,n=e!==this._camKey;return this._camKey=e,n}onFrame(t){return this.frameCbs.add(t),()=>this.frameCbs.delete(t)}start(){let t=performance.now(),e=0,n=0,i=r=>{requestAnimationFrame(i);let o=r-t;t=r;let a=Math.min(.05,o/1e3);e+=o,n++,e>=1e3&&(this.stats.ms=e/n,this.stats.fps=n*1e3/e,this._watchdog(),e=0,n=0),this.frame(a)};requestAnimationFrame(i)}_watchdog(){if(!(!this.autoQuality||document.hidden)&&(this.stats.ms>42?this._slow++:this._slow=Math.max(0,this._slow-1),this._slow>=3)){this._slow=0;let t=this.quality==="high"?"mid":this.quality==="mid"?"low":null;t&&(this.setQuality(t),this.onQualityDrop&&this.onQualityDrop(t))}}frame(t){this.rig.update(t),this._camChanged()&&(this.walls.setCamera(this.camera.position),this.dirty=Math.max(this.dirty,2)),this.walls.update(t)&&(this.dirty=Math.max(this.dirty,2)),this._updateTime(t)&&(this.dirty=Math.max(this.dirty,2)),this.dirty>0&&(this.dirty--,this.render());for(let e of this.frameCbs)e(t)}render(){this.sky.position.copy(this.camera.position),this.usePost&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}_setRay(t,e){let n=this.canvas.getBoundingClientRect();this._ndc.set((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this._ndc,this.camera)}groundPoint(t,e){this._setRay(t,e);let n=this.raycaster.ray.intersectPlane(this.groundPlane,this._v);return n?{x:n.x,z:n.z}:null}pick(t,e,n=["item","opening","wall","room"]){this._setRay(t,e);let i=[];n.includes("item")&&i.push(...this.items.pickables()),(n.includes("opening")||n.includes("wall"))&&i.push(...this.walls.pickables()),n.includes("room")&&i.push(...this.rooms.pickables());let r=this.raycaster.intersectObjects(i,!0);for(let o of r){let a=o.object,c=null,l=null;for(;a;){if(a.userData&&a.userData.type){c=a.userData.type,l=a.userData.id;break}a=a.parent}if(!c||!n.includes(c)||c==="wall"&&!o.object.visible)continue;let h=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld):new I(0,1,0);return{type:c,id:l,point:o.point.clone(),normal:h,distance:o.distance,object:o.object}}return null}project(t,e,n){this._v.set(t,e,n).project(this.camera);let i=this.canvas.getBoundingClientRect();return{x:i.left+(this._v.x+1)/2*i.width,y:i.top+(1-this._v.y)/2*i.height,behind:this._v.z>1}}screenshot(){this.walls.settle(),this.render();let t=this.canvas,e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e.toDataURL("image/png")}};var Lo=192;function Y1(){let s=document.createElement("canvas");s.width=4,s.height=128;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#f4f7fa"),e.addColorStop(.62,"#e9eef3"),e.addColorStop(1,"#d5dde5"),t.fillStyle=e,t.fillRect(0,0,4,128);let n=new ui(s);return n.colorSpace=Ae,n}var pl=class{constructor(t){this.engine=t,this.cache=new Map,this.onThumb=null,this.queue=[],this.scene=null}_ensure(){if(this.scene)return;let t=new hi;t.background=Y1(),t.environment=this.engine.scene.environment,t.environmentIntensity=.55,t.add(new ss("#eef3ff","#c9bca6",1.15));let e=new as("#fff2dc",2.5);e.position.set(-3,6,4),e.castShadow=!0,e.shadow.mapSize.set(512,512),e.shadow.camera.left=-3,e.shadow.camera.right=3,e.shadow.camera.top=3,e.shadow.camera.bottom=-3,e.shadow.camera.near=.5,e.shadow.camera.far=20,e.shadow.bias=-5e-4,e.shadow.normalBias=.02,e.shadow.radius=4,t.add(e);let n=new kt(new on(30,30),new no({opacity:.2}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,t.add(n),this.scene=t,this.cam=new Oe(26,1,.05,100)}_render(t){this._ensure();let e=mr(t.id,{});this.scene.add(e);let n=new Be().setFromObject(e),i=n.getCenter(new I),r=n.getSize(new I),o=Math.max(.05,r.length()/2),a=32*Math.PI/180,c=27*Math.PI/180,l=o/Math.sin(this.cam.fov*Math.PI/360)*1.04;this.cam.position.set(i.x+Math.sin(a)*Math.cos(c)*l,i.y+Math.sin(c)*l,i.z+Math.cos(a)*Math.cos(c)*l),this.cam.lookAt(i),this.cam.updateMatrixWorld();let h=this.engine.renderer;h.render(this.scene,this.cam);let u=document.createElement("canvas");u.width=u.height=Lo,u.getContext("2d").drawImage(h.domElement,0,0,Lo,Lo),this.scene.remove(e),e.traverse(f=>f.geometry&&f.geometry.dispose());let d;try{d=u.toDataURL("image/webp",.92)}catch(f){d=u.toDataURL("image/png")}return d}start(t=null){this.queue=(t||Io.map(n=>n.id)).filter(n=>!this.cache.has(n));let e=()=>{if(!this.queue.length){this.engine.resize();return}let n=this.engine.renderer;n.setPixelRatio(1),n.setSize(Lo,Lo,!1);let i=Math.min(5,this.queue.length);for(let r=0;r<i;r++){let o=this.queue.shift(),a=Io.find(c=>c.id===o);if(a)try{let c=this._render(a);this.cache.set(a.id,c),this.onThumb&&this.onThumb(a.id,c)}catch(c){console.warn("\u7F29\u7565\u56FE\u5931\u8D25",a.id,c)}}this.engine.resize(),requestAnimationFrame(e)};requestAnimationFrame(e)}get(t){return this.cache.get(t)||null}};var ws=[],ml=!1,$1=0,Z1=0,J1=()=>{let s=new Date,t=(e,n=2)=>String(e).padStart(n,"0");return`${s.getFullYear()}-${t(s.getMonth()+1)}-${t(s.getDate())} ${t(s.getHours())}:${t(s.getMinutes())}:${t(s.getSeconds())}.${t(s.getMilliseconds(),3)}`};function K1(s,t,e){ws.length>=800&&ws.shift(),ws.push(`#${++$1} ${J1()} [${s}] ${t}${e?" | "+e:""}`),ml=!0}function ki(s,t,e){try{K1(s,t,typeof e=="string"?e:du(e))}catch(n){}}var du=s=>{try{return JSON.stringify(s)}catch(t){return String(s)}},Ve=(s,t)=>ki("I",s,t);function gl(){return ws.join(`
`)+`
`}function fu(){ws.length=0,ml=!0}function zi(s=!1){try{if(!ml&&!s||!ws.length)return;let t=typeof window!="undefined"&&window.AndroidHost;t&&typeof t.appendLog=="function"?(t.appendLog(gl()),fu()):ml=!1,Z1=Date.now()}catch(t){}}function np(){try{window.addEventListener("error",s=>{ki("E","window.error",`${s.message} @ ${s.filename}:${s.lineno}${s.error&&s.error.stack?" :: "+String(s.error.stack).slice(0,500):""}`),zi()}),window.addEventListener("unhandledrejection",s=>{let t=s.reason;ki("E","unhandled.rejection",t&&t.stack?String(t.stack).slice(0,500):du(t)),zi()});for(let s of["error","warn"]){let t=console[s].bind(console);console[s]=(...e)=>{ki(s==="error"?"E":"W","console",e.map(n=>typeof n=="string"?n:du(n)).join(" ")),ws.length>=796&&zi(),t(...e)}}document.addEventListener("visibilitychange",()=>{document.hidden&&zi(!0)}),setInterval(()=>zi(),5e3),ki("I","logger",`installed, AndroidHost=${!!(typeof window!="undefined"&&window.AndroidHost)}`)}catch(s){}}var tn=(s,t=.05)=>Math.round(s/t)*t,ne=s=>Math.round(s*1e3)/1e3,xl=s=>s*Math.PI/180,Q1=s=>s*180/Math.PI,gi=(s,t,e)=>Math.max(t,Math.min(e,s)),Uo=s=>JSON.parse(JSON.stringify(s)),pu="#35e0a1",tv="#ff6b6b",mu=[{key:"door",id:"door",name:"\u5355\u5F00\u95E8",w:.78,h:2.1},{key:"double",id:"double",name:"\u53CC\u5F00\u95E8",w:1.4,h:2.1},{key:"sliding",id:"sliding",name:"\u63A8\u62C9\u95E8",w:2.4,h:2.2},{key:"open",id:"open",name:"\u95E8\u6D1E",w:.9,h:2.1}],gu=[{key:"std",id:"window",name:"\u6807\u51C6\u7A97",w:1.4,h:1.4,sill:.9},{key:"tall",id:"window",name:"\u843D\u5730\u7A97",w:2.4,h:1.95,sill:.45},{key:"high",id:"window",name:"\u5C0F\u9AD8\u7A97",w:.76,h:.7,sill:1.4},{key:"kitchen",id:"window",name:"\u53A8\u623F\u7A97",w:1.28,h:1.25,sill:1.05}];function _l(s){let t=s.x2-s.x1,e=s.z2-s.z1,n=Math.hypot(t,e)||1e-6;return{dir:{x:t/n,z:e/n},len:n,nA:{x:-e/n,z:t/n}}}function ip(s,t){t.id=Wi(s,"w");let e=_l(t),n=[],i=new Map;for(let o of s.walls){let a=_l(o),c=a.dir.x*e.dir.x+a.dir.z*e.dir.z;if(Math.abs(c)<.995){n.push(o);continue}let l=o.x1-t.x1,h=o.z1-t.z1;if(Math.abs(l*e.nA.x+h*e.nA.z)>.07){n.push(o);continue}let u=l*e.dir.x+h*e.dir.z,d=(o.x2-t.x1)*e.dir.x+(o.z2-t.z1)*e.dir.z,f=Math.max(Math.min(u,d),0),g=Math.min(Math.max(u,d),e.len);if(g-f<.001){n.push(o);continue}let x=(f-u)/c,p=(g-u)/c,m=Math.min(x,p),v=Math.max(x,p),y=s.openings.filter(_=>_.wall===o.id);for(let[_,S]of[[0,m],[v,a.len]]){if(S-_<.08)continue;let T={...o,x1:ne(o.x1+a.dir.x*_),z1:ne(o.z1+a.dir.z*_),x2:ne(o.x1+a.dir.x*S),z2:ne(o.z1+a.dir.z*S)};_>1e-6&&(T.id=Wi(s,"w")),n.push(T);for(let C of y){let L=C.w/2;C.u-L>=_-.001&&C.u+L<=S+.001&&i.set(C.id,{...C,wall:T.id,u:ne(C.u-_)})}}}s.walls=n.concat([t]);let r=new Set(s.walls.map(o=>o.id));return s.openings=s.openings.filter(o=>r.has(o.wall)).map(o=>i.get(o.id)||o),t}function ev(s){let t=new I().subVectors(s.max,s.min),e=.035,n=c=>gi(c*.3,.03,.3),i=n(t.x),r=n(t.y),o=n(t.z),a=[];for(let c of[0,1])for(let l of[0,1])for(let h of[0,1]){let u=c?s.max.x:s.min.x,d=l?s.max.y:s.min.y,f=h?s.max.z:s.min.z,g=c?-1:1,x=l?-1:1,p=h?-1:1;a.push(Ft(i,e,e).translate(u+g*i/2,d,f)),a.push(Ft(e,r,e).translate(u,d+x*r/2,f)),a.push(Ft(e,e,o).translate(u,d,f+p*o/2))}return lr(a)}var vl=class{constructor(t){this.app=t,this.engine=t.engine,this.store=t.store,this.pointers=new Map,this.gesture=null,this.pinch=null,this.cardDrag=null,this.ghost=null,this._live=!1,this.lastTap={t:0,x:0,y:0},this.selGroup=new _e,this.preGroup=new _e,this.engine.overlay.add(this.selGroup,this.preGroup);let e=(n,i,r)=>new Jn({color:n,transparent:!0,opacity:i,depthTest:r,depthWrite:!1,toneMapped:!1});this.mats={accent:e(pu,.95,!1),soft:e(pu,.22,!0),ok:e(pu,.42,!0),pre:e("#19c98d",.72,!0),bad:e(tv,.45,!0),white:e("#ffffff",.9,!1)},this._bind()}get plan(){return this.store.plan}get state(){return this.app.state}toast(t,e){this.app.ui.toast(t,e)}haptic(t){this.app.haptic(t)}_bind(){let t=this.engine.canvas;t.style.touchAction="none",t.addEventListener("pointerdown",n=>this._down(n)),t.addEventListener("pointermove",n=>this._move(n)),t.addEventListener("pointerup",n=>this._up(n)),t.addEventListener("pointercancel",n=>this._cancel(n)),t.addEventListener("pointerleave",()=>{this.ghost&&!this.cardDrag&&(this.ghost.holder.visible=!1)}),t.addEventListener("wheel",n=>this._wheel(n),{passive:!1}),t.addEventListener("contextmenu",n=>n.preventDefault());let e=n=>{n.touches&&n.touches.length>=2&&n.preventDefault()};document.addEventListener("touchmove",e,{passive:!1,capture:!0}),document.addEventListener("gesturestart",n=>{n.preventDefault()},{passive:!1}),window.addEventListener("keydown",n=>this._key(n)),this.engine.onFrame(()=>{this._live&&(this._live=!1,this.engine.setPlan(this.plan))})}_down(t){if(this.cardDrag)return;let e=this.engine.canvas;try{e.setPointerCapture(t.pointerId)}catch(i){}if(this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===2){this._abortGesture(),this._startPinch();return}if(this.pointers.size>2)return;let n={id:t.pointerId,x0:t.clientX,y0:t.clientY,lx:t.clientX,ly:t.clientY,button:t.button,moved:!1,kind:null};t.button===2?n.kind={type:"orbit"}:t.button===1?n.kind={type:"pan",g0:this.engine.groundPoint(t.clientX,t.clientY)}:n.kind=this._dragKind(t.clientX,t.clientY),this.gesture=n}_dragKind(t,e){let n=this.state,i=this.engine.groundPoint(t,e);if(n.mode==="view")return{type:"pan",g0:i};switch(n.tool){case"select":{let r=this.engine.pick(t,e,["item","opening"]);if(r&&r.type==="item"){let o=this.plan.items.find(a=>a.id===r.id);if(o)return{type:"move-item",id:r.id,before:Uo(this.plan),g0:i,off:i?{x:o.x-i.x,z:o.z-i.z}:{x:0,z:0},changed:!1}}return r&&r.type==="opening"?{type:"move-opening",id:r.id,before:Uo(this.plan),changed:!1}:{type:"pan",g0:i}}case"wall":{let r=i&&this._nodeAt(i.x,i.z,.28);return r?{type:"node",node:r,before:Uo(this.plan),changed:!1}:{type:"draw-wall",start:i&&this._snapPt(i.x,i.z)}}case"room":return{type:"draw-room",start:i&&{x:tn(i.x,.1),z:tn(i.z,.1)}};default:return{type:"pan",g0:i}}}_move(t){let e=this.pointers.get(t.pointerId);if(e&&(e.x=t.clientX,e.y=t.clientY),this.pointers.size>=2){this._movePinch();return}let n=this.gesture;if(!n){if(t.pointerType==="mouse"&&this.state.mode==="build"&&this.state.tool==="catalog"&&this.state.itemId){let o=gn(this.state.itemId),a=o&&this._pointFor(t.clientX,t.clientY,o,null);a&&(this._setGhost(this.state.itemId),this.ghost.holder.visible=!0,this._ghostAt(a))}return}if(n.id!==t.pointerId)return;let i=t.clientX-n.x0,r=t.clientY-n.y0;if(!n.moved){if(Math.hypot(i,r)<(t.pointerType==="mouse"?4:9))return;n.moved=!0,this._beginDrag(n)}this._drag(n,t.clientX,t.clientY,t.clientX-n.lx,t.clientY-n.ly),n.lx=t.clientX,n.ly=t.clientY}_beginDrag(t){let e=t.kind;(e.type==="move-item"||e.type==="move-opening")&&this.select({type:e.type==="move-item"?"item":"opening",id:e.id}),(e.type==="draw-wall"||e.type==="draw-room")&&this.select(null),e.type==="draw-wall"&&e.start&&this._showWallPreview(e.start,e.start,this.state.wallT)}_drag(t,e,n,i,r){let o=t.kind,a=this.engine.rig;switch(o.type){case"orbit":a.orbit(-i*.006,-r*.005);break;case"pan":{let c=this.engine.groundPoint(e,n);c&&o.g0&&(a.g.target.x+=o.g0.x-c.x,a.g.target.z+=o.g0.z-c.z,a.jump(),o.g0=this.engine.groundPoint(e,n)||c);break}case"move-item":this._dragItem(o,e,n);break;case"move-opening":this._dragOpening(o,e,n);break;case"draw-wall":this._dragWall(o,e,n);break;case"draw-room":this._dragRoom(o,e,n);break;case"node":this._dragNode(o,e,n);break;default:break}}_up(t){let e=[...this.pointers.values()],n=this.pinch&&this.pointers.size===2;this.pointers.delete(t.pointerId);try{this.engine.canvas.releasePointerCapture(t.pointerId)}catch(r){}if(this.pointers.size>=1){if(n&&e.length===2){let r=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)||1,o=(Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x)-this.pinch.ang0)*180/Math.PI;Ve("gesture.pinch",`scale=${(r/this.pinch.d0).toFixed(2)} twist=${o.toFixed(1)}\xB0 dist=${this.engine.rig.g.dist.toFixed(1)}`)}this.pinch=null,this.gesture=null;return}let i=this.gesture;if(this.gesture=null,!!i){if(!i.moved){i.button===0&&this._tap(t.clientX,t.clientY,t);return}i.kind&&(i.kind.type==="pan"||i.kind.type==="orbit")&&Ve("gesture."+i.kind.type,`dx=${t.clientX-i.x0} dy=${t.clientY-i.y0} target=(${this.engine.rig.g.target.x.toFixed(1)},${this.engine.rig.g.target.z.toFixed(1)})`),this._endDrag(i)}}_cancel(){this.pointers.clear(),this.pinch=null,this._abortGesture()}_abortGesture(){let t=this.gesture;this.gesture=null,this.pinch=null,t&&t.kind&&t.kind.before&&this.store.replace(t.kind.before,"abort"),this._hidePreview(),this.app.ui.dim(null)}_startPinch(){let[t,e]=[...this.pointers.values()],n={x:(t.x+e.x)/2,y:(t.y+e.y)/2};this.pinch={d0:Math.hypot(t.x-e.x,t.y-e.y)||1,ang0:Math.atan2(e.y-t.y,e.x-t.x),dist:this.engine.rig.g.dist,theta:this.engine.rig.g.theta,g0:this.engine.groundPoint(n.x,n.y)}}_movePinch(){let t=this.pinch;if(!t)return;let[e,n]=[...this.pointers.values()],i=Math.hypot(e.x-n.x,e.y-n.y)||1,r={x:(e.x+n.x)/2,y:(e.y+n.y)/2},o=Math.atan2(n.y-e.y,n.x-e.x),a=this.engine.rig;if(a.g.dist=gi(t.dist*t.d0/i,a.minDist,a.maxDist),a.g.theta=t.theta-(o-t.ang0)*.8,t.g0){a.jump();let c=this.engine.groundPoint(r.x,r.y);c&&(a.g.target.x+=t.g0.x-c.x,a.g.target.z+=t.g0.z-c.z)}a.jump(),t.g0&&(t.g0=this.engine.groundPoint(r.x,r.y)||t.g0)}_wheel(t){t.preventDefault();let e=this.engine.rig,n=this.engine.groundPoint(t.clientX,t.clientY),i=Math.exp(gi(t.deltaY,-240,240)*.0014);e.zoomBy(i,n?{x:n.x,y:0,z:n.z}:null)}_key(t){if(t.target&&/INPUT|TEXTAREA|SELECT/.test(t.target.tagName))return;let e=t.ctrlKey||t.metaKey;if(e&&t.key.toLowerCase()==="z"){t.preventDefault(),t.shiftKey?this.app.redo():this.app.undo();return}if(e&&t.key.toLowerCase()==="y"){t.preventDefault(),this.app.redo();return}this.state.mode==="build"&&(t.key==="Delete"||t.key==="Backspace"?(t.preventDefault(),this.deleteSelected()):t.key==="Escape"?this.select(null):t.key.toLowerCase()==="r"&&this.rotateSelected(t.shiftKey?-90:90))}_tap(t,e,n){let i=this.state,r=performance.now(),o=r-this.lastTap.t<320&&Math.hypot(t-this.lastTap.x,e-this.lastTap.y)<36;if(this.lastTap={t:r,x:t,y:e},i.mode==="view"){if(o){let a=this.engine.groundPoint(t,e);a&&this.engine.rig.focus(a.x,a.z,this.engine.rig.g.dist*.55)}else{let a=null,c=this.engine.pick(t,e,["room"]);if(c&&(a=this.engine.rooms.entries.get(c.id)),!a){let l=this.engine.groundPoint(t,e),h=l&&this.engine.rooms.roomAt(l.x,l.z);h&&(a=this.engine.rooms.entries.get(h.id))}a&&(this.engine.rig.focus(a.center[0],a.center[1],Math.max(9,this.engine.rig.g.dist*.5)),this.haptic("select"),this.app.ui.toast(a.room.name))}return}if(!(o&&i.tool==="select"))switch(i.tool){case"select":{let a=this.engine.pick(t,e);this.select(a?{type:a.type,id:a.id}:null),a&&this.haptic("select");break}case"wall":{let a=this.engine.pick(t,e,["wall"]);this.select(a?{type:"wall",id:a.id}:null);break}case"door":case"window":this._placeOpening(t,e);break;case"floor":{let a=this.engine.pick(t,e,["room"]);a?this.setRoomFloor(a.id,i.floor):this.toast("\u70B9\u4E00\u4E2A\u623F\u95F4\u6765\u66F4\u6362\u5730\u677F");break}case"paint":{let a=this.engine.pick(t,e,["wall"]);a?this._paint(a):this.toast("\u70B9\u4E00\u9762\u5899\u6765\u5237\u6F06");break}case"catalog":{if(!i.itemId){this.toast("\u5148\u5728\u4E0B\u65B9\u9009\u62E9\u4E00\u4E2A\u5BB6\u5177");return}let a=gn(i.itemId),c=a&&this._pointFor(t,e,a,null);c&&(this._placeAt(c),n.pointerType!=="mouse"&&this._clearGhost());break}default:break}}_dragItem(t,e,n){var u,d;let i=this.plan.items.find(f=>f.id===t.id);if(!i)return;let r=gn(i.type),o,a,c=0,l=r.onTop?this._supportAt(e,n,i.id):null;if(l)o=l.x,a=l.z,c=l.y;else{let f=this.engine.groundPoint(e,n);if(!f)return;o=f.x+t.off.x,a=f.z+t.off.z,r.onTop&&(c=(d=(u=this.engine.items.topAt(o,a,i.id))==null?void 0:u.y)!=null?d:0)}let h=this._pose(r,o,a,i.rot,i.id);h.x===i.x&&h.z===i.z&&h.rot===i.rot&&c===(i.y||0)||(i.x=ne(h.x),i.z=ne(h.z),i.rot=h.rot,i.y=ne(c),t.changed=!0,this.engine.items.refresh(i.id),this.engine.invalidate(),this._updateSel())}_dragOpening(t,e,n){let i=this.engine.groundPoint(e,n);if(!i)return;let r=this.plan.openings.find(d=>d.id===t.id);if(!r)return;let o=this.engine.walls.entry(r.wall);if(!o)return;let a=o.wall,c=o.info,l=gi((i.x-a.x1)*c.dir.x+(i.z-a.z1)*c.dir.z,r.w/2+.03,Math.max(r.w/2+.03,c.len-r.w/2-.03)),h=ne(tn(l,.05));h===r.u||this.plan.openings.filter(d=>d.wall===r.wall&&d.id!==r.id).some(d=>Math.abs(d.u-h)<(d.w+r.w)/2+.04)||(r.u=h,t.changed=!0,this._live=!0)}_dragWall(t,e,n){let i=this.engine.groundPoint(e,n);if(!i||!t.start)return;let r=this._snapPt(i.x,i.z),o=r.x-t.start.x,a=r.z-t.start.z;if(Math.hypot(o,a)>.2){let u=Math.atan2(a,o),d=Math.round(u/(Math.PI/4))*(Math.PI/4);if(Math.abs(u-d)<xl(7)){let f=tn(o*Math.cos(d)+a*Math.sin(d),.05);r={x:ne(t.start.x+Math.cos(d)*f),z:ne(t.start.z+Math.sin(d)*f),snap:!0},o=r.x-t.start.x,a=r.z-t.start.z}}t.end=r,this._showWallPreview(t.start,r,this.state.wallT);let l=Math.hypot(o,a),h=this.engine.project((t.start.x+r.x)/2,.9,(t.start.z+r.z)/2);this.app.ui.dim(l>.05?`${l.toFixed(2)} m`:null,h.x,h.y)}_dragRoom(t,e,n){let i=this.engine.groundPoint(e,n);if(!i||!t.start)return;let r={x:tn(i.x,.1),z:tn(i.z,.1)};t.end=r,this._showRoomPreview(t.start,r);let o=Math.abs(r.x-t.start.x),a=Math.abs(r.z-t.start.z),c=this.engine.project((t.start.x+r.x)/2,.6,(t.start.z+r.z)/2);this.app.ui.dim(o>.05&&a>.05?`${o.toFixed(2)} \xD7 ${a.toFixed(2)} m`:null,c.x,c.y)}_dragNode(t,e,n){let i=this.engine.groundPoint(e,n);if(!i)return;let r=this._snapPt(i.x,i.z);if(!(Math.abs(r.x-t.node.x)<1e-4&&Math.abs(r.z-t.node.z)<1e-4)){for(let o of this.plan.walls){Math.hypot(o.x1-t.node.x,o.z1-t.node.z)<.02&&(o.x1=ne(r.x),o.z1=ne(r.z)),Math.hypot(o.x2-t.node.x,o.z2-t.node.z)<.02&&(o.x2=ne(r.x),o.z2=ne(r.z));let a=Math.hypot(o.x2-o.x1,o.z2-o.z1);for(let c of this.plan.openings)c.wall===o.id&&(a>=c.w+.06?c.u=ne(gi(c.u,c.w/2+.03,a-c.w/2-.03)):c.u=ne(a/2))}t.node={x:ne(r.x),z:ne(r.z)},t.changed=!0,this._live=!0}}_endDrag(t){let e=t.kind;switch(this._hidePreview(),this.app.ui.dim(null),e.type){case"move-item":case"move-opening":case"node":e.changed&&(this.engine.syncLamp(),this.store.commitFrom(e.before,e.type),this.haptic("tap"));break;case"draw-wall":{if((e.end?Math.hypot(e.end.x-e.start.x,e.end.z-e.start.z):0)>=.3){let i=this.state,r={x1:e.start.x,z1:e.start.z,x2:e.end.x,z2:e.end.z,t:i.wallT,ca:i.paint,cb:i.paint},o=null;this.store.commit(a=>{o=ip(a,r).id},"wall"),this.haptic("success"),this.select({type:"wall",id:o})}else e.end&&this.toast("\u5899\u592A\u77ED\u4E86\uFF0C\u6309\u4F4F\u62D6\u52A8\u6765\u753B\u5899");break}case"draw-room":{let n=e.start,i=e.end;if(n&&i&&Math.abs(i.x-n.x)>=.8&&Math.abs(i.z-n.z)>=.8){let r=Math.min(n.x,i.x),o=Math.max(n.x,i.x),a=Math.min(n.z,i.z),c=Math.max(n.z,i.z),l=this.state;this.store.commit(h=>{let u=(d,f,g,x)=>ip(h,{x1:d,z1:f,x2:g,z2:x,t:l.wallT,ca:l.paint,cb:l.paint});u(r,a,o,a),u(o,a,o,c),u(o,c,r,c),u(r,c,r,a),h.rooms.push({id:Wi(h,"r"),name:"\u65B0\u623F\u95F4",poly:[[r,a],[o,a],[o,c],[r,c]],floor:l.floor,label:null})},"room"),this.haptic("success")}else this.toast("\u6309\u4F4F\u62D6\u51FA\u4E00\u4E2A\u77E9\u5F62\u6765\u5EFA\u623F\u95F4");break}default:break}}_nodeAt(t,e,n){let i=null,r=n;for(let o of this.plan.walls)for(let[a,c]of[[o.x1,o.z1],[o.x2,o.z2]]){let l=Math.hypot(t-a,e-c);l<r&&(r=l,i={x:a,z:c})}return i}_snapPt(t,e){let n=null,i=.3;for(let r of this.plan.walls)for(let[o,a]of[[r.x1,r.z1],[r.x2,r.z2]]){let c=Math.hypot(t-o,e-a);c<i&&(i=c,n={x:o,z:a})}if(n)return{x:ne(n.x),z:ne(n.z)};i=.2;for(let r of this.plan.walls){let o=_l(r),a=gi((t-r.x1)*o.dir.x+(e-r.z1)*o.dir.z,0,o.len),c=r.x1+o.dir.x*a,l=r.z1+o.dir.z*a,h=Math.hypot(t-c,e-l);h<i&&(i=h,n={x:c,z:l})}return n?{x:ne(n.x),z:ne(n.z)}:{x:ne(tn(t,.1)),z:ne(tn(e,.1))}}_wallSnap(t,e,n,i,r){let o=null,a=Math.sin(xl(i)),c=Math.cos(xl(i));for(let f of this.plan.walls){let g=_l(f),x=e-f.x1,p=n-f.z1,m=x*g.dir.x+p*g.dir.z,v=x*g.nA.x+p*g.nA.z;if(m<-.1||m>g.len+.1)continue;let y=v>=0?1:-1,_=Math.abs(v)-f.t/2,S=t.d/2;if(r)_<1.3&&(!o||_<o.face)&&(o={w:f,i:g,u:gi(m,.05,g.len-.05),side:y,face:_});else{let T=a*g.nA.x*y+c*g.nA.z*y,C=_-S;T>.5&&C<.3&&C>-S-.05&&(!o||C<o.gap)&&(o={w:f,i:g,u:gi(m,.05,g.len-.05),side:y,face:_,gap:C})}}if(!o)return null;let l=o.i.nA.x*o.side,h=o.i.nA.z*o.side,u=o.w.t/2+t.d/2+.01,d=tn(o.u,.05);return{x:ne(o.w.x1+o.i.dir.x*d+l*u),z:ne(o.w.z1+o.i.dir.z*d+h*u),rot:Math.round(Q1(Math.atan2(l,h))),snapped:!0}}_pose(t,e,n,i,r){if(t.mount){let o=this._wallSnap(t,e,n,i,!0);return o||{x:ne(tn(e)),z:ne(tn(n)),rot:i,snapped:!1}}if(!t.onTop&&t.h>=.25){let o=this._wallSnap(t,e,n,i,!1);if(o)return o}return{x:ne(tn(e)),z:ne(tn(n)),rot:i,snapped:!1}}_blocked(t,e,n,i){if(t.mount)return!e.snapped;if(t.h<.1)return!1;let{hx:r,hz:o}=Bi.halfExtents(t,e.rot);for(let a of this.plan.walls)for(let c=0;c<=6;c++){let l=a.x1+(a.x2-a.x1)*c/6,h=a.z1+(a.z2-a.z1)*c/6;if(Math.abs(l-e.x)<r+a.t/2-.03&&Math.abs(h-e.z)<o+a.t/2-.03)return!0}if(t.onTop||i>0)return!1;for(let a of this.plan.items){if(a.id===n)continue;let c=gn(a.type);if(!c||c.mount||c.h<.1||c.onTop||(a.y||0)>0)continue;let l=Bi.halfExtents(c,a.rot);if(Math.abs(a.x-e.x)<r+l.hx-.04&&Math.abs(a.z-e.z)<o+l.hz-.04)return!0}return!1}_setGhost(t){if(this.ghost&&this.ghost.id===t||(this._clearGhost(),!t))return;let e=gn(t);if(!e)return;let n=mr(t,{color:e.colors&&e.colors[0]});n.userData.baseY=new Be().setFromObject(n).min.y,n.traverse(o=>{o.isMesh&&(o.castShadow=!1,o.receiveShadow=!1)});let i=new kt(new on(e.w,e.d),this.mats.ok);i.rotation.x=-Math.PI/2,i.position.y=.012;let r=new _e;r.add(n,i),this.preGroup.add(r),this.ghost={id:t,def:e,obj:n,quad:i,holder:r,pose:null}}_clearGhost(){this.ghost&&(this.preGroup.remove(this.ghost.holder),this.ghost.obj.traverse(t=>t.geometry&&t.geometry.dispose()),this.ghost.quad.geometry.dispose(),this.ghost=null)}_pointFor(t,e,n,i){var a,c;if(n.onTop){let l=this._supportAt(t,e,i);if(l)return{x:l.x,z:l.z,y:l.y}}let r=this.engine.groundPoint(t,e);if(!r)return null;let o=n.onTop&&(c=(a=this.engine.items.topAt(r.x,r.z,i))==null?void 0:a.y)!=null?c:0;return{x:r.x,z:r.z,y:o}}_supportAt(t,e,n){this.engine._setRay(t,e);let i=this.engine.raycaster.ray,r=i.origin,o=i.direction;if(Math.abs(o.y)<1e-6)return null;let a=null;for(let c of this.engine.items.entries.values()){let l=c.def;if(!l||l.mount||l.onTop||l.h<.2||c.data.id===n)continue;let h=(c.data.y||0)+l.h,u=(h-r.y)/o.y;if(u<=0)continue;let d=r.x+o.x*u,f=r.z+o.z*u,{hx:g,hz:x}=Bi.halfExtents(l,c.data.rot);Math.abs(d-c.data.x)<=g&&Math.abs(f-c.data.z)<=x&&(!a||h>a.y)&&(a={x:d,z:f,y:h,id:c.data.id})}return a}_ghostAt(t){var o,a,c;let e=this.ghost;if(!e||!t)return;let n=this._pose(e.def,t.x,t.z,0,null),i=0;e.def.mount?i=Math.max(0,e.def.mount-(e.obj.userData.baseY||0)):e.def.onTop&&(i=(c=(a=t.y)!=null?a:(o=this.engine.items.topAt(n.x,n.z,null))==null?void 0:o.y)!=null?c:0);let r=this._blocked(e.def,n,null,i);e.holder.position.set(n.x,i,n.z),e.holder.rotation.y=xl(n.rot),e.quad.position.y=e.def.mount?.012-i:.012,e.quad.material=r?this.mats.bad:this.mats.ok,e.pose={...n,y:i,blocked:r}}_placeAt(t){let e=gn(this.state.itemId);if(!e||!t)return;this._setGhost(e.id),this._ghostAt(t);let n=this.ghost.pose;if(n.blocked){this.toast(e.mount?"\u9700\u8981\u8D34\u5728\u4E00\u9762\u5899\u4E0A":"\u8FD9\u91CC\u653E\u4E0D\u4E0B\uFF0C\u6362\u4E2A\u4F4D\u7F6E","warn"),this.haptic("error");return}let i=null;this.store.commit(r=>{i=Wi(r,"i"),r.items.push({id:i,type:e.id,x:ne(n.x),z:ne(n.z),rot:n.rot,y:ne(n.y),color:e.colors&&e.colors[0]})},"place"),this.haptic("success"),this.select({type:"item",id:i})}beginCardDrag(t,e){if(this.state.mode!=="build"||this.cardDrag)return;this.cardDrag={id:t,pid:e.pointerId},this._setGhost(t);let n=r=>{if(r.pointerId!==e.pointerId)return;let o=this.ghost&&this._pointFor(r.clientX,r.clientY,this.ghost.def,null);o?(this.ghost.holder.visible=!0,this._ghostAt(o)):this.ghost&&(this.ghost.holder.visible=!1)},i=r=>{if(r.pointerId!==e.pointerId)return;window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i);let o=document.elementFromPoint(r.clientX,r.clientY),a=gn(t),c=a&&this._pointFor(r.clientX,r.clientY,a,null);this.cardDrag=null,c&&o===this.engine.canvas&&(this.state.itemId=t,this._placeAt(c)),r.pointerType!=="mouse"&&this._clearGhost(),this.app.ui.refresh()};window.addEventListener("pointermove",n),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),n(e)}_placeOpening(t,e){let n=this.state,i=n.tool==="door"?mu.find(g=>g.key===n.door):gu.find(g=>g.key===n.window);if(!i)return;let r=this.engine.pick(t,e,["wall","opening"]);if(!r){this.toast("\u8BF7\u70B9\u5728\u5899\u4E0A");return}if(r.type==="opening"){this.toast("\u8FD9\u91CC\u5DF2\u7ECF\u6709\u95E8\u7A97\u4E86","warn");return}let o=this.engine.walls.entry(r.id);if(!o)return;let a=o.wall,c=o.info;if(i.w>c.len+.001){this.toast("\u8FD9\u9762\u5899\u592A\u77ED\uFF0C\u653E\u4E0D\u4E0B","warn"),this.haptic("error");return}let l=(r.point.x-a.x1)*c.dir.x+(r.point.z-a.z1)*c.dir.z,h=i.w/2+.02,u=c.len-i.w/2-.02;if(l=u>=h?gi(tn(l,.05),h,u):c.len/2,this.plan.openings.some(g=>g.wall===a.id&&Math.abs(g.u-l)<(g.w+i.w)/2+.04)){this.toast("\u548C\u5DF2\u6709\u7684\u95E8\u7A97\u91CD\u53E0\u4E86","warn"),this.haptic("error");return}let d=r.normal.x*c.nA.x+r.normal.z*c.nA.z>=0?1:-1,f=null;this.store.commit(g=>{f=Wi(g,"o"),g.openings.push({id:f,wall:a.id,u:ne(l),w:i.w,h:i.h,sill:i.sill||0,kind:i.id,swing:d,hinge:"start"})},"opening"),this.haptic("success"),this.select({type:"opening",id:f})}_paint(t){let e=this.engine.walls.entry(t.id);if(!e)return;let n=e.info,i=t.normal.x*n.nA.x+t.normal.z*n.nA.z>=0,r=this.state.paint;this.store.commit(o=>{let a=o.walls.find(c=>c.id===t.id);this.state.paintBoth?(a.ca=r,a.cb=r):i?a.ca=r:a.cb=r},"paint"),this.haptic("tap")}select(t){let e=this.state.selection;(e&&e.id)===(t&&t.id)&&(e&&e.type)===(t&&t.type)||(this.state.selection=t,this._updateSel(),this.app.ui.onSelect(t))}validateSelection(){let t=this.state.selection;if(!t)return;let e=this.plan;t.type==="item"&&e.items.some(i=>i.id===t.id)||t.type==="opening"&&e.openings.some(i=>i.id===t.id)||t.type==="wall"&&e.walls.some(i=>i.id===t.id)||t.type==="room"&&e.rooms.some(i=>i.id===t.id)||(this.state.selection=null,this.app.ui.onSelect(null))}_clearGroup(t){for(let e of[...t.children])t.remove(e),e.geometry&&e.geometry.dispose()}_updateSel(){this._clearGroup(this.selGroup);let t=this.state.selection;if(!t||this.state.mode!=="build")return;let e=this.plan,n=null;if(t.type==="item"){let i=this.engine.items.entry(t.id);if(!i)return;n=new Be().setFromObject(i.obj).expandByScalar(.04)}else if(t.type==="wall"){let i=this.engine.walls.entry(t.id);if(!i)return;let r=i.wall,o=i.info,a=r.t/2+.03;n=new Be;for(let l of[-o.ext0,o.len+o.ext1])for(let h of[-a,a])n.expandByPoint(new I(r.x1+o.dir.x*l+o.nA.x*h,0,r.z1+o.dir.z*l+o.nA.z*h)),n.expandByPoint(new I(r.x1+o.dir.x*l+o.nA.x*h,Math.max(i.curH,.4)+.04,r.z1+o.dir.z*l+o.nA.z*h));let c=new kt(new $e(n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z),this.mats.soft);c.position.copy(n.getCenter(new I)),this.selGroup.add(c)}else if(t.type==="opening"){let i=e.openings.find(l=>l.id===t.id),r=i&&this.engine.walls.entry(i.wall);if(!r)return;let o=r.wall,a=r.info,c=o.t/2+.06;n=new Be;for(let l of[i.u-i.w/2-.08,i.u+i.w/2+.08])for(let h of[-c,c])n.expandByPoint(new I(o.x1+a.dir.x*l+a.nA.x*h,Math.max(0,(i.sill||0)-.04),o.z1+a.dir.z*l+a.nA.z*h)),n.expandByPoint(new I(o.x1+a.dir.x*l+a.nA.x*h,(i.sill||0)+i.h+.1,o.z1+a.dir.z*l+a.nA.z*h))}else if(t.type==="room"){let i=e.rooms.find(u=>u.id===t.id);if(!i)return;let r=i.poly.map(u=>new ot(u[0],u[1])),o=Mn.triangulateShape(r,[]),a=[];for(let u of o){let[d,f,g]=u.map(x=>i.poly[x]);(f[0]-d[0])*(g[1]-d[1])-(f[1]-d[1])*(g[0]-d[0])>0&&([f,g]=[g,f]);for(let x of[d,f,g])a.push(x[0],.02,x[1])}let c=new le;c.setAttribute("position",new Vt(a,3));let l=new kt(c,this.mats.soft);l.renderOrder=5,this.selGroup.add(l);let h=[];for(let u=0,d=i.poly.length-1;u<i.poly.length;d=u++){let f=i.poly[d],g=i.poly[u],x=Math.hypot(g[0]-f[0],g[1]-f[1]);x<.001||h.push(Ft(x,.03,.06).rotateY(Math.atan2(-(g[1]-f[1]),g[0]-f[0])).translate((f[0]+g[0])/2,.03,(f[1]+g[1])/2))}if(h.length){let u=new kt(lr(h),this.mats.accent);u.renderOrder=999,this.selGroup.add(u)}return}if(n){let i=new kt(ev(n),this.mats.accent);i.renderOrder=999,this.selGroup.add(i)}}rotateSelected(t=90){let e=this.state.selection;!e||e.type!=="item"||(this.store.commit(n=>{let i=n.items.find(o=>o.id===e.id);if(!i)return!1;let r=(i.rot+t)%360;r>180&&(r-=360),r<=-180&&(r+=360),i.rot=Math.round(r)},"rotate"),this.haptic("tap"))}setItemRotation(t){let e=this.state.selection;!e||e.type!=="item"||this.store.commit(n=>{let i=n.items.find(r=>r.id===e.id);if(!i)return!1;i.rot=Math.round(t)},"rotate")}previewRotation(t){let e=this.state.selection;if(!e||e.type!=="item")return;let n=this.plan.items.find(i=>i.id===e.id);n&&(this._rotBefore||(this._rotBefore=Uo(this.plan)),n.rot=Math.round(t),this.engine.items.refresh(n.id),this.engine.invalidate(),this._updateSel())}commitRotation(){if(!this._rotBefore)return;let t=this._rotBefore;this._rotBefore=null,this.store.commitFrom(t,"rotate")}setItemColor(t){let e=this.state.selection;!e||e.type!=="item"||(this.store.commit(n=>{let i=n.items.find(r=>r.id===e.id);if(!i)return!1;i.color=t},"color"),this.haptic("tap"))}duplicateSelected(){let t=this.state.selection;if(!t||t.type!=="item")return;let e=null;this.store.commit(n=>{var l,h;let i=n.items.find(u=>u.id===t.id);if(!i)return!1;let r=gn(i.type);e=Wi(n,"i");let o=ne(tn(i.x+.4)),a=ne(tn(i.z+.4)),c=r.onTop?(h=(l=this.engine.items.topAt(o,a,i.id))==null?void 0:l.y)!=null?h:0:i.y||0;n.items.push({...Uo(i),id:e,x:o,z:a,y:ne(c)})},"duplicate"),this.haptic("success"),this.select({type:"item",id:e})}deleteSelected(){let t=this.state.selection;t&&(this.store.commit(e=>{t.type==="item"?e.items=e.items.filter(n=>n.id!==t.id):t.type==="opening"?e.openings=e.openings.filter(n=>n.id!==t.id):t.type==="wall"?(e.walls=e.walls.filter(n=>n.id!==t.id),e.openings=e.openings.filter(n=>n.wall!==t.id)):t.type==="room"&&(e.rooms=e.rooms.filter(n=>n.id!==t.id))},"delete"),this.haptic("tap"),this.select(null))}setWallPaint(t,e){let n=this.state.selection;!n||n.type!=="wall"||(this.store.commit(i=>{let r=i.walls.find(o=>o.id===n.id);if(!r)return!1;(t==="a"||t==="both")&&(r.ca=e),(t==="b"||t==="both")&&(r.cb=e)},"paint"),this.haptic("tap"))}flipOpening(t){let e=this.state.selection;!e||e.type!=="opening"||(this.store.commit(n=>{let i=n.openings.find(r=>r.id===e.id);if(!i)return!1;t==="swing"?i.swing=(i.swing||1)*-1:i.hinge=i.hinge==="end"?"start":"end"},"flip"),this.haptic("tap"))}setRoomFloor(t,e){this.store.commit(n=>{let i=n.rooms.find(r=>r.id===t);if(!i)return!1;i.floor=e},"floor"),this.haptic("tap")}renameRoom(t,e){this.store.commit(n=>{let i=n.rooms.find(r=>r.id===t);if(!i)return!1;i.name=String(e).slice(0,12)||i.name},"rename")}_hidePreview(){this._clearGroup(this.preGroup),this._setGhost(null)}_showWallPreview(t,e,n){this._clearGroup(this.preGroup);let i=e.x-t.x,r=e.z-t.z,o=Math.hypot(i,r),a=new kt(new $e(o+n,.7,n),this.mats.pre);a.position.set((t.x+e.x)/2,.35,(t.z+e.z)/2),a.rotation.y=Math.atan2(-r,i),this.preGroup.add(a);let c=new kt(new $e(o+n,.03,n+.03),this.mats.white);c.position.set((t.x+e.x)/2,.715,(t.z+e.z)/2),c.rotation.y=a.rotation.y,this.preGroup.add(c);for(let l of[t,e]){let h=new kt(new ts(.11,.11,.76,24),this.mats.white);h.position.set(l.x,.38,l.z),h.renderOrder=999,this.preGroup.add(h)}}_showRoomPreview(t,e){this._clearGroup(this.preGroup);let n=Math.abs(e.x-t.x),i=Math.abs(e.z-t.z);if(n<.02||i<.02)return;let r=(t.x+e.x)/2,o=(t.z+e.z)/2,a=this.state.wallT,c=new kt(new on(n,i),this.mats.soft);c.rotation.x=-Math.PI/2,c.position.set(r,.02,o),this.preGroup.add(c);for(let[l,h,u,d]of[[r,t.z,n+a,a],[r,e.z,n+a,a],[t.x,o,a,i+a],[e.x,o,a,i+a]]){let f=new kt(new $e(u,.7,d),this.mats.pre);f.position.set(l,.35,h),this.preGroup.add(f)}}reset(){this._abortGesture(),this._clearGhost(),this._hidePreview(),this.app.ui.dim(null),this._updateSel()}};var yl="1.2.0";var ie=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,oe={plumbob:'<svg viewBox="0 0 24 24"><path d="M12 1.8 19.4 9.6 12 22.2 4.6 9.6Z" fill="#35e0a1"/><path d="M12 1.8 12 22.2M4.6 9.6h14.8" stroke="#0b6b4b" stroke-width="0.9" fill="none"/><path d="M12 1.8 7.3 9.6 12 22.2Z" fill="#7ff5c8" opacity=".55"/></svg>',undo:ie('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),redo:ie('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),more:ie('<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'),select:ie('<path d="M5 3l14 8-6.2 1.8L11 19z"/>'),wall:ie('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 10h18M3 15h18M9 5v5M15 5v5M12 10v5M7 15v4M17 15v4"/>'),room:ie('<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 12h8v8.5M11.5 3.5V8h9"/>'),door:ie('<path d="M6 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="14" cy="12" r="1"/>'),window:ie('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M12 4v16M4 12h16"/>'),floor:ie('<path d="M2 12 12 7l10 5-10 5z"/><path d="M2 16l10 5 10-5"/>'),paint:ie('<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-7v3"/><rect x="10" y="15" width="4" height="6" rx="1"/>'),sofa:ie('<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M2 12.5a2 2 0 0 1 2 2V16h16v-1.5a2 2 0 1 1 4 0V19H2z"/><path d="M6 19v2M18 19v2"/>'),bed:ie('<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3H9v5"/><circle cx="6.5" cy="10.5" r="1.5"/>'),kitchen:ie('<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18"/><path d="M17 3c-2 2-2 6 0 8v10"/>'),bath:ie('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V5.5A2.5 2.5 0 0 1 11 5"/><path d="M7 19v2M17 19v2"/>'),plant:ie('<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6Z"/><path d="M12 11c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5Z"/>'),lamp:ie('<path d="M8 4h8l3 8H5z"/><path d="M12 12v8M8 20h8"/>'),rotl:ie('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'),rotr:ie('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>'),trash:ie('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),copy:ie('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),sun:ie('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),sunset:ie('<path d="M17 17a5 5 0 0 0-10 0"/><path d="M2 17h20M6 21h12M12 4v4M4.9 9.9l1.4 1.4M19.1 9.9l-1.4 1.4"/>'),moon:ie('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),tag:ie('<path d="M3 7v5l9 9 7-7-9-9H5a2 2 0 0 0-2 2Z"/><circle cx="7.5" cy="8.5" r="1.2"/>'),grid:ie('<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>'),walls:ie('<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'),camera:ie('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'),download:ie('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),upload:ie('<path d="M12 15V4M7 8l5-5 5 5M5 20h14"/>'),reset:ie('<path d="M4 4v5h5"/><path d="M4.5 9A8 8 0 1 1 4 13"/>'),plus:ie('<path d="M12 5v14M5 12h14"/>'),minus:ie('<path d="M5 12h14"/>'),focus:ie('<path d="M4 10V4h6M20 10V4h-6M4 14v6h6M20 14v6h-6"/><circle cx="12" cy="12" r="2"/>'),close:ie('<path d="M6 6l12 12M18 6 6 18"/>'),flip:ie('<path d="M12 3v18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),sparkle:ie('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),info:ie('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>')},nv=[{id:"select",name:"\u9009\u62E9",icon:"select"},{id:"wall",name:"\u5899\u4F53",icon:"wall"},{id:"room",name:"\u623F\u95F4",icon:"room"},{id:"door",name:"\u95E8",icon:"door"},{id:"window",name:"\u7A97",icon:"window"},{id:"floor",name:"\u5730\u677F",icon:"floor"},{id:"paint",name:"\u5899\u6F06",icon:"paint"},{id:"catalog",name:"\u5BB6\u5177",icon:"sofa"}],iv={select:"\u70B9\u9009\u5BB6\u5177\u3001\u95E8\u7A97\u3001\u5899\u6216\u5730\u677F \xB7 \u7A7A\u767D\u5904\u62D6\u52A8\u5E73\u79FB",wall:"\u6309\u4F4F\u62D6\u52A8\u753B\u5899 \xB7 \u62D6\u7AEF\u70B9\u53EF\u8C03\u6574 \xB7 \u70B9\u5899\u53EF\u9009\u4E2D",room:"\u6309\u4F4F\u62D6\u51FA\u77E9\u5F62\uFF0C\u4E00\u952E\u751F\u6210\u56DB\u9762\u5899\u548C\u5730\u677F",door:"\u9009\u597D\u6837\u5F0F\uFF0C\u70B9\u5728\u5899\u4E0A\u653E\u7F6E",window:"\u9009\u597D\u6837\u5F0F\uFF0C\u70B9\u5728\u5899\u4E0A\u653E\u7F6E",floor:"\u9009\u597D\u6750\u8D28\uFF0C\u70B9\u4E00\u4E2A\u623F\u95F4\u66F4\u6362\u5730\u677F",paint:"\u9009\u597D\u989C\u8272\uFF0C\u70B9\u5899\u9762\u5237\u6F06",catalog:"\u9009\u5BB6\u5177\u540E\u70B9\u5730\u9762\u653E\u7F6E \xB7 \u4E5F\u53EF\u628A\u5361\u7247\u62D6\u8FDB\u573A\u666F"},sv="\u5355\u6307\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u6307\u626D\u8F6C\u65CB\u8F6C \xB7 \u53CC\u51FB\u805A\u7126",No=[{id:"cut",name:"\u5256\u5207"},{id:"full",name:"\u5168\u9AD8"},{id:"half",name:"\u534A\u9AD8"},{id:"none",name:"\u9690\u85CF"}],Fo=[{id:"day",name:"\u767D\u5929",icon:"sun"},{id:"dusk",name:"\u9EC4\u660F",icon:"sunset"},{id:"night",name:"\u591C\u665A",icon:"moon"}],rv={door:"\u5355\u5F00\u95E8",double:"\u53CC\u5F00\u95E8",sliding:"\u63A8\u62C9\u95E8",open:"\u95E8\u6D1E",window:"\u7A97"},Hi=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),sp=s=>`${+s.w.toFixed(2)}\xD7${+s.d.toFixed(2)} m`,Ml=class{constructor(t){this.app=t,this.root=document.getElementById("ui"),this.labels=document.getElementById("labels"),this.labelEls=new Map,this.collapsed=!1,this._toastTimer=null,this._build(),this._bind(),this.refresh()}get state(){return this.app.state}_build(){this.root.innerHTML=`
      <header class="topbar glass">
        <div class="brand">${oe.plumbob}<div class="brand-t"><b>\u7B51\u5BB63D</b><i id="brandSub"></i></div></div>
        <div class="seg" id="seg">
          <button data-act="mode" data-v="view">\u89C2\u89C8</button>
          <button data-act="mode" data-v="build">\u5EFA\u9020</button>
        </div>
        <div class="spacer"></div>
        <button class="ibtn build-only" data-act="undo" id="bUndo" title="\u64A4\u9500">${oe.undo}</button>
        <button class="ibtn build-only" data-act="redo" id="bRedo" title="\u91CD\u505A">${oe.redo}</button>
        <button class="ibtn" data-act="menu" title="\u83DC\u5355">${oe.more}</button>
      </header>

      <div class="viewbar glass" id="viewbar">
        <button class="vbtn wide" data-act="wallmode" id="bWall" title="\u5899\u4F53\u663E\u793A">${oe.walls}<span></span></button>
        <button class="vbtn" data-act="time" id="bTime" title="\u663C\u591C"></button>
        <button class="vbtn" data-act="labels" id="bLabels" title="\u623F\u95F4\u6807\u7B7E">${oe.tag}</button>
        <button class="vbtn build-only" data-act="grid" id="bGrid" title="\u7F51\u683C">${oe.grid}</button>
      </div>

      <div class="hint" id="hint"></div>
      <div class="toast" id="toast"></div>
      <div class="dim" id="dim"></div>

      <nav class="rail glass build-only" id="rail">
        ${nv.map(e=>`<button class="tbtn" data-act="tool" data-v="${e.id}">${oe[e.icon]}<span>${e.name}</span></button>`).join("")}
      </nav>

      <div class="cambar glass" id="cambar">
        <button class="cbtn" data-act="cam" data-v="rl" title="\u5DE6\u8F6C">${oe.rotl}</button>
        <button class="cbtn" data-act="cam" data-v="rr" title="\u53F3\u8F6C">${oe.rotr}</button>
        <button class="cbtn" data-act="cam" data-v="in" title="\u653E\u5927">${oe.plus}</button>
        <button class="cbtn" data-act="cam" data-v="out" title="\u7F29\u5C0F">${oe.minus}</button>
        <button class="cbtn" data-act="cam" data-v="fit" title="\u5168\u666F">${oe.focus}</button>
      </div>

      <section class="sheet glass build-only" id="sheet">
        <button class="handle" data-act="sheet-toggle" aria-label="\u5C55\u5F00\u6216\u6536\u8D77"><i></i></button>
        <div class="sheet-body" id="sheetBody"></div>
      </section>

      <div class="menu glass" id="menu" hidden></div>
      <div class="modal" id="modal" hidden><div class="modal-card glass" id="modalCard"></div></div>
      <input type="file" id="fileIn" accept=".json,application/json,text/plain" hidden>
    `;let t=e=>document.getElementById(e);this.el={app:document.getElementById("app"),seg:t("seg"),brandSub:t("brandSub"),bUndo:t("bUndo"),bRedo:t("bRedo"),bWall:t("bWall"),bTime:t("bTime"),bLabels:t("bLabels"),bGrid:t("bGrid"),hint:t("hint"),toast:t("toast"),dim:t("dim"),rail:t("rail"),sheet:t("sheet"),sheetBody:t("sheetBody"),menu:t("menu"),modal:t("modal"),modalCard:t("modalCard"),fileIn:t("fileIn")},this._renderCatalog(),window.ResizeObserver&&new ResizeObserver(()=>this._sheetHeight()).observe(this.el.sheet)}_sheetHeight(){let t=this.state.mode==="build"&&!this.collapsed?this.el.sheet.offsetHeight+18:18;this.el.app.style.setProperty("--sheet-h",`${t}px`)}_renderCatalog(){let t=this.state,e=Qf(t.cat);this.el.sheetBody.innerHTML=`
      <div class="tabs" id="catTabs">
        ${Kf.map(n=>`<button class="tab${n.id===t.cat?" on":""}" data-act="cat" data-v="${n.id}">${oe[n.icon]}<span>${n.name}</span></button>`).join("")}
      </div>
      <div class="cards" id="catCards">
        ${e.map(n=>`<button class="card" data-item="${n.id}">
              <span class="thumb">${this.app.thumbs.get(n.id)?`<img alt="" draggable="false" src="${this.app.thumbs.get(n.id)}">`:""}</span>
              <b>${Hi(n.name)}</b><i>${sp(n)}</i>
            </button>`).join("")}
      </div>`}_bind(){let t=this.root;t.addEventListener("click",n=>{let i=n.target.closest("[data-act]");!i||i.disabled||this._act(i.dataset.act,i.dataset,i,n)}),t.addEventListener("input",n=>{if(n.target.dataset.act==="sel-rot"){let i=+n.target.value;this.app.editor.previewRotation(i);let r=this.el.sheetBody.querySelector("output");r&&(r.textContent=`${i}\xB0`)}}),t.addEventListener("change",n=>{n.target.dataset.act==="sel-rot"&&this.app.editor.commitRotation(),n.target.dataset.act==="room-name"&&this.app.editor.renameRoom(this.state.selection.id,n.target.value)});let e=null;t.addEventListener("pointerdown",n=>{let i=n.target.closest(".card[data-item]");i&&(e={id:i.dataset.item,x:n.clientX,y:n.clientY,pid:n.pointerId,started:!1,moved:!1})}),window.addEventListener("pointermove",n=>{if(!e||n.pointerId!==e.pid)return;let i=n.clientX-e.x,r=n.clientY-e.y;!e.started&&Math.abs(r)>10&&Math.abs(r)>Math.abs(i)*1.2?(e.started=!0,this.app.editor.beginCardDrag(e.id,n)):Math.hypot(i,r)>8&&(e.moved=!0)}),window.addEventListener("pointerup",n=>{if(!e||n.pointerId!==e.pid)return;let i=e;e=null,!i.started&&!i.moved&&this._act("item",{v:i.id},null,n)}),window.addEventListener("pointercancel",()=>{e=null}),this.el.fileIn.addEventListener("change",()=>{let n=this.el.fileIn.files&&this.el.fileIn.files[0];if(!n)return;let i=new FileReader;i.onload=()=>this.app.importPlan(String(i.result)),i.readAsText(n),this.el.fileIn.value=""}),this.el.modal.addEventListener("click",n=>{n.target===this.el.modal&&this.closeModal()}),document.addEventListener("pointerdown",n=>{this.menuOpen&&(this.el.menu.contains(n.target)||n.target.closest&&n.target.closest('[data-act="menu"]')||this._toggleMenu(!1))});for(let n of["pointerdown","wheel","touchstart"])t.addEventListener(n,i=>i.stopPropagation(),{passive:!0})}_act(t,e,n,i){let r=this.app,o=this.state,a=r.editor;switch(t){case"mode":r.setMode(e.v);break;case"tool":r.setTool(e.v);break;case"undo":r.undo();break;case"redo":r.redo();break;case"menu":this._toggleMenu();break;case"menu-close":this._toggleMenu(!1);break;case"wallmode":{let c=No.findIndex(l=>l.id===r.store.view.wallMode);r.setView({wallMode:No[(c+1)%No.length].id});break}case"time":{let c=Fo.findIndex(h=>h.id===r.store.view.time),l=Fo[(c+1)%Fo.length];r.setView({time:l.id}),this.toast(l.name);break}case"labels":r.setView({labels:!r.store.view.labels});break;case"grid":r.setView({grid:!r.store.view.grid});break;case"cam":r.cameraAction(e.v);break;case"sheet-toggle":this.collapsed=!this.collapsed,this.el.sheet.classList.toggle("collapsed",this.collapsed),this._sheetHeight();break;case"cat":o.cat=e.v,this._renderCatalog(),this._syncCards();break;case"item":o.itemId=e.v,o.tool!=="catalog"&&r.setTool("catalog"),a._setGhost(o.itemId),this.refresh(),r.haptic("select");break;case"door-style":o.door=e.v,this.refresh();break;case"window-style":o.window=e.v,this.refresh();break;case"floor-pick":o.floor=e.v,this.refresh();break;case"paint-pick":o.paint=e.v,this.refresh();break;case"wall-t":o.wallT=+e.v,this.refresh();break;case"paint-both":o.paintBoth=e.v==="1",this.refresh();break;case"sel-rot-l":a.rotateSelected(-90);break;case"sel-rot-r":a.rotateSelected(90);break;case"sel-dup":a.duplicateSelected();break;case"sel-del":a.deleteSelected();break;case"sel-color":a.setItemColor(e.v);break;case"sel-wall-paint":a.setWallPaint(e.side,e.v);break;case"sel-flip-swing":a.flipOpening("swing");break;case"sel-flip-hinge":a.flipOpening("hinge");break;case"sel-room-floor":a.setRoomFloor(o.selection.id,e.v);break;case"quality":r.setView({quality:e.v}),this._renderMenu();break;case"shot":this._toggleMenu(!1),r.screenshot();break;case"export":this._toggleMenu(!1),r.exportPlan();break;case"import":this._toggleMenu(!1),r.importPlan();break;case"exportlog":this._toggleMenu(!1),r.exportLog();break;case"reset":this._toggleMenu(!1),this.confirm("\u6062\u590D\u9ED8\u8BA4\u6237\u578B\uFF1F","\u4F60\u5F53\u524D\u7684\u6539\u52A8\u4F1A\u88AB\u66FF\u6362\uFF08\u53EF\u4EE5\u64A4\u9500\uFF09\u3002","\u6062\u590D",()=>r.resetPlan());break;case"modal-ok":this._modalOk&&this._modalOk(),this.closeModal();break;case"modal-cancel":this.closeModal();break;default:break}}refresh(){let t=this.app,e=this.state,n=t.store.view,i=e.mode==="build";this.el.app.classList.toggle("mode-build",i),this.el.app.classList.toggle("mode-view",!i),this.el.app.classList.toggle("night",n.time==="night"),this.el.app.classList.toggle("dusk",n.time==="dusk");for(let a of this.el.seg.children)a.classList.toggle("on",a.dataset.v===e.mode);this.el.bUndo.disabled=!t.store.canUndo,this.el.bRedo.disabled=!t.store.canRedo,this.el.brandSub.textContent=`${t.store.plan.meta.name||"\u6211\u7684\u5BB6"} \xB7 \u5957\u5185\u7EA6 ${Math.round(t.engine.rooms.totalArea())}\u33A1`;let r=No.find(a=>a.id===n.wallMode)||No[0];this.el.bWall.querySelector("span").textContent=r.name;let o=Fo.find(a=>a.id===n.time)||Fo[0];this.el.bTime.innerHTML=oe[o.icon],this.el.bTime.title=o.name,this.el.bLabels.classList.toggle("on",n.labels),this.el.bGrid.classList.toggle("on",n.grid);for(let a of this.el.rail.children)a.classList.toggle("on",a.dataset.v===e.tool);if(this.el.hint.textContent=i?iv[e.tool]||"":sv,e.tool==="catalog")this.el.sheetBody.querySelector("#catCards")||this._renderCatalog(),this._syncCards();else{let a=this._sheetHTML();a!==this._lastSheet&&(this._lastSheet=a,this.el.sheetBody.innerHTML=a)}this._sheetHeight()}_syncCards(){let t=this.state;for(let e of this.el.sheetBody.querySelectorAll(".card")){let n=e.dataset.item;e.classList.toggle("on",n===t.itemId);let i=e.querySelector(".thumb"),r=i.querySelector("img"),o=this.app.thumbs.get(n);o?(r||(r=document.createElement("img"),r.alt="",r.draggable=!1,i.appendChild(r)),r.getAttribute("src")!==o&&r.setAttribute("src",o)):r&&r.remove()}for(let e of this.el.sheetBody.querySelectorAll(".tab"))e.classList.toggle("on",e.dataset.v===t.cat)}thumbReady(){this.state.tool==="catalog"&&this._syncCards()}_sheetHTML(){let t=this.state,e=t.tool;if(e==="select")return this._selHTML()||this._tipHTML("\u70B9\u9009\u573A\u666F\u91CC\u7684\u5BB6\u5177\u3001\u95E8\u7A97\u3001\u5899\u4F53\u6216\u5730\u677F");if(e==="wall")return`<div class="row"><span class="row-t">\u5899\u539A</span>
        <div class="chips">
          <button class="chip${t.wallT===.12?" on":""}" data-act="wall-t" data-v="0.12">120 mm</button>
          <button class="chip${t.wallT===.24?" on":""}" data-act="wall-t" data-v="0.24">240 mm</button>
        </div></div>
        <div class="row"><span class="row-t">\u65B0\u5899\u989C\u8272</span>${this._swatches(_s,t.paint,"paint-pick")}</div>`;if(e==="room")return`<div class="row"><span class="row-t">\u65B0\u623F\u95F4\u5730\u677F</span>${this._swatches(Object.entries(ur).map(([n,i])=>({id:n,name:i.name,color:i.swatch})),t.floor,"floor-pick",!0)}</div>`;if(e==="door"||e==="window"){let n=e==="door"?mu:gu,i=e==="door"?t.door:t.window;return`<div class="styles">
        ${n.map(r=>`<button class="style${r.key===i?" on":""}" data-act="${e}-style" data-v="${r.key}">
              <span class="sicon">${oe[e]}</span><b>${r.name}</b><i>${r.w} \xD7 ${r.h} m</i></button>`).join("")}
      </div>`}return e==="floor"?`<div class="row"><span class="row-t">\u5730\u677F\u6750\u8D28</span>${this._swatches(Object.entries(ur).map(([n,i])=>({id:n,name:i.name,color:i.swatch})),t.floor,"floor-pick",!0)}</div>`:e==="paint"?`<div class="row"><span class="row-t">\u5899\u6F06\u989C\u8272</span>${this._swatches(_s,t.paint,"paint-pick")}</div>
        <div class="row"><span class="row-t">\u5237\u6CD5</span><div class="chips">
          <button class="chip${t.paintBoth?"":" on"}" data-act="paint-both" data-v="0">\u53EA\u5237\u70B9\u4E2D\u7684\u90A3\u4E00\u9762</button>
          <button class="chip${t.paintBoth?" on":""}" data-act="paint-both" data-v="1">\u6574\u9762\u5899</button>
        </div></div>`:""}_swatches(t,e,n,i=!1){return`<div class="swatches${i?" sq":""}">${t.map(r=>`<button class="sw${r.id===e?" on":""}" data-act="${n}" data-v="${r.id}" title="${Hi(r.name)}" style="--c:${r.color}"><i></i></button>`).join("")}</div>`}_tipHTML(t){return`<div class="tip"><span>${oe.info}</span>${Hi(t)}</div>`}_selHTML(){var i,r;let e=this.state.selection,n=this.app.store.plan;if(!e)return"";if(e.type==="item"){let o=n.items.find(h=>h.id===e.id),a=o&&gn(o.type);if(!a)return"";let c=a.colors&&a.colors.length>1?a.colors:null,l=this.app.thumbs.get(a.id);return`
        <div class="sel-head">
          <span class="sel-thumb">${l?`<img alt="" src="${l}">`:""}</span>
          <div class="sel-title"><b>${Hi(a.name)}</b><i>${sp(a)} \xB7 \u9AD8 ${+a.h.toFixed(2)} m</i></div>
          <button class="ibtn sm" data-act="sel-dup" title="\u590D\u5236">${oe.copy}</button>
          <button class="ibtn sm danger" data-act="sel-del" title="\u5220\u9664">${oe.trash}</button>
        </div>
        ${c?`<div class="row"><span class="row-t">\u989C\u8272</span><div class="swatches">${c.map(h=>`<button class="sw${h===(o.color||c[0])?" on":""}" data-act="sel-color" data-v="${h}" style="--c:${h}"><i></i></button>`).join("")}</div></div>`:""}
        <div class="row">
          <span class="row-t">\u671D\u5411</span>
          <button class="ibtn sm" data-act="sel-rot-l" title="\u5DE6\u8F6C 90\xB0">${oe.rotl}</button>
          <input class="slider" type="range" min="-180" max="180" step="5" value="${Math.round(o.rot||0)}" data-act="sel-rot">
          <output>${Math.round(o.rot||0)}\xB0</output>
          <button class="ibtn sm" data-act="sel-rot-r" title="\u53F3\u8F6C 90\xB0">${oe.rotr}</button>
        </div>`}if(e.type==="wall"){let o=n.walls.find(c=>c.id===e.id);if(!o)return"";let a=Math.hypot(o.x2-o.x1,o.z2-o.z1);return`
        <div class="sel-head">
          <span class="sel-thumb ico">${oe.wall}</span>
          <div class="sel-title"><b>\u5899\u4F53</b><i>\u957F ${a.toFixed(2)} m \xB7 \u539A ${Math.round(o.t*1e3)} mm</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="\u5220\u9664">${oe.trash}</button>
        </div>
        <div class="row"><span class="row-t">A \u9762</span>${this._swatches(_s,o.ca,"sel-wall-paint",!1).replace(/data-act="sel-wall-paint"/g,'data-act="sel-wall-paint" data-side="a"')}</div>
        <div class="row"><span class="row-t">B \u9762</span>${this._swatches(_s,o.cb,"sel-wall-paint",!1).replace(/data-act="sel-wall-paint"/g,'data-act="sel-wall-paint" data-side="b"')}</div>`}if(e.type==="opening"){let o=n.openings.find(c=>c.id===e.id);if(!o)return"";let a=o.kind!=="window";return`
        <div class="sel-head">
          <span class="sel-thumb ico">${oe[a?"door":"window"]}</span>
          <div class="sel-title"><b>${rv[o.kind]||"\u6D1E\u53E3"}</b><i>\u5BBD ${o.w} m \xB7 \u9AD8 ${o.h} m</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="\u5220\u9664">${oe.trash}</button>
        </div>
        ${a&&o.kind!=="sliding"?`<div class="row"><span class="row-t">\u5F00\u5411</span><div class="chips">
                <button class="chip" data-act="sel-flip-swing">${oe.flip}\u5185\u5916\u7FFB\u8F6C</button>
                ${o.kind==="door"?`<button class="chip" data-act="sel-flip-hinge">${oe.flip}\u5DE6\u53F3\u6362\u8FB9</button>`:""}
              </div></div>`:""}
        <div class="tip"><span>${oe.info}</span>\u62D6\u52A8\u5B83\u53EF\u4EE5\u6CBF\u5899\u79FB\u52A8</div>`}if(e.type==="room"){let o=n.rooms.find(c=>c.id===e.id);if(!o)return"";let a=(r=(i=this.app.engine.rooms.entries.get(o.id))==null?void 0:i.area)!=null?r:0;return`
        <div class="sel-head">
          <span class="sel-thumb ico">${oe.room}</span>
          <div class="sel-title"><input class="name" data-act="room-name" value="${Hi(o.name)}" maxlength="12" aria-label="\u623F\u95F4\u540D"><i>\u7EA6 ${a.toFixed(1)}\u33A1</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="\u5220\u9664\u5730\u677F">${oe.trash}</button>
        </div>
        <div class="row"><span class="row-t">\u5730\u677F</span>${this._swatches(Object.entries(ur).map(([c,l])=>({id:c,name:l.name,color:l.swatch})),o.floor,"sel-room-floor",!0)}</div>`}return""}onSelect(){this.refresh()}toast(t,e="info"){let n=this.el.toast;n.textContent=t,n.className=`toast show ${e}`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),2e3)}dim(t,e,n){let i=this.el.dim;if(!t){i.classList.remove("show");return}i.textContent=t,i.style.left=`${e}px`,i.style.top=`${n}px`,i.classList.add("show")}confirm(t,e,n,i){this._modalOk=i,this.el.modalCard.innerHTML=`<h3>${Hi(t)}</h3><p>${Hi(e)}</p>
      <div class="modal-actions"><button class="btn" data-act="modal-cancel">\u53D6\u6D88</button><button class="btn primary" data-act="modal-ok">${Hi(n)}</button></div>`,this.el.modal.hidden=!1}closeModal(){this.el.modal.hidden=!0,this._modalOk=null}get modalOpen(){return!this.el.modal.hidden}_toggleMenu(t){let e=this.el.menu;(t===void 0?e.hidden:t)?(this._renderMenu(),e.hidden=!1):e.hidden=!0}get menuOpen(){return!this.el.menu.hidden}_renderMenu(){let t=this.app.store.view.quality,e=(n,i)=>`<button class="${t===n?"on":""}" data-act="quality" data-v="${n}">${i}</button>`;this.el.menu.innerHTML=`
      <div class="menu-head"><b>\u8BBE\u7F6E</b><button class="ibtn sm" data-act="menu-close">${oe.close}</button></div>
      <div class="menu-row"><span>\u753B\u8D28</span><div class="seg sm">${e("auto","\u81EA\u52A8")}${e("high","\u9AD8")}${e("mid","\u4E2D")}${e("low","\u4F4E")}</div></div>
      <button class="menu-item" data-act="shot">${oe.camera}<span>\u622A\u56FE\u4FDD\u5B58</span></button>
      <button class="menu-item" data-act="export">${oe.download}<span>\u5BFC\u51FA\u6237\u578B</span></button>
      <button class="menu-item" data-act="import">${oe.upload}<span>\u5BFC\u5165\u6237\u578B</span></button>
      <button class="menu-item" data-act="exportlog">${oe.info}<span>\u5BFC\u51FA\u8FD0\u884C\u65E5\u5FD7</span></button>
      <button class="menu-item danger" data-act="reset">${oe.reset}<span>\u6062\u590D\u9ED8\u8BA4\u6237\u578B</span></button>
      <div class="menu-foot">\u7B51\u5BB63D v${yl} \xB7 three.js r180</div>`}updateLabels(){let t=this.app.store.view.labels,e=this.app.engine.rooms,n=new Set;if(t)for(let[i,r]of e.entries){n.add(i);let o=this.labelEls.get(i);o||(o=document.createElement("div"),o.className="rlabel",o.dataset.room=i,o.innerHTML="<b></b><span></span>",this.labels.appendChild(o),this.labelEls.set(i,o));let a=`${r.area.toFixed(1)}\u33A1`;o._name!==r.room.name&&(o.firstChild.textContent=r.room.name,o._name=r.room.name),o._area!==a&&(o.lastChild.textContent=a,o._area=a);let c=this.app.engine.project(r.center[0],.05,r.center[1]),l=!c.behind&&c.x>-60&&c.y>-30&&c.x<window.innerWidth+60&&c.y<window.innerHeight+30;o.style.display=l?"":"none",l&&(o.style.transform=`translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0) translate(-50%,-50%)`)}for(let[i,r]of this.labelEls)n.has(i)||(r.remove(),this.labelEls.delete(i))}};function xu(s,t){let e=document.createElement("a");e.href=s,e.download=t,document.body.appendChild(e),e.click(),e.remove()}var _u=class{constructor(){np(),this.store=new ko,this.state={mode:"view",tool:"select",selection:null,cat:"living",itemId:null,door:"door",window:"std",floor:"oak",paint:"white",wallT:.12,paintBoth:!1},this.engine=new fl(document.getElementById("stage")),this.thumbs=new pl(this.engine),this.editor=new vl(this),this.ui=new Ml(this),this.thumbs.onThumb=()=>this.ui.thumbReady(),this.store.on((e,n)=>{e==="plan"?(n.quiet||this.engine.setPlan(this.store.plan),this.editor.validateSelection(),this.editor._updateSel(),this.ui.refresh()):e==="view"&&(this.applyView(),this.ui.refresh())}),this.engine.onQualityDrop=e=>{this.ui.toast(`\u5DF2\u81EA\u52A8\u5207\u6362\u5230${e==="mid"?"\u4E2D":"\u4F4E"}\u753B\u8D28\u4EE5\u4FDD\u8BC1\u6D41\u7545`),Ve("quality.drop",e)},this.engine.setPlan(this.store.plan),this.applyView(),this._fit(!1),this.engine.rig.jump(),this.engine.walls.setCamera(this.engine.camera.position),this.engine.walls.settle(),this.ui.refresh(),this.engine.onFrame(()=>this.ui.updateLabels()),window.addEventListener("resize",()=>this._fit(!0)),this.engine.start(),this.thumbs.start();let t=new URLSearchParams(location.search);t.get("quality")&&(this.forceQuality=t.get("quality"),this.applyView()),t.get("time")&&this.engine.setTime(t.get("time"),!0),t.get("walls")&&this.engine.setWallMode(t.get("walls")),t.get("mode")==="build"&&this.setMode("build"),t.get("tool")&&this.setTool(t.get("tool")),t.get("item")&&(this.state.itemId=t.get("item"),this.setTool("catalog"));for(let e of["theta","phi","dist"])t.get(e)&&(this.engine.rig.g[e]=+t.get(e));(t.get("theta")||t.get("phi")||t.get("dist"))&&this.engine.rig.jump(),window.House3D={app:this,log:{dump:()=>gl(),clear:fu,event:Ve},onImportJson:e=>this.importPlan(e),onBackPressed:()=>this.ui.modalOpen?(this.ui.closeModal(),!0):this.ui.menuOpen?(this.ui._toggleMenu(!1),!0):this.state.selection?(this.editor.select(null),!0):this.state.mode==="build"?(this.setMode("view"),!0):!1},Ve("boot",{v:yl,ua:navigator.userAgent.slice(0,120),dpr:window.devicePixelRatio,screen:`${window.screen.width}x${window.screen.height}`,cores:navigator.hardwareConcurrency,webgl2:this.engine.renderer.capabilities.isWebGL2}),Ve("boot.css",[...document.styleSheets].map(e=>e.href||"inline").join(","))}applyView(){let t=this.store.view;this.engine.setWallMode(t.wallMode),this.engine.setTime(t.time,!0),this.engine.setGrid(t.grid&&this.state.mode==="build");let e=this.forceQuality||t.quality;if(this.engine.autoQuality=e==="auto",e==="auto"){let n=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),i=navigator.hardwareConcurrency||4;this.engine.setQuality(n?i>=8?"high":"mid":"high")}else this.engine.setQuality(e)}setView(t){this.store.setView(t)}_insets(){let t=this.engine.width,e=this.engine.height,n=t>e;if(this.state.mode!=="build")return n?{l:14,r:70,t:66,b:46}:{l:14,r:14,t:76,b:58};let i=this.ui.el.sheet.getBoundingClientRect();return n?{l:122,r:i.width+22,t:66,b:14}:{l:72,r:56,t:76,b:e-i.top+10}}_fit(t=!0){this.engine.fitView(t,this._insets())}setMode(t){this.state.mode!==t&&(this.state.mode=t,this.state.selection=null,this.editor.reset(),this.engine.setGrid(this.store.view.grid&&t==="build"),this.ui.refresh(),this._fit(!0),this.haptic("select"),Ve("mode",t))}setTool(t){this.state.tool!==t&&(this.state.tool=t,this.state.selection=null,this.editor.reset(),t==="catalog"&&this.state.itemId&&this.editor._setGhost(this.state.itemId),this.ui.refresh(),this.haptic("tap"),Ve("tool",t))}undo(){this.store.undo()&&(this.ui.toast("\u5DF2\u64A4\u9500"),this.haptic("tap"),Ve("undo",`depth=${this.store.undoStack.length}`))}redo(){this.store.redo()&&(this.ui.toast("\u5DF2\u91CD\u505A"),this.haptic("tap"),Ve("redo",`depth=${this.store.redoStack.length}`))}onRoomTap(t){let e=this.engine.rooms.entries.get(t);e&&(this.state.mode==="build"?this.editor.select({type:"room",id:t}):this.engine.rig.focus(e.center[0],e.center[1],Math.max(9,this.engine.rig.g.dist*.5)),this.haptic("select"))}cameraAction(t){let e=this.engine.rig;switch(t){case"rl":e.orbit(-Math.PI/4,0);break;case"rr":e.orbit(Math.PI/4,0);break;case"in":e.zoomBy(.78);break;case"out":e.zoomBy(1.28);break;case"fit":this._fit(!0);break;default:break}this.haptic("tap")}haptic(t){try{window.AndroidHost&&window.AndroidHost.haptic&&window.AndroidHost.haptic(t)}catch(e){}}screenshot(){try{let t=this.engine.screenshot(),e=`house3d-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.png`;if(window.AndroidHost&&window.AndroidHost.saveImage){let n=window.AndroidHost.saveImage(t,e);this.ui.toast(n?"\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C":"\u4FDD\u5B58\u5931\u8D25",n?"ok":"warn"),Ve("shot",n?"saved:"+e:"save FAILED")}else xu(t,e),this.ui.toast("\u622A\u56FE\u5DF2\u4FDD\u5B58","ok"),Ve("shot","downloaded")}catch(t){ki("E","shot",String(t&&t.stack?t.stack:t)),this.ui.toast("\u622A\u56FE\u5931\u8D25","warn")}}exportPlan(){let t=this.store.exportJSON(),e=`house3d-plan-${new Date().toISOString().slice(0,10)}.json`;if(window.AndroidHost&&window.AndroidHost.exportJson){let n=window.AndroidHost.exportJson(t,e);this.ui.toast(n?"\u5DF2\u5BFC\u51FA\u5230 Download/House3D":"\u5BFC\u51FA\u5931\u8D25",n?"ok":"warn"),Ve("export",n?e:"FAILED")}else xu(URL.createObjectURL(new Blob([t],{type:"application/json"})),e),this.ui.toast("\u6237\u578B\u6587\u4EF6\u5DF2\u5BFC\u51FA","ok"),Ve("export","downloaded")}exportLog(){zi(!0);let t=gl(),e=`house3d-log-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.json`;if(window.AndroidHost&&window.AndroidHost.exportJson){let n=window.AndroidHost.exportJson(t,e);this.ui.toast(n?"\u65E5\u5FD7\u5DF2\u5BFC\u51FA\u5230 Download/House3D":"\u5BFC\u51FA\u5931\u8D25",n?"ok":"warn"),Ve("exportlog",n?e:"FAILED")}else xu(URL.createObjectURL(new Blob([t],{type:"text/plain"})),e.replace(".json",".txt")),this.ui.toast("\u65E5\u5FD7\u5DF2\u5BFC\u51FA","ok")}importPlan(t){if(t===void 0){if(window.AndroidHost&&window.AndroidHost.importJson){let n=window.AndroidHost.importJson();Ve("import",n?"picker opened":"open FAILED");return}this.ui.el.fileIn.click();return}let e=this.store.importJSON(t);this.ui.toast(e?"\u6237\u578B\u5DF2\u5BFC\u5165":"\u6587\u4EF6\u683C\u5F0F\u4E0D\u5BF9",e?"ok":"warn"),Ve("import",e?"applied":"BAD FILE"),e&&this._fit(!0)}resetPlan(){this.store.reset(),this.state.selection=null,this.editor.reset(),this._fit(!1),this.ui.toast("\u5DF2\u6062\u590D\u9ED8\u8BA4\u6237\u578B","ok")}};function ov(){let s=document.getElementById("boot");try{let t=new _u;requestAnimationFrame(()=>{s.classList.add("hide"),setTimeout(()=>s.remove(),700),window.__READY=!0})}catch(t){ki("E","boot",String(t&&t.stack?t.stack:t)),zi(!0),console.error("[boot]",t&&t.stack?t.stack:String(t)),s.classList.add("error"),s.querySelector(".boot-msg").textContent="\u542F\u52A8\u5931\u8D25\uFF1A"+(t&&t.message?t.message:t)}}ov();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
