// The open world: ground, sky and one big thing standing on it.
float ter(vec2 x){float r=smoothstep(PATHW,PATHW+5.,abs(x.x-PATHX*sin(x.y*.11)));float h=HILL*(fbm3(vec3(x*.075,3.))-.32)*3.*r+.35*r*fbm3(vec3(x*.5,1.))+.07*fbm3(vec3(x*2.5,1.));
#ifdef ISLE
 h+=2.6*smoothstep(12.,5.,length(x-vec2(0,ZC+5.)))-2.2+.5*fbm3(vec3(x*.4,7.));
#endif
#ifdef RISE
 h+=RISE*smoothstep(6.,ZC-3.,x.y);
#endif
 return h;}
float win(vec2 u,vec2 c,vec2 s){vec2 i=floor(u/c);vec2 f=(fract(u/c)-.5)*c;float b=max(prof2(f,s),0.);return h21(i+3.)<WINP?prof2(f,s):9.;}
float tower(vec3 p,float r,float h,float rh,float sq){
 float R1=r+.3*exp(-max(p.y,0.)*.7);float l=sq>.5?max(abs(p.x),abs(p.z)):length(p.xz);if(l>r+3.5||p.y>h+rh+4.)return max(l-r-1.,p.y-h-rh-1.);
 float d=max(l-R1,p.y-h);float u=sq>.5?(abs(p.x)>abs(p.z)?p.z:p.x):atan(p.x,p.z)*r;float id,mm=1.;
 if(d<.4)d-=.055*bricks(vec2(u,p.y),vec2(.9,.45),id)+.03*fbm3(p*4.);
 vec2 wc=vec2(sq>.5?r*1.02:r*1.05,2.3);float w=win(vec2(u+wc.x*.5,p.y-.6),wc,vec2(.15,.34));if(p.y>1.7&&p.y<h-.6){float e=max(w,abs(l-r)-.22);if(e<.02){d=max(d,-e);}if(w<0.&&l<r-.06&&l>r-.5){d=max(-1.,-(l-(r-.2)));d=max(l-(r-.13),-1.);mm=12.;}}
 float ring=max(l-r-.26,abs(p.y-h)-.2)-.04;if(ring<d){d=ring;mm=1.5;}
 if(rh<.01){float cr=max(max(l-r-.26,-(l-r+.12)),abs(p.y-h-.42)-.42);float g=mod(u,.95)-.475;cr=max(cr,-max(.24-abs(g),h+.35-p.y));if(cr<d){d=cr;mm=1.5;}}
 else{vec3 q=p-vec3(0,h+.15,0);if(sq>.5){float k=dot(normalize(vec2(rh,r+.5)),vec2(l,q.y-rh));k=max(k,-q.y);k-=.05*abs(sin(q.y*8.));if(k<d){d=k;mm=11.;}}else{float k=cone(q,r+.5,rh)-.05*abs(sin(q.y*8.));if(k<d){d=k;mm=11.;}}float s=cyl(p-vec3(0,h+rh+.3,0),.035,.5);if(s<d){d=s;mm=5.;}}
 M=mm;return d;}
void T(inout float d,vec3 p,float r,float h,float rh,float sq){float k=M;float e=tower(p,r,h,rh,sq);if(e<d)d=e;else M=k;}
float wallseg(vec3 p,vec3 b){float id;float d=box(p-vec3(0,b.y,0),b);if(d<.4){d-=.055*bricks(vec2(p.x,p.y),vec2(1.1,.5),id)+.03*fbm3(p*4.);}float c=box(p-vec3(0,2.*b.y+.3,-b.z+.12),vec3(b.x,.42,.14));c=max(c,-max(.24-abs(mod(p.x,.95)-.475),2.*b.y+.18-p.y));return min(d,c);}
float pine(vec3 p,float h){float y=p.y/h,an=atan(p.x,p.z);float sh=p.y*1.25+.16*sin(an*3.+h*7.)+.07*sin(an*8.+floor(p.y));float k=fract(sh);float r=(1.-y)*h*.25*(.42+.58*(1.-k))*(1.+.1*sin(an*11.+floor(sh)*2.));float d=(length(p.xz)-r)*.5-.09*fbm3(p*3.5)-.055*n3(p*vec3(11.,5.,11.));d=max(d,-p.y+.5);d=max(d,p.y-h);return min(d,length(p.xz)-.13+max(0.,p.y-1.)*.5);}
float leafy(vec3 p,float h,float r,out float leaf){float t=length(p.xz-.18*vec2(sin(p.y*.9),cos(p.y*.7)))-.12*h*.32-.35*exp(-p.y*1.6);t=max(t-.08*fbm3(p*vec3(5.,1.,5.)),p.y-h);vec3 q=p-vec3(0,h,0);float e=min(length(q)-r,min(length(q-vec3(r*.8,-r*.25,.2))-r*.72,length(q-vec3(-r*.75,-r*.1,-.3))-r*.78));e=(e-1.*(fbm3(p*1.3)-.4)-.42*(n3(p*4.5)-.5))*.55;leaf=e;return t;}
float dead(vec3 p,float h){float d=length(p.xz-.2*vec2(sin(p.y*1.1),cos(p.y)))-.2*(1.2-p.y/h)-.2*exp(-p.y*2.5);d=max(d,p.y-h);vec3 q=p;for(int i=0;i<4;i++){float y=h*(.42+.15*float(i));vec3 k=q-vec3(0,y,0);k.xz*=rot(float(i)*2.1);d=min(d,cap(k,vec3(0),vec3(h*.3,h*.2,0),.06));d=min(d,cap(k,vec3(h*.17,h*.11,0),vec3(h*.2,h*.34,h*.1),.035));}return d*.8;}
float map(vec3 p){
 float d=p.y-ter(p.xz);M=3.;if(d<.3)d-=.03*fbm3(p*6.)+GRASS*n3(p*vec3(26.,3.,26.))*smoothstep(PATHW-.6,PATHW+.8,abs(p.x-PATHX*sin(p.z*.11)));d*=.8;
 vec3 c=p-vec3(0,BASE,ZC);
#if THING==1
 {float bb=box(c-vec3(0,6,5),vec3(13,13,9));if(bb>2.)U(d,bb,1.);else{
  float hole=prof2(c.xy,vec2(1.25,2.6));
  float w=wallseg(c-vec3(0,0,0),vec3(CW,2.6,.7));U(d,w,1.);
  float g=wallseg(c-vec3(0,0,-.4),vec3(2.5,3.4,1.1));U(d,g,1.);
  {float e=max(-hole,-10.);float cut=max(hole,abs(c.z+.4)-1.6);if(cut<0.||d<.2){float k=M;d=max(d,-cut);M=k;}}
  U(d,max(abs(hole-.14)-.17,abs(c.z+1.5)-.22)-.04*fbm3(p*4.),1.5);
  U(d,max(hole,abs(c.z-.6)-.05),7.);
  {float e2=max(min(length(vec2(mod(c.x,.42)-.21,c.z+.7))-.05,length(vec2(mod(c.y,.8)-.4,c.z+.7))-.045),hole);e2=max(e2,1.5-c.y);U(d,e2,5.);}
  T(d,c-vec3(-3.1,0,-.5),1.1,TH,RH,SQ);T(d,c-vec3(3.1,0,-.5),1.1,TH,RH,SQ);
  T(d,c-vec3(-CW,0,0),1.35,TH*.8,RH*1.1,SQ);T(d,c-vec3(CW,0,0),1.35,TH*.86,RH*1.1,SQ);
  T(d,c-vec3(-1.8,0,7),2.2,TH*1.45,RH*1.5,SQ);T(d,c-vec3(3.6,0,9),1.5,TH*1.95,RH*1.6,SQ);T(d,c-vec3(-6.,0,9.5),1.3,TH*1.5,RH*1.5,SQ);
 }}
#elif THING==2
 {float bb=box(c-vec3(0,5,7),vec3(11,10,11));if(bb>2.)U(d,bb,1.);else{vec3 q=c-vec3(0,0,8);float st=1.35,k=clamp(floor(q.y/st),0.,6.);float s=9.2-k*1.15;float e=box(q-vec3(0,(k+.5)*st,0),vec3(s,st*.5,s));float s2=9.2-min(k+1.,7.)*1.15;e=min(e,max(box(q-vec3(0,(k+1.5)*st,0),vec3(s2,st*.5,s2)),q.y-7.*st));
  if(e<.4){float id;e-=.07*bricks(vec2(abs(q.x)>abs(q.z)?q.z:q.x,q.y),vec2(1.3,.675),id)+.05*fbm3(p*3.);}U(d,e*.8,1.);
  float rz=-9.4+ q.y*(1.15/st);vec3 sp=vec3(q.x,q.y,q.z-rz);float stp=.225;float yy=(floor(q.y/stp)+1.)*stp;float ramp=max(max(abs(q.x)-1.5,-(q.z-(-10.1+yy*(1.15/st)))),q.y-7.*st);ramp=max(ramp,q.z-2.);U(d,ramp*.75,1.5);U(d,max(max(abs(abs(q.x)-1.75)-.27,-(q.z+10.3-q.y*(1.15/st))),max(q.y-7.*st-.1,q.z-2.))*.75,1.5);
  vec3 t=q-vec3(0,7.*st,0);float te=box(t-vec3(0,1.1,0),vec3(1.7,1.1,1.5));te=max(te,-max(prof2(t.xy,vec2(.62,1.)),t.z));te=min(te,box(t-vec3(0,2.4,0),vec3(2.1,.2,1.9)));te=min(te,box(t-vec3(0,2.8,0),vec3(1.5,.25,1.3)));U(d,te-.05*fbm3(p*3.),1.5);U(d,max(prof2(t.xy,vec2(.62,1.)),abs(t.z)-.1),7.);}}
#elif THING==3
 {float y=c.y;float a=atan(c.z,c.x)+y*.09;float l=length(c.xz-.5*vec2(sin(y*.25),cos(y*.2)));float r=1.7+4.2*exp(-max(y,0.)*.42)+.55*sin(a*5.)*exp(-y*.12)+.35*sin(a*9.+2.)+1.5*smoothstep(9.,15.,y);float e=(l-r-.5*ridge(vec3(a*3.,y*.25,1.))-.2*fbm3(p*vec3(2.,.6,2.)))*.55;U(d,max(e,y-15.),4.);
  vec3 q=c-vec3(0,17,0);float k=min(length(q*vec3(.72,1.15,.72))-6.,min(length((q-vec3(8,-1.6,1))*vec3(.85,1.2,.85))-4.,length((q-vec3(-8.5,-1.,0))*vec3(.85,1.2,.85))-4.4));k=(k-2.6*(fbm3(p*.45)-.4)-1.1*(n3(p*1.4)-.5)-.35*(n3(p*4.)-.5))*.5;U(d,k,9.);}
#elif THING==4
 {float bb=box(c-vec3(0,9,6),vec3(15,16,11));if(bb>2.)U(d,bb,1.);else{T(d,c-vec3(0,0,7),1.7,13.,5.5,0.);T(d,c-vec3(-4.4,0,5),1.15,8.5,4.,0.);T(d,c-vec3(4.7,0,5.5),1.25,9.8,4.2,0.);T(d,c-vec3(-8.6,0,8),1.05,7.,3.4,0.);T(d,c-vec3(9.2,0,9),1.2,11.,4.6,0.);T(d,c-vec3(-2.3,0,1.6),.8,4.6,2.6,0.);T(d,c-vec3(2.5,0,1.9),.8,5.2,2.7,0.);
  vec3 b=c-vec3(0,0,1.4);float hole=prof2(b.xy,vec2(1.,1.9));float e=max(wallseg(b,vec3(2.3,1.6,.5)),-max(hole,abs(b.z)-1.2));U(d,e,1.);U(d,max(hole,abs(b.z-.1)-.06),7.);
  for(int i=0;i<5;i++){float f=float(i);vec3 k=c-vec3(-9.+4.4*f,7.+2.6*sin(f*2.4),-1.+2.*cos(f*3.));k.xz*=rot(f);float o=(abs(k.x)*1.7+abs(k.y)*.6+abs(k.z)*1.7-.75)*.5;U(d,o,14.);}}}
#elif THING==5
 {float zz=mod(p.z+2.,4.4)-2.2,zi=floor((p.z+2.)/4.4);for(int s=0;s<2;s++){float sg=s==0?-1.:1.;float br=h11(zi*2.3+float(s)*5.1);float h=mix(5.4,1.4+2.6*br,step(.62,br));vec3 b=vec3(p.x-sg*COLX,p.y-ter(vec2(sg*COLX,zi*4.4)),zz);float a=atan(b.x,b.z);float e=length(b.xz)-.42-.03*abs(sin(a*6.));e=max(e,b.y-h-.3*n3(p*3.));e=min(e,cyl(b-vec3(0,.2,0),.7,.22)-.05);if(br<.62)e=min(e,box(b-vec3(0,5.4,0),vec3(.62,.2,.62))-.05);U(d,e-.05*fbm3(p*4.),1.5);
   if(br<.5){float ar=length(vec2(p.z-(zi*4.4-2.)-2.2+0.,0.));}}
  float zf=mod(p.z,4.4)-2.2;vec2 q=vec2(p.x,p.y-ter(vec2(0,p.z))-5.55);float ai=floor(p.z/4.4+.5);if(h11(ai*3.7)>.35){float ar=abs(length(vec2(q.x,max(q.y,0.)*1.05))-COLX)-.28;ar=max(max(ar,-q.y),abs(mod(p.z+2.,4.4)-2.2)-.34);U(d,ar*.8-.05*fbm3(p*3.),1.5);}
  vec3 g=c;float hole=prof2(g.xy,vec2(1.5,2.8));U(d,max(max(abs(hole-.3)-.38,abs(g.z)-.5),-g.y)-.06*fbm3(p*3.),1.5);U(d,max(hole,abs(g.z)-.06),7.);}
#elif THING==6
 {vec3 q=c;float e=box(q-vec3(0,2,3),vec3(2.4,2,4));float rf=max(dot(vec2(abs(q.x),q.y-7.2),normalize(vec2(1.25,1.))),max(3.9-q.y,abs(q.z-3.)-4.3));float hole=prof2(q.xy,vec2(.8,1.5));float id;if(e<.4)e-=.05*bricks(vec2(q.x+q.z,q.y),vec2(.9,.45),id);e=max(e,-max(hole,q.z+.5));U(d,e,1.);U(d,rf-.05*abs(sin(q.y*8.)),11.);U(d,max(hole,abs(q.z+.7)-.05),7.);float ro=length(q.xy-vec2(0,4.6))-.55;U(d,max(ro,abs(q.z+1.02)-.08),12.);T(d,q-vec3(0,0,1.2),1.05,8.2,3.8,1.);}
#elif THING==7
 {vec3 q=c;q.xz*=rot(.5);float e=max(dot(vec2(abs(q.x),q.y-2.7),normalize(vec2(1.9,1.))),abs(q.z)-1.9);float in2=max(dot(vec2(abs(q.x),q.y-2.55),normalize(vec2(1.9,1.))),-(q.z+1.8));e=max(e,-max(in2,q.z-1.6));e=max(e,-max(max(abs(q.x)-.55*(1.-q.y/2.4),-q.z),q.y-2.2)*1.);U(d,e*.8-.02*n3(p*9.),8.);U(d,cap(q,vec3(0,2.6,-2.05),vec3(0,2.6,2.05),.07),4.);
  vec3 f=p-vec3(FX,ter(vec2(FX,FZ)),FZ);for(int i=0;i<5;i++){vec3 k=f;k.xz*=rot(float(i)*1.256);U(d,cap(k,vec3(.62,.06,0),vec3(.05,.42,0),.085)-.02*n3(p*9.),4.);}{float a=atan(f.x,f.z),r=length(f.xz);float s=.85;vec2 u=vec2((mod(a+.35,.7)-.35)*s,r-s);U(d,length(vec3(u,f.y-.07))-.19-.05*n3(p*5.),2.);}
  U(d,cap(f,vec3(-2.1,.25,1.3),vec3(-.9,.25,2.1),.27)-.03*n3(p*7.),4.);U(d,cap(f,vec3(1.,.25,2.1),vec3(2.2,.25,1.2),.25)-.03*n3(p*7.),4.);}
#elif THING==8
 {for(int i=0;i<7;i++){float f=float(i),s=mod(f,2.)<.5?-1.:1.;vec3 b=p-vec3(s*(3.4+.55*f),0,4.+f*2.6);b.y-=ter(vec2(s*(3.4+.55*f),4.+f*2.6));U(d,cyl(b-vec3(0,2.6,0),.065,2.7),4.);U(d,length(b-vec3(0,5.45,0))-.14,5.);float w=.06*sin(b.y*3.+f)+.16*sin(b.x*2.6+f)*sat(abs(b.x));float e=box(b-vec3(-s*.62,3.9,w),vec3(.56,1.25,.02));e=max(e,-(b.y-2.95-abs(b.x+s*.62)*.8));U(d,e*.7,s<0.?8.:8.2);}
  T(d,c-vec3(-9.,0,2),1.5,6.5,2.6,0.);T(d,c-vec3(9.,0,2),1.6,6.,0.,1.);}
#endif
#ifdef PINES
 {vec2 s=p.xz/3.1,ci=floor(s),r=h22(ci+PSEED);vec2 cc=(ci+.5+(r-.5)*.4)*3.1;if(r.x<PINES&&(cc.y>4.5||abs(cc.x)>5.5)&&abs(cc.x-PATHX*sin(cc.y*.11))>PATHW+1.4&&(abs(cc.x)>CLEAR||cc.y<ZC-6.)){vec3 b=p-vec3(cc.x,ter(cc),cc.y);
#if TREE==1
  U(d,pine(b,4.2+3.4*r.y),9.);
#elif TREE==2
  float lf;float t=leafy(b,2.6+2.*r.y,1.25,lf);U(d,t,4.);U(d,lf,9.);
#else
  U(d,dead(b,3.2+2.*r.y),4.);
#endif
 }else U(d,max(.5,.7*(1.55-max(abs(fract(s.x)-.5),abs(fract(s.y)-.5))*3.1)+.3),9.);}
#endif
#ifdef GRAVES
 {vec2 s=p.xz/1.7,ci=floor(s),r=h22(ci+1.);vec2 cc=(ci+.5+(r-.5)*.3)*1.7;if(r.x<GRAVES&&abs(cc.x)>1.3&&cc.y<ZC-1.){vec3 b=p-vec3(cc.x,ter(cc),cc.y);b.xy*=rot((r.y-.5)*.4);b.zy*=rot((r.x-.2)*.3);float h=.55+.35*r.y;float e=r.y>.72?min(box(b-vec3(0,.7,0),vec3(.09,.7,.08)),box(b-vec3(0,.95,0),vec3(.33,.09,.08))):max(prof2(b.xy,vec2(.3,h)),abs(b.z)-.09);U(d,e*.8-.03*fbm3(p*6.),1.5);}}
#endif
#ifdef SPIKES
 {float sx=sign(p.x);vec3 b=vec3(abs(p.x)-CW*.78,p.y,mod(p.z,1.3)-.65);b.xy*=rot(-.35);if(p.z<ZC-1.5&&p.z>ZC-9.)U(d,cone(b,.17,2.7),4.);}
#endif
#ifdef RUB
 {vec2 s=p.xz/1.9,r=h22(floor(s)+1.);if(r.x<RUB){vec2 cc=(floor(s)+.5)*1.9;if(abs(cc.x)>1.4){vec3 b=vec3((fract(s)-.5-(r-.5)*.4)*1.9,p.y-ter(cc)-.05).xzy;U(d,(length(b*vec3(1,1.35,.8+r.x))+.12-.34*r.y-.75*ridge(p*.9+r.x*9.))*.55,2.);}}}
#endif
 return d*.85;}
vec3 sky(vec3 rd){float y=max(rd.y,0.);vec3 c=mix(SKY0,SKY1,pow(y,.55));vec3 l=normalize(SUND);float s=max(dot(rd,l),0.);c+=SUNC*(.35*pow(s,8.)+.5*pow(s,90.));
 if(DISC>0.){float a=acos(min(s,1.));float k=smoothstep(DISC,DISC*.93,a);vec3 mc=DISCC*(1.-.35*smoothstep(.45,.62,fbm(rd*9.)));c=mix(c,mc,k);}
 if(STARS>0.){vec2 g=vec2(atan(rd.x,rd.z),rd.y)*60.;vec2 i=floor(g);vec2 r=h22(i);c+=STARS*smoothstep(.11,.0,length(fract(g)-.2-.6*r))*step(.8,r.x)*y*2.;}
 vec2 q=rd.xz/(rd.y+.16);float f=fbm(vec3(q*.9,CLD))+.35*fbm3(vec3(q*3.,2.))-.17;float k=smoothstep(CLOUD,CLOUD+.32,f)*smoothstep(.0,.16,rd.y);c=mix(c,CLDC*(.45+.9*smoothstep(CLOUD+.45,CLOUD,f))+SUNC*.3*pow(s,5.),k*.88);return c;}
vec3 emit(vec3 p,float m){if(m==7.){vec3 c=p-vec3(0,BASE,ZC);return GLOW*(2.+1.2*fbm3(c*2.))*(.8+.3*smoothstep(3.,0.,c.y));}if(m==12.)return WINC*2.2;return CRYC;}
vec3 albedo(vec3 p,vec3 n,float m){float f=fbm(p*.9),g=fbm(p*6.);vec3 c=mix(CA,CB,f*1.4-.2)*(.72+.5*g);
 if(m==3.){float pt=smoothstep(PATHW+.4,PATHW-.7,abs(p.x-PATHX*sin(p.z*.11))+1.2*(f-.5));c=mix(mix(GA,GB,f*1.6-.3)*(.6+.8*g),PC*(.6+.7*g),pt);c=mix(c,CA*(.6+.7*g),smoothstep(.8,.55,n.y));}
 if(m==4.){float w=n3(vec3(p.x*9.,p.y*1.4,p.z*9.));c=mix(BARK*.35,BARK,w*.8+.25*g);}
 if(m==5.)c=vec3(.16,.14,.12);if(m==8.)c=CLOTH*(.6+.7*g);if(m>8.1&&m<8.3)c=CLOTH2*(.6+.7*g);if(m==9.)c=mix(LEAF*.4,LEAF*1.25,g*.7+f*.5);if(m==11.)c=ROOF*(.55+.8*g);if(m==14.)c=CRYC*.4;
#ifdef SNOW
 if(m!=4.&&m!=8.)c=mix(c,vec3(.78,.86,.95),smoothstep(.45,.75,n.y+.3*(g-.5)));
#endif
#ifdef MOSS
 if(m<2.6)c=mix(c,MOSS*(.5+g),sat(n.y*1.2+f*1.5-1.05));
#endif
 return c;}
