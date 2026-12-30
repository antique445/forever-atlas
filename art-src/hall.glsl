// A vaulted hall. W half width, H wall height, K how pointed, P bay length, ZE where it ends.
#ifndef MAXL
#define MAXL 5
#endif
float prof(vec2 q,float w,float h,float k){q.x=abs(q.x);return q.y<h?q.x-w:length(vec2(q.x+k,q.y-h))-(w+k);}
float bay(float z){return mod(z+P*.5,P)-P*.5;}
float wallTex(vec3 p,vec3 n0){return 0.;}
float map(vec3 p){
 float d=1e9,id;M=1.;
 vec2 q=vec2(abs(p.x),p.y);float z=bay(p.z),zi=floor((p.z+P*.5)/P),sx=sign(p.x);
 // niches between the pillars
 float zn=mod(p.z,P)-P*.5;
 float inside=prof(p.xy,W,H,K);
 float niche=max(prof(vec2(zn,p.y-.35),NW,NH,NW*.55),abs(q.x-W)-ND);niche=max(niche,-(p.y-.35));
 float room=min(inside,niche);
 float w=-room;
 if(w<.6){float a=q.y<H?q.y:H+atan(q.y-H,q.x+K)*(W+K);
#if WALL==1
  w-=.085*bricks(vec2(p.z+sx*3.,a),vec2(1.25,.62),id)+.05*fbm3(p*3.);
#elif WALL==2
  w-=.75*ridge(p*vec3(.32,.42,.32))+.16*fbm(p*1.7)-.42;
#else
  vec2 g=vec2(p.z,a);vec2 c=abs(fract(g/vec2(1.6,1.2))-.5)*vec2(1.6,1.2);float e=min(.8-c.x,.6-c.y);w-=.06*smoothstep(0.,.05,e)+.05*smoothstep(.055,.03,length(vec2(.68,.48)-c));
#endif
 }
 U(d,w,1.);
 // floor
 float fl=p.y;
#if FLOOR==1
 if(fl<.4)fl-=.06*bricks(p.xz+vec2(0,.4),vec2(1.5,1.2),id)+.03*fbm3(p*4.);
#elif FLOOR==2
 fl+=.06-.5*fbm3(vec3(p.xz*.7,2.))+.2-.08*fbm3(p*5.);
#endif
#ifdef CHANNEL
 fl=max(fl,-(max(q.x-CHANNEL-.25*fbm3(vec3(0,0,p.z*.8)),-p.y-1.6)));
 U(d,p.y+.62-.1*fbm3(vec3(p.xz*1.4,1.)),6.);
#endif
#ifdef STEPS
 {float s=max(p.z-ZE+5.,0.);float st=min(floor(s/.6)+1.,8.)*.24*step(.001,s);fl=min(fl,max(p.y-st,-(p.z-ZE+5.)));}
#endif
 U(d,fl,3.);
 // pillars and ribs
#if PIL==1
 vec3 b=vec3(q.x-W+.15,p.y,z);float e=box(b-vec3(0,H*.5,0),vec3(.46,H*.5,.46))-.05;
 e=min(e,box(b-vec3(0,.3,0),vec3(.68,.3,.68))-.05);e=min(e,box(b-vec3(0,H-.1,0),vec3(.68,.24,.68))-.05);
 e=min(e,max(max(-inside-.42,inside),abs(z)-.34)+max(0.,H-.2-p.y));
 if(e<.4)e-=.06*bricks(vec2(abs(b.x)>abs(z)?z:b.x,p.y),vec2(.8,.55),id)+.035*fbm3(p*5.);
 U(d,e,1.5);
#elif PIL==2
 vec3 b=vec3(q.x-W+.55,p.y,z);float a2=atan(b.z,b.x);float e=length(b.xz)-.46-.035*abs(sin(a2*6.));e=max(e,p.y-H);
 e=min(e,cyl(b-vec3(0,.25,0),.72,.25)-.05);e=min(e,cyl(b-vec3(0,H-.15,0),.7,.16)-.06);
 e=min(e,max(max(-inside-.5,inside),abs(z)-.3)+max(0.,H-.2-p.y));
 e-=.05*fbm3(p*4.);U(d,e*.9,1.5);
#elif PIL==3
 float hh=H+.6;vec3 b=vec3(q.x-W+.55+.12*sin(zi*9.),p.y,z);float e=box(b-vec3(0,hh*.5,0),vec3(.2,hh*.5,.2))-.03;
 e=min(e,box(vec3(p.x,p.y-hh+.05*sin(zi*5.),z),vec3(W+.2,.21,.24))-.03);
 {vec3 c=vec3(q.x-W+1.05,p.y-hh+.75,z);c.xy=rot(.785)*c.xy;e=min(e,box(c,vec3(.12,.85,.12))-.02);}
 e-=.03*n3(vec3(p.x*9.,p.y*1.3,p.z*9.));U(d,e*.85,4.);
 U(d,box(vec3(p.x,p.y-hh-.32,mod(p.z,.5)-.25),vec3(W+.2,.05,.2)),4.);
#endif
 // the far wall with its gate
 float g=ZE-p.z;if(g<.6)g-=.08*bricks(p.xy+vec2(.3,0),vec2(1.2,.6),id)+.05*fbm3(p*3.);
 float hole=prof(vec2(p.x,p.y-GY),GW,GH,GW*.7);g=max(g,-hole);
 float rim=max(abs(hole-.18)-.22,abs(p.z-ZE)-.4)-.05*fbm3(p*4.);U(d,g,1.);U(d,rim,1.5);
 U(d,ZE+1.6-p.z,7.);
#ifdef BARS
 {float bx=mod(p.x,.5)-.25;float e2=max(min(length(vec2(bx,p.z-ZE))-.06,length(vec2(mod(p.y,1.)-.5,p.z-ZE))-.05),hole);U(d,e2,5.);}
#endif
 // rubble
#ifdef RUB
 {vec2 c=floor(p.xz/1.7);vec2 r=h22(c);if(r.x<RUB&&abs((c.x+.5)*1.7)>1.3){vec3 b=vec3((fract(p.xz/1.7)-.5-(r-.5)*.4)*1.7,p.y).xzy;b.y-=.05;float s=.16+.34*r.y;b.xz*=rot(r.x*40.);b.xy*=rot(r.y*2.);U(d,(box(b,vec3(s,s*.7,s*.8)*.7)-.1-.14*fbm3(p*4.))*.8,2.);}}
#endif
#ifdef CHAINS
 {float zc=mod(p.z+P*.18,P)-P*.5,i=floor((p.z+P*.18)/P);float x0=(h11(i*3.1)-.5)*W*1.3,y0=H*(.55+.4*h11(i*7.));vec3 c=vec3(p.x-x0,p.y,zc);float yy=mod(c.y,.34)-.17;float tw=step(.5,fract(floor(c.y/.34)*.5));vec3 k=tw>0.?vec3(c.x,yy,c.z):vec3(c.z,yy,c.x);k.y=max(abs(k.y)-.09,0.);float e=length(vec2(length(k.xy)-.085,k.z))-.03;U(d,max(e,y0-p.y),5.);}
#endif
#ifdef BANNER
 {float e=box(vec3(q.x-W+.86+.05*sin(p.y*3.+zi)+.03*sin(p.z*8.),p.y-H*.56,z),vec3(.02,H*.3,.36+0.*p.y));e=max(e,-(p.y-H*.26-abs(z)*.9));U(d,e*.8,8.);}
#endif
#ifdef TOMBS
 {vec3 b=vec3(q.x-W+1.7,p.y,zn);float e=box(b-vec3(0,.38,0),vec3(.5,.36,1.05))-.04;e=min(e,box(b-vec3(0,.86,0),vec3(.6,.09,1.18))-.05);e-=.03*fbm3(p*6.);U(d,e,1.5);}
#endif
#ifdef CRATES
 {float r=h11(zi*3.+sx);vec3 b=vec3(q.x-W+1.35,p.y-.42,zn-(r-.5));b.xz*=rot(r*3.);float e=box(b,vec3(.42))-.02;e=max(e,-box(vec3(b.x,b.y,abs(b.z)-.44),vec3(.3,.3,.06)));U(d,e+step(.6,r)*9.,4.);b=vec3(q.x-W+1.1,p.y-.55,zn+1.3-r);U(d,length(vec2(length(b.xz)-.0,0.))-.36-.09*cos(clamp(b.y,-.6,.6)*2.6)+max(0.,abs(b.y)-.55)*2.,4.);}
#endif
#ifdef PIPES
 {vec2 c=vec2(q.x-W+.55,p.y-H*.72);float e=length(c)-.2;e=min(e,max(length(c)-.29,abs(mod(p.z,1.8)-.9)-.09));c=vec2(q.x-W+.4,p.y-H*.42);e=min(e,length(c)-.12);U(d,e,5.);
  vec3 g3=vec3(q.x-W+.2,p.y-H*.5,zn);float a=atan(g3.y,g3.z),r=length(g3.yz);float t2=1.02+.12*smoothstep(-.3,.3,sin(a*12.));float e2=max(max(r-t2,-(r-.42)),abs(g3.x)-.12);e2=min(e2,max(r-.2,abs(g3.x)-.2));{float an=floor(a/1.0472+.5)*1.0472;vec2 sp=rot(an)*vec2(g3.z,g3.y);e2=min(e2,max(abs(sp.y)-.09,max(r-.95,abs(g3.x)-.08)));}U(d,e2,5.);}
#endif
#ifdef WATERY
 U(d,p.y-WATERY,13.);
#endif
 return d*.82;
}
vec3 TORCHP(int i){float s=mod(float(i),2.)<.5?-1.:1.;float k=floor(float(i)*.5);return vec3(s*(W-.98),TY,k*P);}
vec3 albedo(vec3 p,vec3 n,float m){float f=fbm(p*1.6),g=fbm(p*6.);vec3 c;float id;
 if(m<1.2){c=mix(CA,CB,f*1.3-.1);if(WALL==1){bricks(vec2(p.z+sign(p.x)*3.,p.y),vec2(1.25,.62),id);c*=.7+.6*id;}}
 else if(m<1.8){c=mix(CA,CB,.55+.5*g)*1.12;}
 else if(m<2.5)c=mix(CA,CB,g)*.9;
 else if(m<3.5){c=mix(CF,CF*1.7,g);bricks(p.xz+vec2(0,.4),vec2(1.5,1.2),id);if(FLOOR==1)c*=.72+.55*id;}
 else if(m<4.5){float w=n3(vec3(p.x*14.,p.y*1.6,p.z*14.));c=mix(vec3(.16,.085,.04),vec3(.42,.25,.12),w*.8+.2*g);}
 else if(m<5.5)c=mix(CM*.5,CM,g*1.2);
 else if(m<8.5&&m>7.5){c=CC*(.6+.7*g);float zz=bay(p.z);if(abs(zz)>.3)c=vec3(.7,.5,.16);if(abs(length(vec2(zz,p.y-H*.6))-.17)<.035)c=vec3(.75,.55,.2);}
 else c=vec3(.3);
#ifdef MOSS
 if(m<3.6)c=mix(c,MOSS*(.5+g),sat(n.y*1.2+f*1.6-1.15));
#endif
 return c*mix(.62,1.,smoothstep(0.,1.6,p.y+f));}
vec3 lava(vec3 p){float a=fbm(vec3(p.xz*.9+fbm3(vec3(p.xz*.8,3.))*1.4,.5));float c=smoothstep(.62,.36,a);return mix(vec3(.05,.012,.008),mix(LAVA,vec3(1.,.8,.35),smoothstep(.5,1.,c))*3.2,smoothstep(.12,.75,c));}
vec3 gate(vec3 p){vec2 u=(p.xy-vec2(0,GY+GH*.55))/vec2(GW,GH);float s=n3(vec3(u*3.,1.))*.5+n3(vec3(u*7.,4.))*.25;return GLOW*(1.3+1.4*smoothstep(1.5,.0,length(u)))*(.72+.6*s);}
vec3 light(vec3 p,vec3 n,vec3 rd,float m,vec3 al){
 float A=ao(p,n);vec3 c=al*AMB*A*(.6+.4*n.y)+al*A*.05*GLOW;float sp=m>4.6&&m<5.5?1.2:m>2.6&&m<3.5?WET:.22,gl=m>4.6&&m<5.5?40.:26.;
 for(int i=0;i<MAXL*2;i++){vec3 l=TORCHP(i)-p;float r=length(l);l/=r;float nl=max(dot(n,l),0.);if(r>14.)continue;float sh=nl>0.?shadow(p+n*.03,l,r-.35,14.):0.;float at=1./(1.+r*r*.16);c+=(al*nl+sp*.25*pow(max(dot(reflect(rd,n),l),0.),gl))*TC*TI*at*sh;}
 {vec3 l=vec3(0,GY+GH*.6,ZE-.4)-p;float r=length(l);l/=r;float nl=max(dot(n,l),0.);float sh=nl>0.?shadow(p+n*.03,l,r-.5,7.):0.;c+=(al*nl+sp*.6*pow(max(dot(reflect(rd,n),l),0.),18.))*GLOW*GI/(1.+r*r*.022)*sh;}
#ifdef CHANNEL
 {vec3 l=vec3(clamp(p.x,-CHANNEL,CHANNEL),-.6,p.z)-p;float r=length(l);l/=max(r,.01);c+=al*LAVA*4.2*(.35+.65*max(dot(n,l),0.))/(1.+r*r*.34)*sqrt(A);}
#endif
#ifdef TOP
 {vec3 l=normalize(TOP);float s=shadow(p+n*.03,l,8.,8.);c+=al*TOPC*max(dot(n,l),0.)*s;}
#endif
 return c;}
vec3 render(vec3 ro,vec3 rd,mat3 cam,out float T){
 float t=.05;int i;for(i=0;i<260;i++){float h=map(ro+rd*t);if(h<.0007*t||t>70.)break;t+=h*.9;}T=t;
 vec3 p=ro+rd*t;map(p);float m=M;vec3 c;
 if(m>5.6&&m<6.5)c=lava(p);else if(m>6.6&&m<7.5)c=gate(p);
 else{vec3 n=nrm(p,.0012*t+.0015);
#if WALL==2
  {float e=.03;vec3 b=vec3(fbm(p*3.+vec3(e,0,0)),fbm(p*3.+vec3(0,e,0)),fbm(p*3.+vec3(0,0,e)))-fbm(p*3.);n=normalize(n-b/e*.09);}
#endif
  if(m>12.5){float e=.02;vec2 g=vec2(fbm3(vec3(p.xz*2.5+vec2(e,0),1.)),fbm3(vec3(p.xz*2.5+vec2(0,e),1.)))-fbm3(vec3(p.xz*2.5,1.));n=normalize(vec3(-g.x/e*.05,1.,-g.y/e*.05));}
  c=m>12.5?vec3(0):light(p,n,rd,m,albedo(p,n,m));
  if(m>12.5){float fr=.06+.94*pow(1.-max(dot(-rd,n),0.),4.);vec3 r=reflect(rd,n);r.y=abs(r.y);float s=.08;vec3 ro2=p+vec3(0,.04,0);for(int j=0;j<130;j++){float h=map(ro2+r*s);if(h<.002*s||s>50.)break;s+=h;}vec3 p2=ro2+r*s;map(p2);float m2=M;vec3 c2;if(m2>6.6&&m2<7.5)c2=gate(p2);else if(m2>12.5)c2=WC*.3;else{vec3 n2=nrm(p2,.01);c2=light(p2,n2,r,m2,albedo(p2,n2,m2));}
   for(int k=0;k<MAXL*2;k++)c2+=TC*glow(ro2,r,TORCHP(k),s)*AIR*.8;c=mix(WC*(.25+.2*AMB),c2,sat(fr+.12));}}
 return c;}
void main(){
 vec2 uv=(2.*(gl_FragCoord.xy+O)-R)/R.y;vec3 ro=CAMP,ta=CAMT;mat3 cam=look(ro,ta,ROLL);vec3 rd=normalize(cam*vec3(uv,FOV));float t;
 vec3 c=render(ro,rd,cam,t);
 float fg=1.-exp(-t*FOG);vec3 fc=FOGC*(.75+.5*fbm3(vec3(uv*1.5,3.)));c=mix(c,fc,fg);
 for(int i=0;i<MAXL*2;i++)c+=TC*glow(ro,rd,TORCHP(i),t)*AIR;
 c+=GLOW*glow(ro,rd,vec3(0,GY+GH*.6,ZE+.3),min(t,ZE+1.-ro.z))*GAIR;
#ifdef RAYS
 {float s=0.;for(int i=0;i<34;i++){float tt=(float(i)+h21(gl_FragCoord.xy+O))/34.*min(t,20.);vec3 q=ro+rd*tt;q.xz-=q.y*vec2(.35,.1);float b=smoothstep(.52,.78,n3(vec3(q.xz*.75,4.)));s+=b*smoothstep(0.,H+2.,q.y);}c+=RAYS*s/34.;}
#endif
 for(int i=0;i<MAXL*2;i++)c+=flame(ro,rd,cam,TORCHP(i),TS,TC,t);
#ifdef EMBER
 c+=sparks(uv,EMBER);
#endif
 outc=vec4(finish(c*EXPO,uv),1);}
