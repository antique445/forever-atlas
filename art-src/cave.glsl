// A winding cave that ends in light.
vec2 path(float z){return vec2(sin(z*.17)*BEND,0.);}
float map(vec3 p){
 float d=1e9;M=2.;vec2 c=path(p.z);vec3 q=vec3(p.xy-c,p.z);float end=smoothstep(ZE-9.,ZE-1.,p.z);
 float rad=mix(RAD+.7*sin(p.z*.42+1.),2.1,end);float a=length(q.xy*vec2(.8,1.)-vec2(0,.5));
 float w=rad-a-1.25*ridge(p*.26)*(1.-.5*end)-.55*fbm3(p*.95)-.12*fbm3(p*4.)+1.2;
 float fl=p.y+FY-.55*fbm3(vec3(p.xz*.5,2.))-.13*fbm3(p*3.)-.035*q.x*q.x;
 d=smin(w,fl,.9);
#ifdef STAL
 {vec2 s=p.xz/1.5,ci=floor(s),r=h22(ci+2.);vec2 u=(fract(s)-.5-(r-.5)*.4)*1.5;float top=rad*.98+.4,len=(1.+3.2*r.x)*step(r.y,STAL);vec3 k=vec3(u.x,top-p.y,u.y);float e=length(k.xz)-.34*sat(1.-k.y/max(len,.01))-.05*fbm3(p*5.);if(len>0.&&abs(q.x)<rad*1.1)d=smin(d,max(e*.7,k.y-len),.35);
  float hs=(.5+1.7*r.y)*step(r.x,STAL*.8)*smoothstep(1.1,2.2,abs(q.x));k=vec3(u.x,p.y+FY-.3,u.y);e=length(k.xz)-.36*sat(1.-k.y/max(hs,.01))-.05*fbm3(p*5.);if(hs>0.)d=smin(d,max(e*.7,k.y-hs),.3);}
#endif
#ifdef ROOTS
 for(int i=0;i<ROOTS;i++){float f=float(i),s=mod(f,2.)<.5?-1.:1.;float th=f*1.3+sin(p.z*.23+f*2.)*.9;vec2 o=vec2(s*(rad-.7)*1.12*cos(th*.5),.6+(rad-.55)*sin(th*.6)*.95);float r=.2+.13*sin(f*3.)+.05*sin(p.z*1.7+f);float e=(length(q.xy-o)-r-.06*fbm3(p*vec3(6.,6.,1.5)))*.55;U(d,e,4.);}
#endif
#ifdef VINES
 {vec2 s=p.xz/1.15,ci=floor(s),r=h22(ci+5.);if(r.x<VINES){vec2 u=(fract(s)-.5-(r-.5)*.5)*1.15;u.x+=.12*sin(p.y*1.3+r.x*30.);float lo=rad*.9-1.2-3.4*r.y;float e=max(length(u)-.012-.035*abs(sin(p.y*9.+r.y*9.))*smoothstep(.35,.7,n3(p*5.)),lo-p.y);U(d,e*.7,9.5);}}
#endif
#ifdef CRYST
 {vec2 s=p.xz/2.1,ci=floor(s),r=h22(ci+9.);if(r.x<CRYST){vec3 k=vec3((fract(s)-.5-(r-.5)*.35)*2.1,p.y+FY-.2).xzy;for(int j=0;j<3;j++){vec3 b=k;float f=float(j);b.xy*=rot((f-1.)*.42+r.x-.2);b.zy*=rot((r.y-.5)*.9);float R1=.1+.1*r.y,h=(.9+1.1*r.y)*(1.-.28*abs(f-1.));vec2 hx=abs(b.xz);float hex6=max(hx.x*.866+hx.y*.5,hx.y);float e=max(hex6-R1*(1.-max(b.y-h*.72,0.)/(h*.28+.01)),b.y-h);U(d,max(e,-b.y-.4)*.8,14.);}}}
#endif
#ifdef SHROOM
 {vec2 s=p.xz/1.25,ci=floor(s),r=h22(ci+4.);if(r.x<SHROOM&&abs((ci.x+.5)*1.25-c.x)>1.5){vec3 k=vec3((fract(s)-.5-(r-.5)*.4)*1.25,p.y+FY-.25-.02*q.x*q.x).xzy;float h=.35+.75*r.y,R1=.16+.24*r.y;U(d,length(k.xz)-.05+max(0.,k.y-h)*2.,10.);vec3 g=k-vec3(0,h,0);float e=max(length(g*vec3(1,1.4,1))-R1,-g.y-.02);U(d,e*.7,14.);}}
#endif
#ifdef BONES
 {vec3 b=p-BONES;float zz=mod(b.z,.75)-.375;float k=smoothstep(4.2,.5,abs(b.z));if(abs(b.z)<4.2){float e=abs(length(vec2(b.x,b.y-.2))-(.7+1.3*k));e=length(vec2(e,zz))-.075;e=max(e,-b.y-.3);U(d,e*.8,10.);}U(d,length(vec2(b.x,b.y-1.-1.35*k))-.13+max(0.,abs(b.z)-4.5),10.);}
#endif
#ifdef RUB
 {vec2 s=p.xz/1.5,r=h22(floor(s)+1.);if(r.x<RUB){vec3 b=vec3((fract(s)-.5-(r-.5)*.4)*1.5,p.y+FY-.25).xzy;U(d,(length(b*vec3(1,1.3,1))-.12-.3*r.y-.18*fbm3(p*3.))*.7,2.);}}
#endif
#ifdef LAVAY
 U(d,p.y-LAVAY-.12*fbm3(vec3(p.xz*1.4,1.)),6.);
#endif
 U(d,ZE+1.5-p.z,7.);return d*.72;}
vec3 emit(vec3 p,float m){if(m==6.){float a=fbm(vec3(p.xz*.8+fbm3(vec3(p.xz*.7,3.))*1.4,.5)),c=smoothstep(.62,.36,a);return mix(vec3(.05,.012,.008),mix(LAVA,vec3(1.,.8,.35),smoothstep(.5,1.,c))*3.,smoothstep(.12,.75,c));}if(m==7.)return GLOW*2.4*(.75+.5*fbm3(p*.8));return CRYC;}
vec3 sky(vec3 rd){return GLOW*2.;}
vec3 albedo(vec3 p,vec3 n,float m){float f=fbm(p*1.4),g=fbm(p*6.);vec3 c=mix(CA,CB,f*1.5-.2)*(.7+.5*g);if(m==4.)c=mix(vec3(.07,.045,.03),vec3(.3,.19,.11),g);if(m==10.)c=vec3(.62,.55,.42)*(.6+.6*g);if(m==14.)c=CRYC*.4;if(m==9.5)c=vec3(.09,.2,.05);
#ifdef MOSS
 if(m<3.)c=mix(c,MOSS*(.5+g),sat(n.y*1.3+f*1.4-1.));
#endif
 return c;}
