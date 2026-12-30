#version 300 es
precision highp float;
uniform vec2 R, O; out vec4 outc;
#define rot(a) mat2(cos(a),-sin(a),sin(a),cos(a))
#define sat(x) clamp(x,0.,1.)
float M; // material of the last map() call
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n3(p);p=p*2.03+17.1;a*=.5;}return s;}
float ridge(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*(1.-abs(2.*n3(p)-1.));p=p*2.1+11.3;a*=.5;}return s;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float box2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*sat(dot(q,e)/dot(e,e)))-r;}
float prof2(vec2 q,vec2 s){q.x=abs(q.x);return q.y<s.y?max(q.x-s.x,-q.y-2.):length(vec2(q.x+s.x*.7,q.y-s.y))-s.x*1.7;}
float cone(vec3 p,float r,float h){vec2 q=vec2(length(p.xz),p.y),n=normalize(vec2(h,r));return max(dot(q-vec2(0,h),n),-q.y);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
void U(inout float d,float e,float m){if(e<d){d=e;M=m;}}
// height of a wall of chunky blocks: x along, y up
float bricks(vec2 u,vec2 s,out float id){float r=floor(u.y/s.y);u.x+=mod(r,2.)*s.x*.5+h11(r)*s.x*.3;vec2 c=floor(u/s),f=(fract(u/s)-.5)*s;id=h21(c+7.3);vec2 e=s*.5-abs(f)-.012-.02*id;float d=min(e.x,e.y);return smoothstep(0.,.075,d)*(.55+.45*id);}
float map(vec3 p);
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float shadow(vec3 p,vec3 l,float D,float k){float r=1.,t=.06;for(int i=0;i<44;i++){float h=map(p+l*t);r=min(r,k*h/t);t+=clamp(h,.03,.6);if(r<.005||t>D)break;}r=sat(r);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<6;i++){float d=.11*float(i)*float(i)*.55;s+=(d-map(p+n*d))*w;w*=.62;}return sat(1.-1.1*s);}
// light scattered in the air on the way, exact for one lamp
float glow(vec3 ro,vec3 rd,vec3 l,float t){vec3 q=l-ro;float b=dot(q,rd),h=sqrt(max(dot(q,q)-b*b,.012));return (atan((t-b)/h)+atan(b/h))/h;}
vec3 aces(vec3 x){return sat((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14));}
mat3 look(vec3 a,vec3 b,float r){vec3 f=normalize(b-a),s=normalize(cross(vec3(sin(r),cos(r),0),f)),u=cross(f,s);return mat3(s,u,f);}
// a flame standing at l, seen from ro
vec3 flame(vec3 ro,vec3 rd,mat3 cam,vec3 l,float s,vec3 col,float t){vec3 q=l-ro;float z=dot(q,cam[2]);if(z<.1)return vec3(0);float tt=z/dot(rd,cam[2]);if(tt>t+.35)return vec3(0);vec2 u=vec2(dot(rd*tt-q,cam[0]),dot(rd*tt-q,cam[1]))/s;float k=h21(l.xz);u.x+=(n3(vec3(u.x*2.,u.y*2.4-k*9.,k*30.))-.5)*.55*sat(u.y+.2);float w=.34*(1.-smoothstep(-.1,1.25,u.y))*smoothstep(-.42,.02,u.y);float f=smoothstep(w,w*.15,abs(u.x))*step(.001,w);return f*(col*3.+vec3(1,.75,.35)*2.6*smoothstep(.75,.0,length(u*vec2(2.6,1.1)-vec2(0,.12))));}
vec3 sparks(vec2 uv,vec3 c){vec3 s=vec3(0);for(int i=0;i<3;i++){float k=6.+float(i)*5.;vec2 g=uv*k+float(i)*3.7,c0=floor(g);vec2 r=h22(c0+3.1);float d=length((fract(g)-.15-.7*r)*vec2(1.,.75));s+=c*smoothstep(.022+.02*r.x,.0,d)*step(.8,r.y)*(1.2-.3*float(i));}return s;}
vec3 finish(vec3 c,vec2 uv){c*=1.-.34*dot(uv*vec2(.62,.95),uv*vec2(.62,.95));c=aces(c);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.35);return c+(h21(gl_FragCoord.xy+O)-.5)*.022;}
