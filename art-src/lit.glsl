// Light, water and air shared by the cave and the open world. LN lamps in LPOS and LCOL.
vec3 emit(vec3 p,float m);vec3 albedo(vec3 p,vec3 n,float m);vec3 sky(vec3 rd);
vec3 light(vec3 p,vec3 n,vec3 rd,float m,vec3 al){
 float A=ao(p,n);vec3 c=al*AMB*A*(.65+.35*n.y);float sp=m>13.5&&m<14.5?1.6:m>4.6&&m<5.5?1.1:SPEC;
 for(int i=0;i<LN;i++){vec3 l=LPOS[i]-p;float r=length(l);l/=r;if(r>16.)continue;float nl=max(dot(n,l),0.);float s=nl>0.?shadow(p+n*.03,l,r-.35,12.):0.;c+=(al*nl+sp*.25*pow(max(dot(reflect(rd,n),l),0.),26.))*LCOL[i]*LI/(1.+r*r*.16)*s;}
#ifdef SUN
 {vec3 l=normalize(SUN);float nl=max(dot(n,l),0.);float s=nl>0.?shadow(p+n*.04,l,40.,10.):0.;c+=(al*nl+sp*.2*pow(max(dot(reflect(rd,n),l),0.),20.))*SUNC*s;c+=al*SUNC*.06*A*max(0.,.5-.5*dot(n,l));}
#endif
#ifdef EXIT
 {vec3 l=EXIT-p;float r=length(l);l/=r;float nl=max(dot(n,l),0.);float s=nl>0.?shadow(p+n*.03,l,r-1.2,6.):0.;c+=(al*nl+sp*.5*pow(max(dot(reflect(rd,n),l),0.),14.))*GLOW*GI/(1.+r*r*.02)*s;}
#endif
 return c;}
float march(vec3 ro,vec3 rd,float mx,int n){float t=.05;for(int i=0;i<n;i++){float h=map(ro+rd*t);if(h<.0008*t||t>mx)break;t+=h*.9;}return t;}
vec3 surf(vec3 ro,vec3 rd,float t,float mx){if(t>mx)return sky(rd);vec3 p=ro+rd*t;map(p);float m=M;if(m==6.||m==7.||m==12.)return emit(p,m);
 vec3 n=nrm(p,.0012*t+.0015);if(m<2.6||m==3.){float e=.03;vec3 b=vec3(fbm(p*3.+vec3(e,0,0)),fbm(p*3.+vec3(0,e,0)),fbm(p*3.+vec3(0,0,e)))-fbm(p*3.);n=normalize(n-b/e*.08);}
 vec3 c=light(p,n,rd,m,albedo(p,n,m));if(m==14.)c+=emit(p,m)*(.35+.9*pow(1.-max(dot(n,-rd),0.),2.));return c;}
vec3 air(vec3 c,vec3 ro,vec3 rd,float t){float y=max(ro.y,0.);float fg=1.-exp(-t*FOG*(FALL>0.?exp(-max(ro.y+rd.y*min(t,30.)*.5,0.)*FALL):1.));vec3 fc=FOGC;
#ifdef SUN
 fc=mix(fc,SUNC*.35,pow(max(dot(rd,normalize(SUN)),0.),6.)*.6);
#endif
 c=mix(c,fc*(.75+.5*fbm3(rd*3.+ro)),fg);for(int i=0;i<LN;i++)c+=LCOL[i]*glow(ro,rd,LPOS[i],t)*AIR;return c;}
void main(){
 vec2 uv=(2.*(gl_FragCoord.xy+O)-R)/R.y;vec3 ro=CAMP;mat3 cam=look(ro,CAMT,ROLL);vec3 rd=normalize(cam*vec3(uv,FOV));
 float t=march(ro,rd,FAR,280);vec3 p=ro+rd*t;bool wat=false;float tw=1e9;vec3 c;
#ifdef POOL
 tw=(POOL-ro.y)/rd.y;if(tw>0.&&tw<t&&tw<FAR){wat=true;p=ro+rd*tw;float e=.02,k=WAVE;vec2 g=vec2(fbm3(vec3(p.xz*1.8+vec2(e,0),1.)),fbm3(vec3(p.xz*1.8+vec2(0,e),1.)))-fbm3(vec3(p.xz*1.8,1.));vec3 n=normalize(vec3(-g.x/e*k,1.,-g.y/e*k));vec3 r=reflect(rd,n);r.y=abs(r.y)+.01;r=normalize(r);float fr=.05+.95*pow(1.-max(dot(-rd,n),0.),4.);
  float s=march(p+vec3(0,.05,0),r,FAR,150);vec3 rc=air(surf(p+vec3(0,.05,0),r,s,FAR),p,r,min(s,FAR));float deep=sat((t-tw)*.5);c=mix(mix(surf(ro,rd,t,FAR),WC,.35+.65*deep),rc,sat(fr+.1));t=tw;}
#endif
 if(!wat)c=surf(ro,rd,t,FAR);
 if(t<FAR||FOGSKY>0.)c=air(c,ro,rd,min(t,t>FAR?FOGSKY:t));
#ifdef EXIT
 c+=GLOW*glow(ro,rd,EXIT+vec3(0,0,.8),min(t,length(EXIT-ro)+1.))*GAIR;
#endif
#ifdef RAYS
 {float s=0.;for(int i=0;i<34;i++){float tt=(float(i)+h21(gl_FragCoord.xy+O))/34.*min(t,22.);vec3 q=ro+rd*tt;q.xz-=q.y*vec2(.35,.1);s+=smoothstep(.52,.78,n3(vec3(q.xz*.7,4.)))*smoothstep(-1.,7.,q.y);}c+=RAYS*s/34.;}
#endif
#ifdef FIRE
 for(int i=0;i<LN;i++)c+=flame(ro,rd,cam,LPOS[i],FIRE,LCOL[i],t);
#endif
#ifdef EMBER
 c+=sparks(uv,EMBER);
#endif
 outc=vec4(finish(c*EXPO,uv),1);}
