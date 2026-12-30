// A zone seen from above. F: land, distance outside the land, water, how empty the place is.
uniform sampler2D F;
float map(vec3 p){return 1.;}
float gn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
#define GR(o) dot((h22(i+o)-.5)*2.9,f-o)
 return mix(mix(GR(vec2(0,0)),GR(vec2(1,0)),u.x),mix(GR(vec2(0,1)),GR(vec2(1,1)),u.x),u.y);}
float rg(vec2 p){float a=.55,s=0.,w=1.;for(int i=0;i<5;i++){float n=1.-abs(gn(p)*1.5);n*=n;s+=n*a*w;w=sat(n*1.4);p=mat2(.8,.6,-.6,.8)*p*2.07+7.3;a*=.5;}return sat(s);}
vec4 fld(vec2 u){vec2 a=u*vec2(1.5,1.);vec2 w=vec2(fbm3(vec3(a*7.,1.)),fbm3(vec3(a*7.,5.)))-.45,v=vec2(fbm3(vec3(a*26.,2.)),fbm3(vec3(a*26.,7.)))-.45;return texture(F,u+w*vec2(.030,.045)+v*vec2(.009,.0135));}
float height(vec2 u,out vec4 f){f=fld(u);vec2 a=u*vec2(1.5,1.);float land=smoothstep(.30,.62,f.x),wat=smoothstep(.42,.6,f.z);float r=rg(a*4.6+3.),r2=rg(a*11.+8.),r3=rg(a*31.+2.);
 float m=(1.-land)*smoothstep(.0,.30,f.y+.03);float h=m*(.12+1.15*pow(r,1.35)+.34*r2*(.3+r)+.10*r3)*MH;h+=land*(.03*fbm3(vec3(a*22.,4.))+HILLS*(smoothstep(.34,.9,f.w)*(.45*r2+.12*r3)+.05*r3));
 return mix(h,-.12*smoothstep(.45,1.,f.z),wat);}
vec3 trees(vec3 c,vec2 u,vec3 L,float dens){if(dens<=.01)return c;for(int k=0;k<2;k++){float N=k==0?96.:128.;vec2 g=u*vec2(1.5,1.)*N/1.5+float(k)*13.7,ig=floor(g);
 for(int pass=0;pass<2;pass++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 id=ig+vec2(x,y),r=h22(id+float(k)*31.);vec2 ce=id+.2+.6*r;vec2 cu=(ce-float(k)*13.7)/N*1.5/vec2(1.5,1.);vec4 f;float h=height(cu,f);float d=dens*smoothstep(.30,.56,fbm3(vec3(cu*vec2(1.5,1.)*8.,9.)))*smoothstep(.40,.66,f.x+.25*h)*(1.-smoothstep(.25,.4,f.z))*smoothstep(.05,.22,f.w)*(1.-smoothstep(.30,.6,h));
  if(r.y*.999>d)continue;float rr=(.34+.26*r.x);vec2 q=g-ce;if(pass==0){float s=length((q-vec2(.22,.26))*vec2(1.,1.1))/rr;c*=1.-.45*smoothstep(1.,.5,s);}else{
#ifdef CONE
   float ang=atan(q.y,q.x);float s=length(q)/(rr*(1.+.16*sin(ang*7.+r.x*6.)));if(s<1.){vec3 n=normalize(vec3(q/rr*1.2,.55));float l=max(dot(n,L),0.);c=mix(T1*.45,T1*1.45,l)*(.85+.3*r.x)*(1.-.25*fract(s*3.));}
#else
   float s=(length(q)+.09*n3(vec3(q*9.+id,1.)))/rr;if(s<1.){vec3 n=normalize(vec3(q/rr,sqrt(max(1.-s*s,.05))));float l=max(dot(n,L),0.);c=mix(T1*.42,T1*1.5,l)*(.8+.4*n3(vec3(g*5.,2.)));}
#endif
  }}}return c;}
void main(){vec2 px=gl_FragCoord.xy+O;vec2 u=vec2(px.x/R.x,1.-px.y/R.y),a=u*vec2(1.5,1.);vec4 f,ff;float h=height(u,f);float e=.0011;float hx=height(u+vec2(e/1.5,0),ff),hy=height(u+vec2(0,e),ff);vec3 n=normalize(vec3(-(hx-h)/e*.052,-(hy-h)/e*.052,1.));vec3 L=normalize(vec3(-.62,-.60,.62));
 float dif=max(dot(n,L),0.),sh=1.;for(int i=1;i<16;i++){float t=float(i)*.0042;float hh=height(u+L.xy*vec2(1./1.5,1.)*t,ff);sh=min(sh,1.-smoothstep(0.,.10,hh-h-t*1.9));}
 float land=smoothstep(.30,.62,f.x),nz=fbm(vec3(a*9.,1.)),g=fbm(vec3(a*60.,4.)),slope=1.-n.z;
 vec3 c=mix(G1,G2,smoothstep(.3,.72,nz));c=mix(c,G3,smoothstep(.45,.95,f.w)*.55+.25*smoothstep(.62,.8,fbm3(vec3(a*20.,12.))));c*=.78+.44*g;
 vec3 rock=mix(R1,R2,smoothstep(.25,.75,fbm(vec3(a*30.,7.))))*(.75+.5*g);float rk=max((1.-land)*smoothstep(.05,.35,h),smoothstep(.16,.42,slope));c=mix(c,rock,rk);
#ifdef CAPS
 c=mix(c,vec3(.80,.86,.93),smoothstep(CAPS,CAPS+.16,h+.10*(g-.5))*smoothstep(.75,.35,slope));
#endif
#ifdef LAVA
 {float cr=1.-abs(2.*fbm(vec3(a*11.,21.))-1.);float k=smoothstep(.975,.998,cr)*smoothstep(.42,.6,fbm3(vec3(a*5.,2.)))*land*(1.-rk);c=mix(c,LAVA,k);}
#endif
 c*=.40+.95*dif*mix(.45,1.,sh);
 c=trees(c,u,L,TD);
 float wat=smoothstep(.47,.53,f.z+.02*(g-.5));if(wat>0.){float dp=smoothstep(.5,.95,f.z);vec3 w=mix(W2,W1,dp);float wv=fbm3(vec3(a*vec2(38.,70.)+3.*fbm3(vec3(a*9.,3.)),2.));w*=.86+.30*wv;w+=.10*smoothstep(.62,.8,wv);float foam=smoothstep(.62,.50,f.z)*(.55+.5*n3(vec3(a*90.,1.)));w=mix(w,W2*1.5+.12,foam*.65);c=mix(c,w*mix(.8,1.,sh),wat);}
 c*=mix(1.,.72,smoothstep(.20,.0,abs(f.z-.42))*land*(1.-wat));
 // burnt paper edge
 vec2 b=min(u,1.-u)*vec2(1.5,1.);float ed=min(b.x,b.y)+.030*(fbm(vec3(a*13.,30.))-.5);vec3 pap=vec3(.62,.47,.28)*(.7+.5*fbm(vec3(a*40.,9.)));c=mix(pap*.55,c,smoothstep(.010,.040,ed));c=mix(vec3(.05,.028,.015),c,smoothstep(.0,.012,ed));
 float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90);c=pow(sat(c*EXPO),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.30);outc=vec4(c+(h21(px)-.5)*.018,1);}
