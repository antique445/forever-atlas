// A square that repeats without a seam.
float map(vec3 p){return 1.;}
float pn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define HH(a) h21(mod(i+a,per)+per*3.1)
 return mix(mix(HH(vec2(0)),HH(vec2(1,0)),f.x),mix(HH(vec2(0,1)),HH(vec2(1,1)),f.x),f.y);}
float pf(vec2 u,float per){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*pn(u*per,per);per*=2.;a*=.52;}return s;}
float hgt(vec2 u){float h=pf(u,4.);float r=1.-abs(2.*pf(u+.37,3.)-1.);
#ifdef STONE
 return h*.9+.5*pow(r,9.)-.10*smoothstep(.93,1.,1.-abs(2.*pf(u+.11,2.)-1.))+.12*pn(u*128.,128.);
#else
 return h*.5+.22*pn(u*vec2(96.,24.)*1.,96.)+.1*pn(u*160.,160.);
#endif
}
void main(){vec2 u=(gl_FragCoord.xy+O)/R;float e=1./512.;float h=hgt(u);vec2 g=vec2(hgt(u+vec2(e,0))-h,hgt(u+vec2(0,e))-h)/e;vec3 n=normalize(vec3(-g*.035,1.));float d=dot(n,normalize(vec3(-.5,.7,.75)));
#ifdef STONE
 vec3 c=mix(vec3(.36,.35,.35),vec3(.60,.58,.56),h)*(.35+.95*d);
#else
 vec3 c=mix(vec3(.86,.75,.55),vec3(.96,.89,.73),smoothstep(.2,.75,h*1.5))*(.87+.17*d);
#endif
 outc=vec4(c,1);}
