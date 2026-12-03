'use strict';
/* QR Studio — фирменные QR-коды в интерфейсе Gradient Studio.
   Матрица: qrcode-generator (UTF-8). Проверка: jsQR. Градиентная заливка и фон: движок Фоннера (WebGL1). */
(() => {
const $=id=>document.getElementById(id);
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const EFFECTS=['Fabric','Wave','Blobs','Flux','Liquid','Satin','Eclipse','Rays','Mesh','Linear','Radial'];
const MODE_IDS=[0,1,2,3,4,5,6,7,10,11,12];
const BRAND=[{n:'Синий',c:'#091A68'},{n:'Оранжевый',c:'#F4560F'},{n:'Белый',c:'#FFFFFF'},{n:'Чёрный',c:'#000000'},{n:'Тёмно-синий',c:'#040723'},{n:'Светло-синий',c:'#152DA9'},{n:'Рыжий',c:'#FF7836'},{n:'Серый',c:'#3B3B3B'}];
const LOGO_D=["M285.24 173.19C273.69 168.882 263.731 162.725 255.363 154.729C246.984 146.732 240.455 137.29 235.765 126.37C231.064 115.46 228.719 103.28 228.719 89.8288C228.719 76.3777 231.126 64.0734 235.951 52.9055C240.765 41.7376 247.366 32.295 255.745 24.5467C264.123 16.8087 274.072 10.7857 285.622 6.46726C297.162 2.1592 309.663 0 323.114 0C336.565 0 349.438 2.1592 360.988 6.46726C372.528 10.7857 382.425 16.9327 390.679 24.9289C398.923 32.9252 405.391 42.3781 410.091 53.2878C414.782 64.1974 417.137 76.3777 417.137 89.8288C417.137 103.28 414.72 115.905 409.905 126.938C405.081 137.982 398.49 147.435 390.111 155.297C381.733 163.169 371.846 169.192 360.419 173.376C349.004 177.56 336.565 179.658 323.114 179.658C309.663 179.658 296.79 177.498 285.24 173.18V173.19ZM341.565 136.081C347.02 133.674 351.71 130.244 355.647 125.802C359.572 121.37 362.558 116.09 364.593 110.005C366.618 103.91 367.641 97.1949 367.641 89.8288C367.641 82.4628 366.628 76.1918 364.593 70.2308C362.558 64.2697 359.645 59.0009 355.832 54.4345C352.031 49.8682 347.392 46.3866 341.937 43.9691C336.472 41.562 330.201 40.3532 323.093 40.3532C315.985 40.3532 309.704 41.624 304.249 44.1551C298.795 46.6965 294.094 50.1884 290.168 54.6205C286.232 59.0628 283.257 64.3214 281.221 70.4167C279.186 76.5121 278.174 82.9793 278.174 89.8288C278.174 96.6783 279.186 103.146 281.221 109.241C283.246 115.336 286.17 120.657 289.972 125.223C293.784 129.789 298.474 133.343 304.053 135.885C309.632 138.426 315.975 139.697 323.083 139.697C330.191 139.697 336.09 138.499 341.545 136.081H341.565Z", "M842.614 90.9756C842.614 78.2477 840.661 66.3979 836.684 55.354C832.768 44.3204 827.117 34.6918 819.772 26.4269C812.426 18.2137 803.345 11.7465 792.529 7.01481C781.764 2.33483 769.532 0 755.822 0C743.156 0 731.131 2.11787 719.829 6.46726C708.568 10.765 698.733 16.85 690.354 24.743C681.976 32.5739 675.405 42.2025 670.56 53.4531C665.725 64.7656 663.328 77.3799 663.328 91.3578C663.328 104.52 665.663 116.535 670.343 127.3C675.075 138.116 681.542 147.414 689.755 155.307C698.02 163.138 707.969 169.172 719.664 173.356C731.358 177.54 744.138 179.668 758.106 179.668C774.852 179.668 790.132 176.734 803.945 170.918C817.137 165.328 828.161 157.384 837.076 147.022C837.841 146.133 837.738 144.79 836.88 144.005L813.8 122.93C812.922 122.124 811.559 122.165 810.753 123.043C805.174 129.108 798.314 133.746 790.256 137.042C781.505 140.575 772.094 142.373 761.928 142.373C754.045 142.373 746.814 141.174 740.233 138.726C733.652 136.329 728.001 132.858 723.269 128.281C718.589 123.715 715.004 118.115 712.452 111.534C711.502 109.003 710.707 106.338 710.087 103.528C709.787 102.164 710.83 100.873 712.225 100.873H840.455C841.663 100.873 842.635 99.9016 842.635 98.6929V90.9756H842.614ZM713.486 72.3176C712.019 72.3176 710.954 70.8816 711.399 69.4766C711.605 68.8154 711.822 68.1645 712.05 67.524C714.333 61.3254 717.38 56.0462 721.182 51.7588C724.984 47.4094 729.716 44.0931 735.429 41.6446C741.142 39.2478 747.341 38.0597 753.921 38.0597C760.502 38.0597 766.866 39.1445 772.187 41.2727C777.518 43.4526 782.084 46.3866 785.886 50.0231C789.688 53.7217 792.632 58.0711 794.636 63.185C795.504 65.3028 796.165 67.4724 796.63 69.7039C796.909 71.0469 795.866 72.3176 794.481 72.3176H713.465H713.486Z", "M527.876 7.12863C535.707 23.927 535.707 43.3288 527.876 60.1271L513.526 90.8931L486.821 148.169L474.103 175.443C473.721 176.269 472.884 176.796 471.975 176.796H419.482C417.767 176.796 416.631 175.009 417.354 173.459L429.142 148.169L455.848 90.8931L470.198 60.1271L482.564 33.6279L496.284 4.20494C496.666 3.37845 497.503 2.85156 498.412 2.85156H524.405C525.314 2.85156 526.151 3.37845 526.533 4.20494L527.897 7.12863H527.876Z", "M661.08 176.807H608.443C607.555 176.807 606.749 176.29 606.377 175.485L593.639 148.169L566.933 90.8937L552.594 60.1277L540.682 34.5892C540.393 33.9797 540.393 33.2669 540.682 32.6573L553.968 4.16418C554.339 3.35835 555.145 2.8418 556.034 2.8418H582.099C582.988 2.8418 583.793 3.35835 584.165 4.16418L597.895 33.6181L610.262 60.1174L624.601 90.8833L651.307 148.159L663.147 173.542C663.849 175.061 662.744 176.797 661.08 176.797V176.807Z", "M224.143 171.031V174.709C224.143 175.866 223.203 176.806 222.045 176.806H172.704C172.022 176.806 171.382 176.476 170.989 175.918L120.098 103.848C119.706 103.29 119.065 102.96 118.383 102.96H92.1113C91.2952 102.96 90.5513 103.435 90.2104 104.169L69.7032 148.169L56.9856 175.453C56.6034 176.28 55.7665 176.806 54.8574 176.806H2.3548C0.629505 176.806 -0.506915 175.019 0.226592 173.47L12.0144 148.169L33.0898 102.96L38.7202 90.8931L53.0701 60.1271L54.7541 56.5216L65.4364 33.6279L79.1458 4.20494C79.5384 3.37845 80.3649 2.85156 81.274 2.85156H105.934C107.66 2.85156 109.23 3.85368 109.963 5.41367L110.759 7.12863C118.59 23.927 118.58 43.3288 110.759 60.1271L109.044 63.8153C108.393 65.21 109.416 66.801 110.945 66.801H119.21C119.923 66.801 120.584 66.4394 120.966 65.8506L161.474 3.80202C161.867 3.21315 162.528 2.85156 163.231 2.85156H209.101C210.258 2.85156 211.198 3.79169 211.198 4.94877V8.65764C211.198 9.09154 211.063 9.51512 210.805 9.8767L160.307 80.7893C159.78 81.5228 159.79 82.5146 160.327 83.2481L223.74 169.781C224.008 170.143 224.143 170.577 224.143 171.021V171.031Z", "M1076.88 173.47L1065.09 148.169L1053.77 123.901L1038.38 90.8931L1027.22 66.9353L1024.05 60.1271L1011.68 33.6279L997.973 4.20494C997.58 3.37845 996.754 2.85156 995.845 2.85156H951.855C924.457 2.85156 904.167 7.96545 890.953 18.2449C877.74 28.5243 871.159 43.6904 871.159 63.7533C871.159 83.8163 877.74 98.8274 890.953 108.838C893.546 110.77 896.325 112.526 899.352 114.097C900.52 114.696 900.892 116.184 900.168 117.268L865.063 169.771C864.826 170.133 864.691 170.556 864.691 171V174.596C864.691 175.815 865.683 176.806 866.902 176.806H914.88C915.634 176.806 916.326 176.424 916.739 175.794L949.427 124.913C949.83 124.283 950.532 123.901 951.287 123.901H994.708C995.566 123.901 996.341 124.397 996.712 125.172L1007.44 148.169L1020.15 175.453C1020.54 176.28 1021.37 176.806 1022.28 176.806H1074.77C1076.5 176.806 1077.64 175.019 1076.9 173.47H1076.88ZM980.028 90.0253H953.766C941.09 90.0253 932.122 88.1141 926.957 84.3122C921.729 80.5 919.126 73.7642 919.126 64.1356C919.126 59.3006 919.828 55.3232 921.244 52.1205C922.607 48.9696 924.829 46.4074 927.876 44.5065C930.924 42.6056 934.674 41.2936 939.137 40.5394C943.538 39.7749 948.817 39.3926 954.902 39.3926H955.295C956.153 39.3926 956.927 39.8885 957.299 40.6634L966.37 60.1271L980.028 89.4261V90.0253Z"];
const vertex='attribute vec2 a_position;varying vec2 v_uv;void main(){v_uv=(a_position+1.0)*0.5;gl_Position=vec4(a_position,0.0,1.0);}';
const fragment=`precision highp float;
varying vec2 v_uv;uniform sampler2D u_palette;uniform float u_count,u_time,u_mode,u_variant,u_seed,u_angle,u_folds,u_shine,u_contrast,u_softness,u_saturation,u_speed,u_scale,u_grain,u_tex,u_texAmt,u_texAng,u_vignette,u_blur;uniform vec4 u_edges;uniform vec3 u_ec0,u_ec1,u_ec2,u_ec3;uniform vec3 u_edgeColor;uniform vec3 u_background;uniform vec2 u_resolution;
const float PI=3.14159265359;
vec3 palette(float n){float i=clamp(n,0.0,1.0)*max(0.0,u_count-1.0);float a=floor(i);float f=smoothstep(0.0,1.0,fract(i));vec3 c1=texture2D(u_palette,vec2((a+0.5)/u_count,0.5)).rgb;vec3 c2=texture2D(u_palette,vec2((min(a+1.0,u_count-1.0)+0.5)/u_count,0.5)).rgb;return mix(c1,c2,f);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}
float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec2(1.7,9.2);a*=0.5;}return s/0.97;}
vec3 scene(vec2 uv){vec2 p=(uv-0.5)*vec2(u_resolution.x/u_resolution.y,1.0)/u_scale;float a=u_angle*PI/180.0;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
float t=u_time*2.0*PI;float s=u_seed*0.01871;float phase=s+u_variant*0.91;float motion=u_speed;vec2 drift=vec2(sin(t+phase),cos(t+phase))*motion;float softness=u_softness;float value=0.0,light=1.0,coverage=1.0,hi=0.0;
float ph2=fract(phase*0.1373)*100.0;vec2 off=vec2(mod(phase*13.7,97.0),mod(phase*7.3,89.0));
if(u_mode<0.5){float folds=2.0+u_folds*9.0;float warp=sin(p.y*2.2+phase+drift.y*.8)*.7+cos(p.y*4.5-phase+drift.x*.6)*.24;float f=p.x*folds+warp+sin(t)*motion*.65;float w=sin(f);float broad=sin(p.x*1.5+p.y*.7+phase+drift.x*.3);value=clamp(.5+broad*.32+w*(.10+.15*(1.0-softness)),0.0,1.0);float ridge=pow(max(0.0,cos(f)),mix(10.0,2.0,softness));float shadow=pow(max(0.0,-cos(f+.6)),2.0);light=.67+ridge*u_shine*.8-shadow*(1.0-softness)*.32;coverage=.92;}
else if(u_mode<1.5){float frequency=3.0+u_folds*7.0;float warp=sin(p.x*2.5+phase+drift.x)*(.22+motion*.3);float q=p.y+warp;float wave=sin(q*frequency+phase+drift.y);float broad=sin(q*2.8+p.x*.6+phase);value=.5+broad*.36+wave*.12*(1.0-softness);light=.80+pow(max(0.0,cos(q*frequency+phase+drift.y)),3.0)*u_shine*.5;coverage=.96;}
else if(u_mode<2.5){vec3 sum=vec3(0.0);float total=0.0;for(int i=0;i<8;i++){float k=float(i);float theta=k*2.399963+phase;vec2 center=vec2(cos(theta+sin(t+k)*motion*.5)*.7,sin(theta+cos(t+k)*motion*.5)*.45);float r=.13+softness*.55+u_folds*.15;float d=length(p-center);float w=exp(-d*d/(r*r))*mix(.7,1.4,hash(vec2(k,ph2)));sum+=palette(fract(k*.381966+phase*.1))*w;total+=w;}vec3 c=sum/max(total,.0001);return mix(u_background,c,smoothstep(.0,1.8,total));}
else if(u_mode<3.5){vec2 q=p;for(int i=0;i<4;i++){float k=float(i);q+=vec2(sin(q.y*(2.0+u_folds*3.0)+phase+k+drift.x),cos(q.x*3.0-phase-k+drift.y))*(.13+.10*(1.0-softness));}float f=sin(q.x*3.0+q.y*2.0+phase);value=.5+.4*f;light=.75+pow(max(0.0,cos(q.x*5.0-q.y*3.0+phase)),4.0)*u_shine*.6;coverage=.94;}
else if(u_mode<4.5){vec2 q=p*(.55+u_folds*1.1)+off;vec2 w=vec2(fbm(q+drift*.6),fbm(q+vec2(5.2,1.3)-drift*.6));vec2 r=vec2(fbm(q+2.0*w+vec2(1.7,9.2)),fbm(q+2.0*w+vec2(8.3,2.8)));float f=fbm(q+2.2*r);float k=.05+.4*softness;value=smoothstep(.5-k,.5+k,f);light=.9+.25*u_shine*pow(max(0.0,1.0-abs(f-.5)*3.0),4.0);}
else if(u_mode<5.5){float fr=1.2+u_folds*3.0;float d=p.y-(.1+.18*u_folds)*sin(p.x*fr+phase)-motion*.06*sin(p.x*fr*.7+t);float e=.01+softness*.12;float side=1.0-smoothstep(-e*.5,e,d);vec2 lp=vec2(-.95,.5)+vec2(cos(phase),sin(phase))*.18;float dl=length(p-lp)/1.15;float L=exp(-dl*dl);value=clamp(side*(L+.3*exp(-abs(d)*5.0))+(1.0-side)*L*exp(-max(d,0.0)*4.0)*.45,0.0,1.0);hi=u_shine*exp(-abs(d)/(.003+.015*softness))*(.35+.65*L);}
else if(u_mode<6.5){vec2 c=vec2(.14*cos(phase),-.05)+drift*.04;float R=.2+u_folds*.18;vec2 q=p-c;float r=length(q);float th=atan(q.y,q.x);float la=phase*2.3+motion*.8*sin(t);float dir=pow(.5+.5*cos(th-la),1.0+(1.0-softness)*6.0);float o=max(r-R,0.0);float gl=exp(-o/(.06+softness*.3))*dir+.22*exp(-o/(.25+softness*.4));float rim=exp(-abs(r-R)/(.006+.03*softness))*dir;
 vec3 outc=mix(u_background,palette(clamp(gl,0.0,1.0)),clamp(gl*1.5,0.0,1.0))+vec3(rim*u_shine*.5);vec3 inc=mix(u_background*.55,palette(1.0),clamp(rim*(.5+u_shine),0.0,1.0));return mix(outc,inc,smoothstep(R+.004,R-.004,r));}
else if(u_mode<7.5){float cnt=2.0+floor(u_folds*10.0);float v=0.0;for(int i=0;i<12;i++){float k=float(i);if(k>=cnt)break;float h1=hash(vec2(k,ph2)),h2=hash(vec2(k+7.0,ph2)),h3=hash(vec2(k+13.0,ph2));float o=(h1-.5)*1.3+motion*.08*sin(t+k*1.9);float y=p.y-o-.25*sin(p.x*1.6+h2*6.28)*(.3+softness);float w=(.005+.05*softness)*(.4+h2);float ln=exp(-pow(abs(p.x-(h3-.5)*.8)/(.5+.6*h3),2.0));v+=exp(-abs(y)/w)*(.35+.65*h3)*ln;}v=1.0-exp(-v*(1.0+u_shine*1.5));return mix(u_background,palette(v),smoothstep(0.0,.5,v));}
else if(u_mode<8.5){vec2 q=p*(.5+u_folds*.9)+off+drift*.4;float n=fbm(q);float g=fbm(q*1.7+vec2(3.1,4.7));float tt=n*(1.5+u_folds*3.0)+p.x*.5+g*.8;value=abs(fract(tt*.5)*2.0-1.0);value=mix(smoothstep(.15,.85,value),value,softness);hi=u_shine*.3*smoothstep(.55,.85,n);}
else if(u_mode<9.5){vec2 q=p*(.45+u_folds*.8)+off;vec2 w=vec2(fbm(q+drift*.5),fbm(q+vec2(5.2,1.3)-drift*.5));float f=fbm(q+1.6*w);float sn=sin((f*(1.5+u_folds*3.0)+w.x*.4)*6.2832);value=.5+.5*sign(sn)*pow(abs(sn),mix(.25,1.0,softness));hi=u_shine*pow(max(sn,0.0),16.0)*.9;}
else if(u_mode<10.5){vec3 sum=vec3(0.0);float tot=0.0;for(int i=0;i<8;i++){float k=float(i);vec2 c=vec2(hash(vec2(k,ph2))-.5,hash(vec2(k+3.0,ph2))-.5)*vec2(1.7,1.1)+vec2(sin(t+k*2.4),cos(t+k*1.7))*motion*.12;float d=length(p-c);float w=1.0/pow(d+.02,1.0+(1.0-softness)*4.0);sum+=palette(k/7.0)*w;tot+=w;}return sum/tot;}
else if(u_mode<11.5){value=clamp(p.x*(.55+u_folds*.6)+.5+motion*.12*sin(t+phase),0.0,1.0);value=mix(smoothstep(0.0,1.0,value),value,softness);}
else if(u_mode<12.5){vec2 c=vec2(cos(phase),sin(phase))*.25+drift*.08;value=clamp(length(p-c)*(.9+u_folds*1.4),0.0,1.0);value=mix(smoothstep(0.0,1.0,value),value,softness);}
else{vec2 c=vec2(cos(phase),sin(phase))*.1;vec2 q=p-c;float rep=1.0+floor(u_folds*5.0);float sp=motion>.05?1.0:0.0;float tt=fract(atan(q.y,q.x)/(2.0*PI)+fract(phase*.1)+sp*u_time);value=abs(fract(tt*rep)*2.0-1.0);value=mix(smoothstep(0.0,1.0,value),value,softness);}
return mix(u_background,palette(value)*light,coverage)+vec3(hi);}
vec3 post(vec3 c){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,u_saturation);return (c-.5)*u_contrast+.5;}
vec3 S(vec2 uv){return post(scene(uv));}
float b2(vec2 a){a=floor(a);return fract(a.x/2.0+a.y*a.y*.75);}
float b8(vec2 a){return (b2(.25*a)*.25+b2(.5*a))*.25+b2(a);}
void main(){vec2 uv=v_uv;float mn=min(u_resolution.x,u_resolution.y);
vec2 base=uv;vec2 tapD=vec2(0.0);float nt=1.0;float cell=0.0;vec2 q=vec2(0.0);float sz=1.0;vec2 dcell=vec2(0.0);
if(u_tex>.5&&u_tex<1.5){float n=6.0+u_texAmt*54.0;vec2 dr=vec2(cos(u_texAng),sin(u_texAng));float x=dot(uv*u_resolution/mn,dr);cell=fract(x*n);vec2 dsp=dr*mn/u_resolution;base=uv-dsp*((cell-.5)*1.4/n);tapD=dsp*(.35/n);nt=3.0;}
else if(u_tex<2.5&&u_tex>1.5){sz=(5.0+u_texAmt*28.0)*mn/1080.0;float an=.785398+u_texAng;mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an));q=R*gl_FragCoord.xy/sz;vec2 cc=floor(q)+.5;base=((cc*sz)*R)/u_resolution;}
else if(u_tex<3.5&&u_tex>2.5){sz=max(1.0,(1.0+u_texAmt*5.0)*mn/1080.0);mat2 R=mat2(cos(u_texAng),-sin(u_texAng),sin(u_texAng),cos(u_texAng));q=R*gl_FragCoord.xy/sz;dcell=floor(q);base=(((dcell+.5)*sz)*R)/u_resolution;}
else if(u_tex>3.5){sz=(6.0+u_texAmt*70.0)*mn/1080.0;mat2 R=mat2(cos(u_texAng),-sin(u_texAng),sin(u_texAng),cos(u_texAng));q=R*gl_FragCoord.xy/sz;dcell=floor(q);base=(((dcell+.5)*sz)*R)/u_resolution;}
float nb=u_blur<.005?1.0:5.0;float br=u_blur*.035;vec2 bk=vec2(br*u_resolution.y/u_resolution.x,br);
vec3 acc=vec3(0.0);float ws=0.0;
for(int j=0;j<3;j++){float fj=float(j);if(fj>=nt)break;vec2 tu=base+tapD*(j==1?1.0:(j==2?-1.0:0.0));float wj=j==0?2.0:1.0;
 for(int k=0;k<5;k++){float fk=float(k);if(fk>=nb)break;vec2 o=k==0?vec2(0.0):(k==1?bk:(k==2?-bk:(k==3?vec2(bk.x,-bk.y):vec2(-bk.x,bk.y))));float w=wj*(k==0?2.0:1.0);acc+=S(tu+o)*w;ws+=w;}}
vec3 c=acc/ws;
if(u_tex>.5&&u_tex<1.5){c*=1.0+.28*(.5-cell);c+=.14*pow(smoothstep(.78,1.0,cell),3.0);}
else if(u_tex<2.5&&u_tex>1.5){vec3 col=c;float l=dot(clamp(col,0.0,1.0),vec3(.299,.587,.114));float d=length(fract(q)-.5);float rad=sqrt(l)*.62;float aa=1.5/sz;float dt=1.0-smoothstep(rad-aa,rad+aa,d);c=mix(post(u_background)*.8,col*1.12,dt);}
else if(u_tex<3.5&&u_tex>2.5){vec3 col=clamp(c,0.0,1.0);float L=1.0+floor((1.0-u_texAmt)*2.99);c=floor(col*L+b8(dcell))/L;}
vec2 vq=(uv-.5)*2.0;vq.x*=mix(1.0,u_resolution.x/mn,.6);vq.y*=mix(1.0,u_resolution.y/mn,.6);c*=1.0-smoothstep(.45,1.7,length(vq))*u_vignette;
float ar=u_resolution.y/u_resolution.x;vec4 ed=vec4(smoothstep(.55,0.0,1.0-uv.y),smoothstep(.5*ar,0.0,1.0-uv.x),smoothstep(.55,0.0,uv.y),smoothstep(.5*ar,0.0,uv.x));ed*=u_edges;ed=ed*ed*(3.0-2.0*ed)*.96;c=mix(c,u_ec0,ed.x);c=mix(c,u_ec1,ed.y);c=mix(c,u_ec2,ed.z);c=mix(c,u_ec3,ed.w);
c+=(hash(gl_FragCoord.xy+fract(u_time*7.0)*100.0)-.5)*u_grain;gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);}`;
function rgb(c){const n=parseInt(c.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
const UNIFORMS=['count','time','mode','variant','seed','angle','folds','shine','contrast','softness','saturation','speed','scale','grain','tex','texAmt','texAng','vignette','blur','edges','edgeColor','ec0','ec1','ec2','ec3','background','resolution','palette'];
class Renderer{
constructor(canvas){this.canvas=canvas;this.gl=canvas.getContext('webgl',{antialias:false,preserveDrawingBuffer:true,alpha:false});if(!this.gl)throw Error('WebGL недоступен. Включите аппаратное ускорение браузера и обновите страницу.');const g=this.gl;const compile=(type,src)=>{const sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS)){const m=g.getShaderInfoLog(sh);g.deleteShader(sh);throw Error(m);}return sh;};const vs=compile(g.VERTEX_SHADER,vertex),fs=compile(g.FRAGMENT_SHADER,fragment);this.program=g.createProgram();g.attachShader(this.program,vs);g.attachShader(this.program,fs);g.linkProgram(this.program);g.deleteShader(vs);g.deleteShader(fs);if(!g.getProgramParameter(this.program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(this.program));g.useProgram(this.program);this.buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);const loc=g.getAttribLocation(this.program,'a_position');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);this.uniforms={};for(const name of UNIFORMS)this.uniforms[name]=g.getUniformLocation(this.program,'u_'+name);this.texture=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.texture);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);this.paletteKey='';this.maxSize=Math.min(g.getParameter(g.MAX_TEXTURE_SIZE),g.getParameter(g.MAX_RENDERBUFFER_SIZE),g.getParameter(g.MAX_VIEWPORT_DIMS)[0]);}
draw(s,time){const g=this.gl;if(g.isContextLost())return;g.useProgram(this.program);g.viewport(0,0,this.canvas.width,this.canvas.height);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.texture);const key=s.colors.join('');if(key!==this.paletteKey){const data=new Uint8Array(s.colors.length*4);s.colors.forEach((c,i)=>{rgb(c).forEach((v,j)=>data[i*4+j]=Math.round(v*255));data[i*4+3]=255;});g.texImage2D(g.TEXTURE_2D,0,g.RGBA,s.colors.length,1,0,g.RGBA,g.UNSIGNED_BYTE,data);this.paletteKey=key;}g.uniform1i(this.uniforms.palette,0);g.uniform1f(this.uniforms.count,s.colors.length);g.uniform1f(this.uniforms.time,time/s.duration);g.uniform1f(this.uniforms.mode,MODE_IDS[s.mode]??0);for(const name of ['variant','seed','angle'])g.uniform1f(this.uniforms[name],s[name]);g.uniform1f(this.uniforms.tex,s.texture);g.uniform1f(this.uniforms.texAng,(s.texAngle||0)*Math.PI/180);for(const name of ['folds','shine','contrast','softness','saturation','speed','scale','grain','texAmt','vignette','blur'])g.uniform1f(this.uniforms[name],(s[name]||0)/100);const ed=s.edges||[0,0,0,0];g.uniform4f(this.uniforms.edges,ed[0],ed[1],ed[2],ed[3]);g.uniform3fv(this.uniforms.edgeColor,rgb(s.background));const ec=s.edgeColors||[];for(let q=0;q<4;q++)g.uniform3fv(this.uniforms['ec'+q],rgb(ec[q]||s.background));g.uniform3fv(this.uniforms.background,rgb(s.background));g.uniform2f(this.uniforms.resolution,this.canvas.width,this.canvas.height);g.drawArrays(g.TRIANGLES,0,6);}
dispose(){const g=this.gl;g.deleteTexture(this.texture);g.deleteBuffer(this.buffer);g.deleteProgram(this.program);g.getExtension('WEBGL_lose_context')?.loseContext();}
}
function oklch(L,C,H){const h=H*Math.PI/180,a=C*Math.cos(h),b=C*Math.sin(h);let l=L+.3963377774*a+.2158037573*b,m=L-.1055613458*a-.0638541728*b,s=L-.0894841775*a-1.2914855480*b;l**=3;m**=3;s**=3;const f=v=>{v=Math.max(0,v);v=v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;return Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0');};return ('#'+f(4.0767416621*l-3.3077115913*m+.2309699292*s)+f(-1.2684380046*l+2.6097574011*m-.3413193965*s)+f(-.0041960863*l-.7034186147*m+1.7076147010*s)).toUpperCase();}
function hex2lab(h){const n=parseInt(h.slice(1),16);const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);};const r=f(n>>16&255),g=f(n>>8&255),b=f(n&255);const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s2=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return [.2104542553*l+.7936177850*m-.0040720468*s2,1.9779984951*l-2.4285922050*m+.4505937099*s2,.0259040371*l+.7827717662*m-.8086757660*s2];}
function hex2lch(h){const [L,a,b]=hex2lab(h);return [L,Math.hypot(a,b),(Math.atan2(b,a)*180/Math.PI+360)%360];}
function hex(v){const s=String(v).trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(s))return '#'+s.split('').map(c=>c+c).join('').toUpperCase();return /^[0-9a-f]{6}$/i.test(s)?'#'+s.toUpperCase():null;}

/* ---------- model ---------- */
const SHAPES=['Квадраты','Точки','Плавные','Ромбы','Вертикали','Горизонтали','Россыпь','Искры'];
const EYES=['Квадрат','Мягкие','Круг','Лист','Капля','Смешанные'];
const TYPES=[
 {k:'url',n:'Ссылка',f:[['url','Адрес','example.com','url']]},
 {k:'text',n:'Текст',f:[['text','Текст','Любой текст','area']]},
 {k:'wifi',n:'Wi‑Fi',f:[['ssid','Сеть','Название сети'],['pass','Пароль','Пароль сети'],['enc','Защита',['WPA','WEP','Нет']]]},
 {k:'vcard',n:'Визитка',f:[['name','Имя','Имя Фамилия'],['phone','Телефон','+7 900 000-00-00','tel'],['email','Почта','name@example.com','email'],['org','Компания','Название'],['site','Сайт','example.com','url']]},
 {k:'email',n:'Письмо',f:[['mail','Кому','name@example.com','email'],['subject','Тема','Тема письма'],['body','Текст','Текст письма','area']]},
 {k:'tel',n:'Телефон',f:[['tel','Номер','+7 900 000-00-00','tel']]}];
const RANGES={angle:['Угол',0,360,v=>v+'°'],scale:['Масштаб',30,200],folds:['Складки',0,100],round:['Скругление',0,100],gap:['Зазор',0,40],margin:['Поля',0,8],plate:['Подложка',0,100],bgScale:['Масштаб',30,200],logoSize:['Размер',10,30]};
const defaults={v:1,type:'url',data:{url:'https://koleya.media/',text:'',ssid:'',pass:'',enc:'WPA',name:'',phone:'',email:'',org:'',site:'',mail:'',subject:'',body:'',tel:''},
 ec:'Q',shape:2,eyes:1,colors:['#000000','#000000','#000000'],eye:'',background:'#FFFFFF',theme:'light',
 fill:'solid',fx:4,fxSeed:1842,angle:135,scale:100,folds:30,round:70,gap:0,margin:3,
 bg:'color',bgFx:0,bgSeed:512,bgScale:100,plate:100,
 logo:'none',logoText:'QR',logoSize:22,logoImg:'',logoName:'',cap:'none',capText:'Сканируй меня',out:2048};
function valid(s){if(!s||typeof s!=='object')return null;const r=structuredClone(defaults);
 if(TYPES.some(t=>t.k===s.type))r.type=s.type;
 if(s.data&&typeof s.data==='object')for(const k in r.data)if(typeof s.data[k]==='string')r.data[k]=s.data[k].slice(0,2500);
 if(!['WPA','WEP','Нет'].includes(r.data.enc))r.data.enc='WPA';
 if(['L','M','Q','H'].includes(s.ec))r.ec=s.ec;
 const I=(k,a,b)=>{const n=Number(s[k]);if(Number.isFinite(n))r[k]=clampN(Math.round(n),a,b);};
 I('shape',0,SHAPES.length-1);I('eyes',0,EYES.length-1);I('fx',0,EFFECTS.length-1);I('bgFx',0,EFFECTS.length-1);I('fxSeed',0,999999);I('bgSeed',0,999999);
 for(const k in RANGES)I(k,RANGES[k][1],RANGES[k][2]);
 if(Array.isArray(s.colors)&&s.colors.length===3&&s.colors.every(c=>hex(c)))r.colors=s.colors.map(hex);
 if('eye' in s)r.eye=s.eye===''?'':(hex(s.eye||'')||r.eye);
 if(hex(s.background||''))r.background=hex(s.background);
 r.theme=s.theme==='dark'?'dark':'light';
 r.fill='solid';r.bg=s.bg==='none'?'none':'color';/* gradient fill and gradient background were removed: modules are one colour */
 if(['none','brand','text','file'].includes(s.logo))r.logo=s.logo;
 if(typeof s.logoText==='string')r.logoText=s.logoText.slice(0,3);
 if(typeof s.logoImg==='string'&&/^data:image\/(png|jpeg|webp|svg\+xml)[;,]/.test(s.logoImg))r.logoImg=s.logoImg;
 if(r.logo==='file'&&!r.logoImg)r.logo='none';
 r.logoName=typeof s.logoName==='string'?s.logoName.slice(0,60):'';
 r.cap='none';/* caption UI removed: older saved states fall back to no caption */
 if(typeof s.capText==='string')r.capText=s.capText.slice(0,40);
 if([1024,2048,4096].includes(+s.out))r.out=+s.out;
 return r;}
const LS='qr-studio-v2';/* v2: the default became black on white, so everyone starts from it once (favourites keep their own keys) */
let state=structuredClone(defaults);try{const v=valid(JSON.parse(localStorage.getItem(LS)||'null'));if(v)state=v;}catch{}
const save=(()=>{let t;return()=>{clearTimeout(t);t=setTimeout(()=>{try{localStorage.setItem(LS,JSON.stringify(state));}catch{try{localStorage.setItem(LS,JSON.stringify({...state,logoImg:'',logo:state.logo==='file'?'none':state.logo}));}catch{}}},400);};})();
let toastT;function toast(m){$('toast').textContent=m;$('toast').classList.add('visible');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('visible'),3400);}

/* ---------- payload ---------- */
const EXAMPLE='https://example.com';
const wesc=s=>String(s).replace(/([\\;,:"])/g,'\\$1');
function payload(st){const d=st.data;switch(st.type){
 case 'url':{let v=d.url.trim();if(!v)return '';if(/\s/.test(v)||!/[.:]/.test(v))return v;if(!/^[a-z][a-z0-9+.-]*:/i.test(v))v='https://'+v;return v;}
 case 'text':return d.text;
 case 'wifi':{if(!d.ssid.trim())return '';const T=d.enc==='Нет'?'nopass':d.enc;return 'WIFI:T:'+T+';S:'+wesc(d.ssid)+';'+(T==='nopass'?'':'P:'+wesc(d.pass)+';')+';';}
 case 'vcard':{if(![d.name,d.phone,d.email,d.org,d.site].some(x=>x.trim()))return '';const nm=d.name.trim(),parts=nm.split(/\s+/);const first=parts.slice(0,-1).join(' ')||parts[0]||'',last=parts.length>1?parts[parts.length-1]:'';
  const L=['BEGIN:VCARD','VERSION:3.0','N:'+last+';'+first+';;;','FN:'+nm];if(d.org.trim())L.push('ORG:'+d.org.trim());if(d.phone.trim())L.push('TEL;TYPE=CELL:'+d.phone.trim());if(d.email.trim())L.push('EMAIL:'+d.email.trim());if(d.site.trim())L.push('URL:'+d.site.trim());L.push('END:VCARD');return L.join('\n');}
 case 'email':{if(!d.mail.trim())return '';const q=[];if(d.subject.trim())q.push('subject='+encodeURIComponent(d.subject.trim()));if(d.body.trim())q.push('body='+encodeURIComponent(d.body));return 'mailto:'+d.mail.trim()+(q.length?'?'+q.join('&'):'');}
 case 'tel':{const v=d.tel.replace(/[^\d+]/g,'');return v?'tel:'+v:'';}}return '';}
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
const qrMemo={key:null,res:null};
function buildQR(st){let text=payload(st),example=false;if(!text){text=EXAMPLE;example=true;}const key=st.ec+'\u0000'+text;
 if(qrMemo.key===key)return {...qrMemo.res,example};let res;
 try{const q=qrcode(0,st.ec);q.addData(text,'Byte');q.make();const n=q.getModuleCount(),m=new Uint8Array(n*n);for(let r=0;r<n;r++)for(let c=0;c<n;c++)m[r*n+c]=q.isDark(r,c)?1:0;res={text,n,m,version:(n-17)/4};}
 catch(e){res={text,err:'Слишком много данных для одного QR-кода. Сократите текст или понизьте коррекцию.'};}
 qrMemo.key=key;qrMemo.res=res;return {...res,example};}

/* ---------- geometry ---------- */
const f=v=>+v.toFixed(2);
/* rounded rectangle, radii [tl,tr,br,bl]; rev draws it the other way round (a hole under nonzero fill) */
function rr(x,y,w,h,R,rev){const mx=Math.min(w,h)/2;const [a,b,c,d]=R.map(v=>Math.max(0,Math.min(v,mx)));const A=(r,X,Y,s)=>r?'A'+f(r)+' '+f(r)+' 0 0 '+s+' '+f(X)+' '+f(Y):'L'+f(X)+' '+f(Y);
 if(!rev)return 'M'+f(x+a)+' '+f(y)+'L'+f(x+w-b)+' '+f(y)+A(b,x+w,y+b,1)+'L'+f(x+w)+' '+f(y+h-c)+A(c,x+w-c,y+h,1)+'L'+f(x+d)+' '+f(y+h)+A(d,x,y+h-d,1)+'L'+f(x)+' '+f(y+a)+A(a,x+a,y,1)+'Z';
 return 'M'+f(x+a)+' '+f(y)+A(a,x,y+a,0)+'L'+f(x)+' '+f(y+h-d)+A(d,x+d,y+h,0)+'L'+f(x+w-c)+' '+f(y+h)+A(c,x+w,y+h-c,0)+'L'+f(x+w)+' '+f(y+b)+A(b,x+w-b,y,0)+'Z';}
const circ=(cx,cy,r,rev)=>{const s=rev?0:1;return 'M'+f(cx-r)+' '+f(cy)+'A'+f(r)+' '+f(r)+' 0 1 '+s+' '+f(cx+r)+' '+f(cy)+'A'+f(r)+' '+f(r)+' 0 1 '+s+' '+f(cx-r)+' '+f(cy)+'Z';};
const R4=r=>[r,r,r,r];
const CARD_R=28/249;/* card corner radius as a share of its width — same as the preview frame (28u on 249u), so PNG and SVG keep the rounded corners */
const hash2=(a,b,s)=>{const x=Math.sin(a*127.1+b*311.7+s*.137)*43758.5453;return x-Math.floor(x);};
const isFinder=(r,c,n)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);
const ratio=st=>st.cap==='frame'?1.2:st.cap==='below'?(st.bg==='grad'?1.1:1.12):1;
function geo(st,W,n){const m=st.margin,tot=n+2*m,H=Math.round(W*ratio(st));let box,frame=null,cap=null;
 if(st.cap==='frame'){const F=W*.05,t=W*.03,band=W*.17,pad=W*.025;const s=Math.min(W-2*F-2*t-2*pad,H-2*F-t-band-2*pad);box={x:(W-s)/2,y:F+t+pad,s};frame={x:F,y:F,w:W-2*F,h:H-2*F,t,band,r:W*.065};cap={x:W/2,y:H-F-band/2,size:W*.064};}
 else{const ins=st.bg==='grad'?W*.09:0,s=W-2*ins;box={x:ins,y:ins,s};if(st.cap==='below')cap={x:W/2,y:(ins+s)+(H-(ins+s))/2-(ins?ins*.25:W*.006),size:W*.06};}
 const ms=box.s/tot,ox=box.x+m*ms,oy=box.y+m*ms,S=n*ms,cx=ox+S/2,cy=oy+S/2;let logo=null;
 if(st.logo!=='none'){const L=st.logoSize/100*S;if(st.logo==='brand'){const e=ms*.6;logo={kind:'brand',cx,cy,s:L,pw:L+2*e,ph:L+2*e,r:L*.23+e};}
  else logo={kind:st.logo,cx,cy,pw:L,ph:L,r:L*.22};}
 return {W,H,n,m,box,ms,ox,oy,S,frame,cap,logo};}
function cellsFor(Q,G){const n=Q.n,d=new Uint8Array(n*n),L=G.logo;let x0=0,x1=0,y0=0,y1=0;if(L){const e=G.ms*.25;x0=L.cx-L.pw/2-e;x1=L.cx+L.pw/2+e;y0=L.cy-L.ph/2-e;y1=L.cy+L.ph/2+e;}
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!Q.m[r*n+c]||isFinder(r,c,n))continue;if(L){const X=G.ox+c*G.ms,Y=G.oy+r*G.ms;if(X<x1&&X+G.ms>x0&&Y<y1&&Y+G.ms>y0)continue;}d[r*n+c]=1;}return d;}
function modulesD(d,n,ms,ox,oy,shape,round,gap,seed){const at=(r,c)=>r>=0&&c>=0&&r<n&&c<n&&d[r*n+c];const sz=ms*(1-gap),o=(ms-sz)/2,out=[];
 if(shape===4||shape===5){const vert=shape===4,rad=Math.max(round,.05)*sz/2;for(let a=0;a<n;a++){let b=0;while(b<n){if(!(vert?at(b,a):at(a,b))){b++;continue;}let e=b;while(e+1<n&&(vert?at(e+1,a):at(a,e+1)))e++;const len=(e-b+1)*ms-2*o;
  out.push(vert?rr(ox+a*ms+o,oy+b*ms+o,sz,len,R4(rad)):rr(ox+b*ms+o,oy+a*ms+o,len,sz,R4(rad)));b=e+1;}}return out.join('');}
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!at(r,c))continue;const x=ox+c*ms,y=oy+r*ms,cx=x+ms/2,cy=y+ms/2;
  if(shape===0)out.push(rr(x+o,y+o,sz,sz,R4(round*sz/2)));
  else if(shape===1)out.push(circ(cx,cy,sz/2));
  else if(shape===2){const R=round*ms/2,t=at(r-1,c),b=at(r+1,c),l=at(r,c-1),g=at(r,c+1);const e=.01*ms;out.push(rr(x-(l?e:0),y-(t?e:0),ms+(l?e:0)+(g?e:0),ms+(t?e:0)+(b?e:0),[!t&&!l?R:0,!t&&!g?R:0,!b&&!g?R:0,!b&&!l?R:0]));}
  else if(shape===3){const h=sz*.62;out.push('M'+f(cx)+' '+f(cy-h)+'L'+f(cx+h)+' '+f(cy)+'L'+f(cx)+' '+f(cy+h)+'L'+f(cx-h)+' '+f(cy)+'Z');}
  else if(shape===6)out.push(circ(cx,cy,sz/2*(.52+.48*hash2(r,c,seed))));
  else{const h=sz*.64,q=sz*.16;out.push('M'+f(cx)+' '+f(cy-h)+'Q'+f(cx+q)+' '+f(cy-q)+' '+f(cx+h)+' '+f(cy)+'Q'+f(cx+q)+' '+f(cy+q)+' '+f(cx)+' '+f(cy+h)+'Q'+f(cx-q)+' '+f(cy+q)+' '+f(cx-h)+' '+f(cy)+'Q'+f(cx-q)+' '+f(cy-q)+' '+f(cx)+' '+f(cy-h)+'Z');}}
 return out.join('');}
/* finder patterns ("eyes"): ring (outer + reversed hole) and ball */
function eyesD(n,ms,ox,oy,style){const out=[];[[0,0,0],[0,n-7,1],[n-7,0,2]].forEach(([r,c,k])=>{const x=ox+c*ms,y=oy+r*ms;const inner=[2,3,1][k],outer=[0,1,3][k];
 const part=(px,py,s,role,rev)=>{/* role: 0 outer, 1 hole, 2 ball */const sh=d=>role===1?Math.max(0,d-ms):d;
  switch(style){
   case 0:return rr(px,py,s,s,R4(0),rev);
   case 1:{const R=role===2?s*.32:sh(7*ms*.3);return rr(px,py,s,s,R4(R),rev);}
   case 2:return circ(px+s/2,py+s/2,s/2,rev);
   case 3:{const R=role===2?s*.45:sh(7*ms*.45);const a=[0,0,0,0];a[inner]=R;a[outer]=R;return rr(px,py,s,s,a,rev);}
   case 4:{const R=role===2?s*.5:sh(7*ms*.5);const a=R4(R);a[inner]=role===2?s*.08:ms*.25;return rr(px,py,s,s,a,rev);}
   default:{if(role===2)return circ(px+s/2,py+s/2,s/2,rev);const R=sh(7*ms*.28);return rr(px,py,s,s,R4(R),rev);}}};
 out.push(part(x,y,7*ms,0,false),part(x+ms,y+ms,5*ms,1,true),part(x+2*ms,y+2*ms,3*ms,2,false));});return out.join('');}

/* ---------- colour helpers ---------- */
const rgbA=h=>{const n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255];};
function lum(h){return rgbA(h).map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);}
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
function mixHex(a,b,t){const A=rgbA(a),B=rgbA(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();}
const fillColors=st=>st.fill==='solid'?[st.colors[0]]:st.colors;
const frameColor=st=>st.eye||st.colors[0];
function backFor(st){const K=st.background;if(st.cap==='frame'||st.bg==='color')return K;const p=st.plate/100;
 if(st.bg==='grad'){const avg=mixHex(mixHex(st.colors[0],st.colors[1],.5),st.colors[2],.33);return mixHex(avg,K,p);}return mixHex('#FFFFFF',K,p);}

/* ---------- gradient engine (from Gradient Studio) ---------- */
let fxR=null;/* the engine is no longer used: gradient fill and background were removed */
const gbase={mode:0,variant:1,seed:1,colors:['#000000','#000000','#000000'],background:'#000000',duration:8,angle:120,folds:30,shine:60,contrast:110,saturation:100,speed:50,scale:100,softness:50,blur:0,grain:0,texture:0,texAmt:0,texAngle:0,vignette:0,edges:[0,0,0,0],edgeColors:['','','','']};
function fxRender(s,w,h){if(!fxR)return null;const k=Math.min(1,fxR.maxSize/Math.max(w,h));fxR.canvas.width=Math.max(2,Math.round(w*k));fxR.canvas.height=Math.max(2,Math.round(h*k));fxR.draw({...gbase,...s},1.2);return fxR.canvas;}
const fillFx=st=>({mode:st.fx,seed:st.fxSeed,colors:st.colors,background:st.colors[0],scale:st.scale,folds:st.folds,angle:st.angle});
const bgFx=st=>({mode:st.bgFx,seed:st.bgSeed,colors:st.colors,background:st.colors[2],scale:st.bgScale,folds:30,angle:120,contrast:125});
function linePts(st,G){const a=st.angle*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),half=G.S/2*(Math.abs(dx)+Math.abs(dy)),cx=G.ox+G.S/2,cy=G.oy+G.S/2;return [cx-dx*half,cy-dy*half,cx+dx*half,cy+dy*half];}
const radR=(st,G)=>G.S*.75*st.scale/100;

/* ---------- logo image ---------- */
let logoEl=null,logoSrc='';
function logoImage(){if(!state.logoImg)return null;if(logoSrc!==state.logoImg){logoSrc=state.logoImg;logoEl=new Image();logoEl.onload=()=>{dirty=true;schedule();};logoEl.src=state.logoImg;}return logoEl&&logoEl.complete&&logoEl.naturalWidth?logoEl:null;}
const FONT="'Medeo Sans Display',Arial,sans-serif";

/* ---------- canvas renderer: one card ---------- */
function drawCard(ctx,st,Q,W,opt={}){const G=geo(st,W,Q.n),H=G.H,K=st.background;ctx.save();ctx.clearRect(0,0,W,H);
 if(opt.white){ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,W,H);}
 if(st.bg==='color'){ctx.fillStyle=K;ctx.fill(new Path2D(rr(0,0,W,H,R4(W*CARD_R))));}
 else if(st.bg==='grad'){const c=fxRender(bgFx(st),W,H);if(c)ctx.drawImage(c,0,0,W,H);else{ctx.fillStyle=st.colors[1];ctx.fillRect(0,0,W,H);}}
 if(G.frame){const F=G.frame,o=rr(F.x,F.y,F.w,F.h,R4(F.r));ctx.fillStyle=K;ctx.fill(new Path2D(o));ctx.fillStyle=frameColor(st);ctx.fill(new Path2D(o+rr(F.x+F.t,F.y+F.t,F.w-2*F.t,F.h-F.t-F.band,[F.r-F.t,F.r-F.t,F.r*.3,F.r*.3],true)));}
 else if(st.bg!=='color'&&st.plate>0){ctx.globalAlpha=st.plate/100;ctx.fillStyle=K;ctx.fill(new Path2D(plateD(G)));ctx.globalAlpha=1;}
 const mod=modulesD(cellsFor(Q,G),Q.n,G.ms,G.ox,G.oy,st.shape,st.round/100,st.gap/100,st.fxSeed),eye=eyesD(Q.n,G.ms,G.ox,G.oy,st.eyes);
 ctx.save();ctx.clip(new Path2D(mod+(st.eye?'':eye)));
 if(st.fill==='effect'&&fxR){const c=fxRender(fillFx(st),Math.round(G.S),Math.round(G.S));ctx.drawImage(c,G.ox,G.oy,G.S,G.S);}
 else{let fs=st.colors[0];if(st.fill==='linear'||(st.fill==='effect'&&!fxR)){const p=linePts(st,G);fs=ctx.createLinearGradient(...p);}else if(st.fill==='radial'){fs=ctx.createRadialGradient(G.ox+G.S/2,G.oy+G.S/2,0,G.ox+G.S/2,G.oy+G.S/2,radR(st,G));}
  if(typeof fs!=='string')st.colors.forEach((c,i)=>fs.addColorStop(i/2,c));ctx.fillStyle=fs;ctx.fillRect(G.ox-1,G.oy-1,G.S+2,G.S+2);}
 ctx.restore();
 if(st.eye){ctx.fillStyle=st.eye;ctx.fill(new Path2D(eye));}
 const L=G.logo;if(L){const x=L.cx-L.pw/2,y=L.cy-L.ph/2,lc=frameColor(st);
  ctx.fillStyle=L.kind==='text'?lc:K;ctx.fill(new Path2D(rr(x,y,L.pw,L.ph,R4(L.r))));
  if(L.kind==='brand'){const k=L.s/100;ctx.fillStyle=st.colors[0];ctx.fill(new Path2D(rr(L.cx-L.s/2,L.cy-L.s/2,L.s,L.s,R4(L.s*.23))));ctx.save();ctx.translate(L.cx-L.s/2,L.cy-L.s/2);ctx.scale(k,k);ctx.fillStyle=K;MARK_P.forEach(p=>ctx.fill(p));ctx.restore();}
  else if(L.kind==='text'&&st.logoText.trim()){const t=st.logoText.trim();let fz=L.ph*.5;ctx.font='600 '+fz+'px '+FONT;const w=ctx.measureText(t).width;if(w>L.pw*.76){fz*=L.pw*.76/w;ctx.font='600 '+fz+'px '+FONT;}ctx.fillStyle=K;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,L.cx,L.cy+fz*.04);}
  else if(L.kind==='file'){const im=logoImage();if(im){const pd=L.pw*.12,bw=L.pw-2*pd,k=Math.min(bw/im.naturalWidth,bw/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;ctx.drawImage(im,L.cx-iw/2,L.cy-ih/2,iw,ih);}}}
 if(G.cap&&st.capText.trim()){ctx.font='600 '+G.cap.size+'px '+FONT;ctx.fillStyle=st.cap==='frame'?K:(st.bg==='grad'?K:frameColor(st));ctx.textAlign='center';ctx.textBaseline='middle';let t=st.capText.trim();const max=W*.84;while(t.length>1&&ctx.measureText(t).width>max)t=t.slice(0,-1);ctx.fillText(t,G.cap.x,G.cap.y);}
 ctx.restore();return G;}
function plateD(G){const b=G.box,e=Math.max(0,1.2-G.m)*G.ms,x=Math.max(0,b.x-e),y=Math.max(0,b.y-e),s=Math.min(G.W-x,b.s+2*e);return rr(x,y,s,s,R4(b.s*.055));}
/* brand mark from the supplied sticker SVG (100 × 100): rounded square rx 23 in the module colour, the two strokes in the background colour */
const MARK_D=["M46.7342 28.6064C48.796 32.9516 48.796 37.9703 46.7342 42.3156L42.956 50.2739L35.9245 65.0895L32.576 72.1446C32.4754 72.3584 32.2551 72.4947 32.0157 72.4947H18.1948C17.7433 72.4947 17.4441 72.0323 17.6345 71.6315L20.7381 65.0895L27.7696 50.2739L31.5478 42.3156L34.8038 35.461L38.4161 27.8501C38.5168 27.6363 38.7371 27.5 38.9764 27.5H45.8202C46.0596 27.5 46.2799 27.6363 46.3806 27.8501L46.7396 28.6064H46.7342Z", "M81.8198 72.5H67.9608C67.7269 72.5 67.5147 72.3664 67.4168 72.1579L64.0629 65.0922L57.0314 50.2766L53.2559 42.3183L50.1196 35.7122C50.0435 35.5545 50.0435 35.3701 50.1196 35.2125L53.6177 27.8421C53.7156 27.6336 53.9278 27.5 54.1617 27.5H61.0245C61.2585 27.5 61.4706 27.6336 61.5686 27.8421L65.1836 35.461L68.4396 42.3156L72.2151 50.2739L79.2466 65.0895L82.3638 71.6555C82.5488 72.0484 82.2577 72.4973 81.8198 72.4973V72.5Z"];
const MARK_P=MARK_D.map(d=>new Path2D(d));

/* ---------- SVG ---------- */
const xe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function buildSVG(st,Q,W){const G=geo(st,W,Q.n),H=G.H,K=st.background,o=[],defs=[];
 if(st.bg==='color')o.push('<rect width="'+W+'" height="'+H+'" rx="'+f(W*CARD_R)+'" fill="'+K+'"/>');
 else if(st.bg==='grad'){const c=fxRender(bgFx(st),W,H);if(c)o.push('<image width="'+W+'" height="'+H+'" preserveAspectRatio="none" href="'+c.toDataURL('image/png')+'"/>');}
 if(G.frame){const F=G.frame,ob=rr(F.x,F.y,F.w,F.h,R4(F.r));o.push('<path d="'+ob+'" fill="'+K+'"/>','<path d="'+ob+rr(F.x+F.t,F.y+F.t,F.w-2*F.t,F.h-F.t-F.band,[F.r-F.t,F.r-F.t,F.r*.3,F.r*.3],true)+'" fill="'+frameColor(st)+'"/>');}
 else if(st.bg!=='color'&&st.plate>0)o.push('<path d="'+plateD(G)+'" fill="'+K+'"'+(st.plate<100?' fill-opacity="'+st.plate/100+'"':'')+'/>');
 const mod=modulesD(cellsFor(Q,G),Q.n,G.ms,G.ox,G.oy,st.shape,st.round/100,st.gap/100,st.fxSeed),eye=eyesD(Q.n,G.ms,G.ox,G.oy,st.eyes),d=mod+(st.eye?'':eye);
 const stops=()=>st.colors.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join('');
 if(st.fill==='effect'&&fxR){const c=fxRender(fillFx(st),Math.round(G.S),Math.round(G.S));defs.push('<clipPath id="q"><path d="'+d+'"/></clipPath>');o.push('<image x="'+f(G.ox)+'" y="'+f(G.oy)+'" width="'+f(G.S)+'" height="'+f(G.S)+'" preserveAspectRatio="none" clip-path="url(#q)" href="'+c.toDataURL('image/png')+'"/>');}
 else{let fill=st.colors[0];if(st.fill==='linear'||st.fill==='effect'){const p=linePts(st,G).map(f);defs.push('<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+p[2]+'" y2="'+p[3]+'">'+stops()+'</linearGradient>');fill='url(#g)';}
  else if(st.fill==='radial'){defs.push('<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="'+f(G.ox+G.S/2)+'" cy="'+f(G.oy+G.S/2)+'" r="'+f(radR(st,G))+'">'+stops()+'</radialGradient>');fill='url(#g)';}
  o.push('<path d="'+d+'" fill="'+fill+'"/>');}
 if(st.eye)o.push('<path d="'+eye+'" fill="'+st.eye+'"/>');
 const L=G.logo;if(L){const x=L.cx-L.pw/2,y=L.cy-L.ph/2,lc=frameColor(st);o.push('<path d="'+rr(x,y,L.pw,L.ph,R4(L.r))+'" fill="'+(L.kind==='text'?lc:K)+'"/>');
  if(L.kind==='brand')o.push('<path d="'+rr(L.cx-L.s/2,L.cy-L.s/2,L.s,L.s,R4(L.s*.23))+'" fill="'+st.colors[0]+'"/>','<g transform="translate('+f(L.cx-L.s/2)+' '+f(L.cy-L.s/2)+') scale('+(L.s/100).toFixed(5)+')" fill="'+K+'">'+MARK_D.map(p=>'<path d="'+p+'"/>').join('')+'</g>');
  else if(L.kind==='text'&&st.logoText.trim())o.push('<text x="'+f(L.cx)+'" y="'+f(L.cy)+'" text-anchor="middle" dominant-baseline="central" font-family="Medeo Sans Display, Arial, sans-serif" font-weight="600" font-size="'+f(L.ph*.5*Math.min(1,2/Math.max(1,st.logoText.trim().length)*.9+.1))+'" fill="'+K+'">'+xe(st.logoText.trim())+'</text>');
  else if(L.kind==='file'&&st.logoImg){const pd=L.pw*.12;o.push('<image x="'+f(x+pd)+'" y="'+f(y+pd)+'" width="'+f(L.pw-2*pd)+'" height="'+f(L.ph-2*pd)+'" preserveAspectRatio="xMidYMid meet" href="'+st.logoImg+'"/>');}}
 if(G.cap&&st.capText.trim())o.push('<text x="'+f(G.cap.x)+'" y="'+f(G.cap.y)+'" text-anchor="middle" dominant-baseline="central" font-family="Medeo Sans Display, Arial, sans-serif" font-weight="600" font-size="'+f(G.cap.size)+'" fill="'+(st.cap==='frame'||st.bg==='grad'?K:frameColor(st))+'">'+xe(st.capText.trim())+'</text>');
 return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+(defs.length?'<defs>'+defs.join('')+'</defs>':'')+o.join('')+'</svg>';}

/* ---------- preview ---------- */
let U=1,dirty=true,Qcur=null;
const MOB=matchMedia('(max-width: 760px)');/* phone layout: one column of 294u, see the PHONE block in index.html */
function layout(){U=MOB.matches?Math.min(1.6,(innerWidth-24)/294):Math.max(.35,Math.min(innerWidth/1440,innerHeight/804));document.documentElement.style.setProperty('--u',U+'px');placePreview();syncModeGeometry();}
function placePreview(){const k=ratio(state),B=MOB.matches?($('qbox').clientWidth/U||266):249,h=B,w=k>1?B/k:B;const p=$('preview');p.style.left=(B-w)/2*U+'px';p.style.top='0px';p.style.width=w*U+'px';p.style.height=h*U+'px';p.classList.toggle('clear',state.bg==='none');
 const d=Math.min(devicePixelRatio||1,2);const cw=Math.round(w*U*d),ch=Math.round(cw*k);const c=$('cv');if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}dirty=true;schedule();}
addEventListener('resize',layout);
let rafId=0;function schedule(){if(!rafId)rafId=requestAnimationFrame(render);}
function render(){rafId=0;if(!dirty)return;dirty=false;const Q=buildQR(state);Qcur=Q;const c=$('cv'),ctx=c.getContext('2d');
 if(Q.err){ctx.clearRect(0,0,c.width,c.height);$('err').hidden=false;$('err').textContent=Q.err;setScan('bad','Не помещается',payloadInfo(Q));['exPNG','exSVG'].forEach(id=>$(id).disabled=true);return;}
 $('err').hidden=true;['exPNG','exSVG'].forEach(id=>$(id).disabled=!!Q.example);drawCard(ctx,state,Q,c.width);scheduleScan();}
function changed(){dirty=true;save();schedule();try{updateLike();}catch{}}
function payloadInfo(Q){const b=new TextEncoder().encode(Q.text).length;return Q.n?'Версия '+Q.version+' · '+Q.n+'×'+Q.n+' · '+state.ec+' · '+b+' байт':b+' байт';}

/* ---------- scan check ---------- */
let scanT=0;const scanCv=document.createElement('canvas');
function scheduleScan(){clearTimeout(scanT);setScan('','Проверяю…',payloadInfo(Qcur));scanT=setTimeout(scan,260);}
function setScan(k,t,s){const el=$('scan');el.className='scan'+(k?' '+k:'');$('scanT').textContent=t;$('scanS').textContent=s;el.title=t+(s?' — '+s:'');}
function scan(){const Q=Qcur;if(!Q||Q.err)return;const tot=Q.n+2*state.margin;const W=clampN(tot*7,420,1000);const ctx=scanCv.getContext('2d',{willReadFrequently:true});const k=ratio(state);scanCv.width=W;scanCv.height=Math.round(W*k);
 const G=drawCard(ctx,state,Q,W,{white:true});let res=null;const tryQR=c=>{try{const x=c.getContext('2d',{willReadFrequently:true}),im=x.getImageData(0,0,c.width,c.height);const r=jsQR(im.data,im.width,im.height,{inversionAttempts:'attemptBoth'});return r&&r.data===Q.text?r:null;}catch(e){console.warn(e);return null;}};
 res=tryQR(scanCv);/* a phone camera softens sparse shapes: retry on a smaller, smoothed frame */
 for(const px of [3,2.2]){if(res)break;const k=px/G.ms;if(k>=1)continue;const c=document.createElement('canvas');c.width=Math.max(60,Math.round(scanCv.width*k));c.height=Math.max(60,Math.round(scanCv.height*k));const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(scanCv,0,0,c.width,c.height);res=tryQR(c);}
 const back=backFor(state),cr=Math.min(...fillColors(state).concat(state.eye?[state.eye]:[]).map(c=>contrast(c,back)));const inv=lum(fillColors(state)[0])>lum(back);
 const ok=!!res,info=payloadInfo(Q)+' · контраст '+cr.toFixed(1)+':1'+(inv?' · светлый на тёмном':'');
 if(Q.example)setScan('warn','Пример — заполните поле',info);
 else if(ok&&cr>=3&&!inv)setScan('ok','Сканируется',info);
 else if(ok)setScan('warn',inv?'Читается, но не всеми сканерами':'Читается, но контраст низкий',info);
 else setScan('bad',cr<3?'Не читается: мало контраста':'Не распознаётся',cr<3?info:'Попробуйте коррекцию H, меньше зазор или другие модули');}

/* ---------- link bar + card ---------- */
const norm=v=>v.trim();
function syncBar(){const v=norm($('url').value);$('go').disabled=!v||v===norm(state.data.url);}
function syncLink(){const t=payload(state),el=$('link');el.classList.toggle('empty',!t);$('linkT').textContent=t?t.replace(/^https?:\/\//i,'').replace(/\/$/,''):'Вставьте ссылку и нажмите «создать QR»';el.title=t;}
$('url').addEventListener('input',syncBar);$('url').addEventListener('keydown',e=>e.stopPropagation());
$('bar').addEventListener('submit',e=>{e.preventDefault();const v=norm($('url').value);if(!v){$('url').focus();toast('Вставьте ссылку');return;}state.type='url';state.data.url=v;syncBar();syncLink();changed();});

/* ---------- module shapes + eyes ---------- */
const SAMPLE=(()=>{try{const q=qrcode(2,'M');q.addData('QR STUDIO');q.make();const n=q.getModuleCount(),d=new Uint8Array(n*n);for(let r=0;r<n;r++)for(let c=0;c<n;c++)d[r*n+c]=q.isDark(r,c)&&!isFinder(r,c,n)?1:0;return {n,d};}catch{return null;}})();
SHAPES.forEach((n,i)=>{const b=document.createElement('button');b.className='mode-pad';b.setAttribute('aria-label','Модули: '+n);b.title=n;const c=document.createElement('canvas');c.width=142;c.height=142;b.append(c);b.onclick=()=>{state.shape=i;syncModes();syncStyle();changed();};$('modeTrack').append(b);});
function syncModeGeometry(){document.querySelectorAll('.mode-pad').forEach((b,i)=>{b.style.left='calc('+(20+i*91.5)+'*var(--u))';});$('modeTrack').style.width='calc('+(20+SHAPES.length*91.5+10)+'*var(--u))';}
function syncModes(){document.querySelectorAll('.mode-pad').forEach((b,i)=>{b.classList.toggle('active',i===state.shape);b.setAttribute('aria-pressed',i===state.shape);});$('modeDot').style.left='calc('+(20+state.shape*91.5+35.5)+'*var(--u))';
 $('eyeLabel').innerHTML='<small>Глаза</small> '+EYES[state.eyes];const act=document.querySelector('.mode-pad.active');if(act){const sc=$('modeScroll');const l=act.offsetLeft,r=l+act.offsetWidth;if(l<sc.scrollLeft+10||r>sc.scrollLeft+sc.clientWidth-10)sc.scrollTo({left:l-20*U,behavior:'smooth'});}}
function thumbs(){if(!SAMPLE)return;document.querySelectorAll('.mode-pad canvas').forEach((c,i)=>{const x=c.getContext('2d');x.fillStyle='#121214';x.fillRect(0,0,142,142);const ms=142/8.2,ox=71-12.5*ms,oy=71-12.5*ms;x.fillStyle='#d6d6da';x.fill(new Path2D(modulesD(SAMPLE.d,SAMPLE.n,ms,ox,oy,i,.65,i===1||i===6||i===3?.06:.04,7)));});}
$('modeScroll').addEventListener('wheel',e=>{const sc=$('modeScroll');if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&sc.scrollWidth>sc.clientWidth){sc.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
$('eyePrev').onclick=()=>{state.eyes=(state.eyes+EYES.length-1)%EYES.length;syncModes();changed();};
$('eyeNext').onclick=()=>{state.eyes=(state.eyes+1)%EYES.length;syncModes();changed();};
$('eyeLabel').onclick=$('eyeNext').onclick;

/* ---------- rows: chips, switches, sliders ---------- */
const ARR_L='<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',ARR_R='<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>';
function chipRow(parent,label,opts,get,set,id){const r=document.createElement('div');r.className='row';if(id)r.id=id;r.innerHTML='<span>'+label+'</span>';const ch=document.createElement('div');ch.className='chips';ch.setAttribute('role','group');ch.setAttribute('aria-label',label);
 opts.forEach(([v,t,title])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.v=v;if(title)b.title=title;b.onclick=()=>set(v);ch.append(b);});r.append(ch);parent.append(r);
 return ()=>ch.querySelectorAll('button').forEach(b=>{const on=String(get())===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});}
function switchRow(parent,label,get,set,reseed,id){const r=document.createElement('div');r.className='row';r.id=id;r.innerHTML='<span>'+label+'</span><div class="sw"><button class="a" aria-label="Предыдущий эффект">'+ARR_L+'</button><button class="l" title="Клик — новая композиция"></button><button class="a" aria-label="Следующий эффект">'+ARR_R+'</button></div>';const [p,l,n]=r.querySelectorAll('button');
 p.onclick=()=>{set((get()+EFFECTS.length-1)%EFFECTS.length);};n.onclick=()=>{set((get()+1)%EFFECTS.length);};l.onclick=reseed;parent.append(r);return ()=>{l.textContent=EFFECTS[get()];};}
function setFill(el){el.style.setProperty('--fill',((el.value-el.min)/(el.max-el.min)*100)+'%');}
function sliderRow(parent,k){const [n,a,b,fm]=RANGES[k];const r=document.createElement('label');r.className='row sl';r.id='r-'+k;r.innerHTML='<span>'+n+'</span><input type="range" min="'+a+'" max="'+b+'" step="1" aria-label="'+n+'"><span></span>';const i=r.querySelector('input'),v=r.querySelector('span:last-child');
 i.oninput=()=>{state[k]=+i.value;setFill(i);v.textContent=fm?fm(state[k]):state[k];changed();};parent.append(r);return ()=>{i.value=state[k];setFill(i);v.textContent=fm?fm(state[k]):state[k];};}
const syncers=[];const S=fn=>syncers.push(fn);
const off=(id,v)=>{const e=$(id);e.classList.toggle('off',!!v);e.querySelectorAll('input,button').forEach(x=>x.tabIndex=v?-1:0);};

/* fill pad (tab «Цвет») and form pad (tab «Форма») */
(()=>{ const q=$('formPad');['round','gap','margin'].forEach(k=>S(sliderRow(q,k)));
 S(chipRow(q,'Коррекция',[['L','L','Восстанавливает 7% — самый компактный код'],['M','M','Восстанавливает 15%'],['Q','Q','Восстанавливает 25%'],['H','H','Восстанавливает 30% — лучше всего для логотипа']],()=>state.ec,v=>{state.ec=v;syncStyle();changed();}));
 const n=document.createElement('p');n.className='note';n.innerHTML='Чем выше коррекция, тем больше кода можно закрыть логотипом — но тем плотнее узор.';q.append(n);})();
/* background pad */
(()=>{const p=$('bgPad');
 S(chipRow(p,'Фон',[['color','Цвет','Сплошной фон'],['none','Нет','Прозрачный фон']],()=>state.bg,v=>{state.bg=v;syncStyle();placePreview();changed();}));
 S(sliderRow(p,'plate'));
 const n=document.createElement('p');n.className='note';n.innerHTML='<b>Подложка</b> — плашка цвета фона под кодом, когда фон прозрачный.';p.append(n);})();
/* logo pad */
(()=>{const p=$('logoPad');
 S(chipRow(p,'Логотип',[['none','Нет'],['brand','Колея','Логотип бренда'],['text','Буквы','До трёх букв'],['file','Файл','Свой логотип: PNG, JPG, SVG']],()=>state.logo,v=>{if(v==='file'&&!state.logoImg){$('fileIn').click();return;}setLogo(v);}));
 S(sliderRow(p,'logoSize'));
 const rt=document.createElement('label');rt.className='row';rt.id='r-ltext';rt.innerHTML='<span>Буквы</span><input class="fld" maxlength="3" aria-label="Буквы логотипа">';const ti=rt.querySelector('input');ti.addEventListener('input',()=>{state.logoText=ti.value;changed();});ti.addEventListener('keydown',e=>e.stopPropagation());p.append(rt);
 const rf=document.createElement('div');rf.className='row';rf.id='r-lfile';rf.innerHTML='<span>Файл</span><button class="file-btn" type="button"></button>';const fb=rf.querySelector('button');fb.onclick=()=>$('fileIn').click();p.append(rf);
 S(()=>{ti.value=state.logoText;fb.textContent=state.logoName?state.logoName:'Выбрать файл…';fb.title='Заменить логотип';rt.hidden=state.logo!=='text';rf.hidden=state.logo!=='file';});})();
function setLogo(v){const was=state.logo;state.logo=v;if(v!=='none'&&was==='none'&&(state.ec==='L'||state.ec==='M')){state.ec='H';toast('Коррекция H — так логотип не помешает считыванию');}syncStyle();changed();}
$('fileIn').addEventListener('change',async()=>{const file=$('fileIn').files[0];$('fileIn').value='';if(!file)return;if(file.size>8e6){toast('Файл больше 8 МБ');return;}
 try{const url=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});const im=new Image();await new Promise((res,rej)=>{im.onload=res;im.onerror=()=>rej(Error('Не удалось открыть картинку'));im.src=url;});
  let src=url;const mx=512,w=im.naturalWidth||mx,h=im.naturalHeight||mx;if(!/svg/.test(file.type)||url.length>300000){const k=Math.min(1,mx/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);src=c.toDataURL('image/png');}
  state.logoImg=src;state.logoName=file.name;setLogo('file');}catch(e){toast(e.message||'Не удалось открыть картинку');}});

/* export size (tab «Фон и экспорт»); the caption block was removed at the owner's request */
(()=>{ const o=$('outPad');S(chipRow(o,'PNG',[['1024','1024'],['2048','2048'],['4096','4096']],()=>state.out,v=>{state.out=+v;syncStyle();save();}));
 const n2=document.createElement('p');n2.className='note';n2.innerHTML='Ширина PNG в пикселях. <b>SVG</b> — полностью векторный, 1000 px по ширине.';o.append(n2);})();

function syncStyle(){syncers.forEach(fn=>fn());const sh=state.shape;
 off('r-round',![0,2,4,5].includes(sh));off('r-gap',sh===2);
 off('r-plate',state.bg==='color'||state.cap==='frame');off('r-logoSize',state.logo==='none');
 renderColors();renderPresets();}

/* ---------- colours (brand palette picker from Gradient Studio) ---------- */
function renderColors(){const p=$('colors');p.innerHTML='';
 {const b=document.createElement('button');b.className='color-pad';b.style.left='calc(19.5*var(--u))';b.style.background=state.colors[0];b.title='Модули: '+state.colors[0];b.setAttribute('aria-label','Цвет модулей: '+state.colors[0]);
  b.onclick=()=>openPicker(b,v=>{state.colors[0]=v;b.style.background=v;b.title='Модули: '+v;changed();renderPresets();},state.colors[0]);p.append(b);}
 const e=document.createElement('button');e.className='color-pad eye'+(state.eye?'':' auto');e.style.left='calc(63.5*var(--u))';if(state.eye){e.style.background=state.eye;e.style.setProperty('--ring',lum(state.eye)>.5?'#0e0e0f':'#ffffff');}e.title='Глаза: '+(state.eye||'как модули');e.setAttribute('aria-label','Цвет глаз: '+(state.eye||'как модули'));
 e.onclick=()=>openPicker(e,v=>{state.eye=v;renderColors();changed();renderPresets();},state.eye||state.colors[0],{extra:[['Как модули',()=>{state.eye='';renderColors();changed();renderPresets();}]]});p.append(e);
 const t=document.createElement('div');t.className='theme-toggle'+(state.theme==='dark'?' dark':'');t.setAttribute('role','button');t.tabIndex=0;t.title='Светлый или тёмный фон; кружок — свой цвет фона';t.setAttribute('aria-label','Фон: '+(state.theme==='dark'?'тёмный':'светлый')+'. Кружок — цвет фона');
 const k=document.createElement('button');k.className='theme-knob';k.style.background=state.background;k.title='Цвет фона и подложки: '+state.background;k.setAttribute('aria-label','Цвет фона: '+state.background);t.append(k);
 t.onclick=ev=>{if(ev.target===k){openPicker(k,v=>{state.background=v;k.style.background=v;changed();renderPresets();},state.background);return;}
  state.theme=state.theme==='dark'?'light':'dark';state.background=state.theme==='dark'?'#040723':'#FFFFFF';
  if(contrast(state.colors[0],state.background)<3){state.colors=state.theme==='dark'?['#FFFFFF','#FFFFFF','#FFFFFF']:['#000000','#000000','#000000'];if(state.eye&&contrast(state.eye,state.background)<2.5)state.eye=state.theme==='dark'?'#FF7836':'#F4560F';toast('Цвета модулей подстроены под фон');}
  syncStyle();changed();};
 t.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();t.click();}};p.append(t);}
function shades(h){const [L,C,H]=hex2lch(h);if(h==='#FFFFFF')return ['#C9CBD3','#DCDEE5','#ECEDF1','#F6F6F9','#FFFFFF'];if(h==='#000000')return ['#000000','#0B0B0D','#151518','#202024','#2B2B30'];return [-.14,-.07,0,.07,.14].map(d=>d===0?h:oklch(Math.max(.04,Math.min(.97,L+d)),C*(d>0?.92:1),H));}
let pickerEl=null;function closePicker(){if(pickerEl){pickerEl.remove();pickerEl=null;}}
/* palette popover, like the original Fonner picker: a square (white -> colour, down to black) + a strip of hues.
   The strip is built from the brand colours only (orange -> blue through their blend), so every pick is a brand mix. */
const STRIP=(()=>{const stops=['#FF7836','#F4560F','#152DA9','#091A68'].map(hex2lch);const N=96,out=[];for(let k=0;k<N;k++){const p=k/(N-1)*(stops.length-1),a=Math.min(stops.length-2,Math.floor(p)),f=p-a,A=stops[a],B=stops[a+1];let dh=((B[2]-A[2]+540)%360)-180;out.push(oklch(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,(A[2]+dh*f+360)%360));}return out;})();
const rgb255=h=>{const n=parseInt(h.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];};
const toHex=v=>'#'+v.map(x=>Math.round(Math.max(0,Math.min(1,x))*255).toString(16).padStart(2,'0')).join('').toUpperCase();
function sqColor(i,x,y){const c=rgb255(STRIP[i]);return toHex(c.map(ch=>(1-y)*((1-x)+ch*x)));}
function locate(h){const B=rgb255(h);let best=null;STRIP.forEach((sc,i)=>{const C=rgb255(sc);const ww=3,wc=C[0]+C[1]+C[2],cc=C[0]*C[0]+C[1]*C[1]+C[2]*C[2],wb=B[0]+B[1]+B[2],cb=C[0]*B[0]+C[1]*B[1]+C[2]*B[2];const det=ww*cc-wc*wc;let t=0,v=0;if(Math.abs(det)>1e-9){t=(wb*cc-wc*cb)/det;v=(ww*cb-wc*wb)/det;}t=Math.max(0,t);v=Math.max(0,v);if(t+v>1){const k=t+v;t/=k;v/=k;}let e=0;for(let q=0;q<3;q++){const d=B[q]-t-v*C[q];e+=d*d;}if(!best||e<best.e)best={e,i,t,v};});const u=best.t+best.v;return {i:best.i,x:u>1e-6?best.v/u:.5,y:1-u};}
function openPicker(anchor,onPick,current,opt={}){closePicker();closeSaved();const cur0=(hex(current||'')||'#FFFFFF');let {i:si,x:px,y:py}=locate(cur0);let cur=cur0;const p=document.createElement('div');p.className='picker';p.setAttribute('role','dialog');p.setAttribute('aria-label','Палитра');
 p.innerHTML='<div class="pk-sq" tabindex="0" aria-label="Цвет: светлота и насыщенность"><i></i></div><div class="pk-hue" tabindex="0" aria-label="Оттенок из фирменных цветов"><i></i></div><div class="pk-foot"><span class="pk-cur"></span><span class="pk-hexl">Hex</span><output class="pk-hex"></output></div><div class="pk-brand" aria-label="Фирменные цвета"></div>';
 const sq=p.querySelector('.pk-sq'),hu=p.querySelector('.pk-hue'),hx=p.querySelector('.pk-hex'),cw=p.querySelector('.pk-cur'),br=p.querySelector('.pk-brand');
 hu.style.background='linear-gradient(90deg,'+STRIP.join(',')+')';
 const paint=()=>{cur=sqColor(si,px,py);sq.style.background='linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,'+STRIP[si]+')';const m=sq.firstChild;m.style.left=px*100+'%';m.style.top=py*100+'%';m.style.background=cur;const hm=hu.firstChild;hm.style.left=si/(STRIP.length-1)*100+'%';hm.style.background=STRIP[si];cw.style.background=cur;hx.textContent=cur.slice(1);br.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===cur));};
 const drag=(el,fn)=>el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);const mv=ev=>{const r=el.getBoundingClientRect();fn(Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height)));paint();onPick(cur);};mv(e);el.onpointermove=mv;el.onpointerup=()=>{el.onpointermove=null;};});
 drag(sq,(x,y)=>{px=x;py=y;});drag(hu,x=>{si=Math.round(x*(STRIP.length-1));});
 sq.onkeydown=e=>{const d={ArrowLeft:[-.03,0],ArrowRight:[.03,0],ArrowUp:[0,-.03],ArrowDown:[0,.03]}[e.key];if(d){e.preventDefault();px=Math.max(0,Math.min(1,px+d[0]));py=Math.max(0,Math.min(1,py+d[1]));paint();onPick(cur);}};
 hu.onkeydown=e=>{const d={ArrowLeft:-2,ArrowRight:2}[e.key];if(d){e.preventDefault();si=Math.max(0,Math.min(STRIP.length-1,si+d));paint();onPick(cur);}};
 BRAND.forEach(b=>{const c=document.createElement('button');c.dataset.c=b.c;c.style.background=b.c;c.title=b.n+' '+b.c;c.setAttribute('aria-label',b.n+' '+b.c);c.onclick=()=>{({i:si,x:px,y:py}=locate(b.c));paint();cur=b.c;hx.textContent=b.c.slice(1);br.querySelectorAll('button').forEach(q=>q.classList.toggle('on',q===c));onPick(b.c);};br.append(c);});
 if(opt.extra){const ex=document.createElement('div');ex.className='pk-extra';opt.extra.forEach(([t,fn])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{closePicker();fn();};ex.append(b);});p.append(ex);}
 document.body.append(p);pickerEl=p;paint();const r=anchor.getBoundingClientRect();const w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';p.style.top=(r.bottom+8+h>innerHeight?Math.max(8,r.top-h-8):r.bottom+8)+'px';setTimeout(()=>document.addEventListener('pointerdown',function f(e){if(!pickerEl){document.removeEventListener('pointerdown',f);return;}if(!pickerEl.contains(e.target)&&!anchor.contains(e.target)){closePicker();document.removeEventListener('pointerdown',f);}}),0);}

/* ---------- presets ---------- */
let PRESETS=[
 {c:['#000000','#000000','#000000'],e:'',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#091A68','#091A68','#091A68'],e:'#F4560F',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#040723','#040723','#040723'],e:'#F4560F',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#152DA9','#152DA9','#152DA9'],e:'',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#F4560F','#F4560F','#F4560F'],e:'#091A68',b:'#FFFFFF',f:'solid',g:'color'},
 {c:['#091A68','#091A68','#091A68'],e:'#FF7836',b:'#F6F6F9',f:'solid',g:'color'},
 {c:['#FFFFFF','#FFFFFF','#FFFFFF'],e:'#FF7836',b:'#040723',f:'solid',g:'color'},
 {c:['#FFFFFF','#FFFFFF','#FFFFFF'],e:'',b:'#091A68',f:'solid',g:'color'},
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function newPresets(){const fam=BRAND.flatMap(b=>shades(b.c).map(c=>c.toUpperCase()));const out=[];let guard=0;
 while(out.length<8&&guard++<600){const b=pick(['#FFFFFF','#FFFFFF','#FFFFFF','#F6F6F9','#040723','#091A68']);const cands=fam.filter(c=>contrast(c,b)>=3.6);if(!cands.length)continue;const m=pick(cands),c=[m,m,m];
  const eyes=['',...['#F4560F','#FF7836','#152DA9','#091A68','#040723','#FFFFFF'].filter(x=>contrast(x,b)>=3&&!c.includes(x))];out.push({c,e:pick(eyes),b,f:'solid',g:'color'});}return out;}
const presetOn=p=>p.b===state.background&&p.e===state.eye&&p.f===state.fill&&p.g===state.bg&&p.c.every((c,i)=>c===state.colors[i]);
function renderPresets(){const P=$('presets');P.innerHTML='';PRESETS.forEach((p,n)=>{const b=document.createElement('button');b.className='preset'+(presetOn(p)?' on':'');b.style.background=p.b;b.setAttribute('aria-label','Палитра '+(n+1));b.title='Палитра '+(n+1);
  [p.c[0],p.e||p.c[0]].forEach(c=>{const i=document.createElement('i');i.style.background=c;b.append(i);});
  b.onclick=()=>{state.colors=[...p.c];state.eye=p.e;state.background=p.b;state.fill=p.f;state.bg=p.g;state.theme=lum(p.b)<.2?'dark':'light';syncStyle();placePreview();changed();};P.append(b);});
 const r=document.createElement('button');r.className='preset-refresh';r.title='Обновить варианты';r.setAttribute('aria-label','Обновить варианты палитр');r.innerHTML='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>';r.onclick=()=>{PRESETS=newPresets();renderPresets();};P.append(r);}

/* ---------- saved: personal collection (db) or this browser ---------- */
const cap={db:null,uid:null,downloads:null};const LSH='qr-studio-v1-saved',KIND='qr-studio-v1';let saved=[],remote=false;
const col=()=>cap.db&&cap.uid?cap.db.collection('data/users/'+cap.uid):null;
function loadLocal(){try{saved=JSON.parse(localStorage.getItem(LSH)||'[]').map(e=>({...e,state:valid(e.state)})).filter(e=>e.state);}catch{saved=[];}}
function saveLocal(){try{localStorage.setItem(LSH,JSON.stringify(saved.slice(0,100)));}catch{toast('В браузере не хватило места для избранного');}}
async function loadRemote(){const r=col();if(!r)return;try{const snap=await Promise.race([r.orderBy('createdAt','desc').limit(200).get(),new Promise((_,j)=>setTimeout(()=>j(0),10000))]);const list=snap.docs.map(d=>({id:d.id,...d.data()})).filter(e=>e.kind===KIND).map(e=>({id:e.id,state:valid(e.state),createdAt:e.createdAt})).filter(e=>e.state);remote=true;if(list.length||!saved.length)saved=list;}catch{}syncCount();}
function syncCount(){$('savedCount').hidden=!saved.length;$('savedCount').textContent=saved.length;try{updateLike();}catch{}}
async function addSaved(){const st=valid(state);const e={id:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),state:st,createdAt:Date.now()};saved.unshift(e);const drop=saved.splice(100);syncCount();const r=col();
 if(r&&remote){try{await r.doc(e.id).set({kind:KIND,state:st,createdAt:e.createdAt});drop.forEach(d=>r.doc(d.id).delete().catch(()=>{}));return true;}catch{saved.shift();syncCount();return false;}}saveLocal();return true;}
async function delSaved(id){saved=saved.filter(e=>e.id!==id);syncCount();const r=col();if(r&&remote){try{await r.doc(id).delete();}catch{}}else saveLocal();}
function thumb(s){const Q=buildQR(s);if(Q.err)return '';const c=document.createElement('canvas');c.width=220;c.height=Math.round(220*ratio(s));drawCard(c.getContext('2d'),s,Q,220);return c.toDataURL('image/png');}
let savedEl=null;function closeSaved(){if(savedEl){savedEl.remove();savedEl=null;}}
function openSaved(){closeSaved();closePicker();const p=document.createElement('div');p.className='saved';p.setAttribute('role','dialog');p.setAttribute('aria-label','Сохранённые коды');
 p.innerHTML='<h4>Сохранённые <span>'+saved.length+'</span></h4><p class="note">'+(saved.length?(remote?'Личная коллекция: доступна с любого устройства.':'Хранятся в этом браузере.')+' Клик — восстановить.':'Пока пусто. Сердечко сохраняет текущий код.')+'</p><div class="grid"></div>';const g=p.querySelector('.grid');
 saved.slice(0,40).forEach(e=>{const it=document.createElement('div');it.className='item';const b=document.createElement('button');b.className='img';b.setAttribute('aria-label','Восстановить код');const im=document.createElement('img');im.alt='';im.src=thumb(e.state);b.append(im);
  b.onclick=()=>{state=structuredClone(e.state);syncAll();changed();closeSaved();toast('Восстановлено');};const x=document.createElement('button');x.className='x';x.textContent='×';x.setAttribute('aria-label','Удалить');x.onclick=()=>{delSaved(e.id);it.remove();p.querySelector('h4 span').textContent=saved.length;updateLike();};it.append(b,x);g.append(it);});
 document.body.append(p);savedEl=p;const r=$('favs').getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.right-p.offsetWidth))+'px';p.style.top=Math.max(8,Math.min(innerHeight-p.offsetHeight-8,r.bottom+10))+'px';
 setTimeout(()=>document.addEventListener('pointerdown',function fn(e){if(savedEl&&!savedEl.contains(e.target)&&!$('favs').contains(e.target))closeSaved();document.removeEventListener('pointerdown',fn);}),0);}
const likeKey=()=>JSON.stringify(valid(state));
const likedEntry=()=>{const k=likeKey();return saved.find(e=>JSON.stringify(e.state)===k);};
function updateLike(){const on=!!likedEntry();$('heart').classList.toggle('liked',on);$('heart').setAttribute('aria-pressed',on);$('heart').setAttribute('aria-label',on?'Убрать из избранного':'Добавить в избранное');}
$('heart').onclick=async()=>{const ex=likedEntry();if(ex){await delSaved(ex.id);updateLike();if(savedEl)openSaved();toast('Убрано из избранного');return;}const ok=await addSaved();updateLike();if(savedEl)openSaved();toast(ok?(remote?'Добавлено в избранное':'Добавлено в избранное (в этом браузере)'):'Не удалось сохранить');};
$('favs').onclick=()=>{if(savedEl){closeSaved();return;}openSaved();};

/* ---------- export ---------- */
/* file name: always «koleya.link YYYY-MM-DD.ext» (owner's choice), e.g. «koleya.link 2026-12-03.png» */
function fname(ext){const d=new Date(),z=n=>String(n).padStart(2,'0');return 'koleya.link '+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'.'+ext;}
async function download(blob,name){if(cap.downloads){try{await cap.downloads.save({filename:name,data:blob});return true;}catch(e){const c=e&&e.code;if(c==='declined'){toast('Сохранение отменено');return false;}if(c==='rate_limited'){toast('Подождите пару секунд');return false;}}}
 if(window.claude){toast('Это окно не умеет сохранять файлы. Откройте страницу на claude.ai в браузере.');return false;}
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return true;}
const yieldF=()=>new Promise(r=>setTimeout(r,0));
let exporting=false;
$('exPNG').onclick=async()=>{if(exporting)return;const Q=buildQR(state);if(Q.err){toast(Q.err);return;}exporting=true;$('exPNG').disabled=true;try{await fontsReady;await yieldF();const W=state.out,c=document.createElement('canvas');c.width=W;c.height=Math.round(W*ratio(state));drawCard(c.getContext('2d'),state,Q,W);
 const b=await new Promise(res=>c.toBlob(res,'image/png'));if(!b)throw Error('Не удалось закодировать картинку');if(await download(b,fname('png')))toast('PNG готов — '+c.width+' × '+c.height);}catch(e){toast(e.message||'Ошибка экспорта');}finally{exporting=false;$('exPNG').disabled=false;}};
$('exSVG').onclick=async()=>{const Q=buildQR(state);if(Q.err){toast(Q.err);return;}try{const svg=buildSVG(state,Q,1000);if(await download(new Blob([svg],{type:'image/svg+xml'}),fname('svg')))toast(state.fill==='effect'||state.bg==='grad'?'SVG готов: модули векторные, градиент эффекта — картинкой внутри':'SVG готов — полностью векторный');}catch(e){toast(e.message||'Ошибка экспорта');}};

/* ---------- settings panel ---------- */
let uiTab=0;try{uiTab=clampN(Number(localStorage.getItem(LS+'-tab'))||0,0,2);}catch{}
function setTab(t){uiTab=t;document.querySelectorAll('#tabs button').forEach(b=>{const on=+b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});document.querySelectorAll('.pane').forEach(p=>p.hidden=+p.dataset.p!==t);try{localStorage.setItem(LS+'-tab',t);}catch{}if(t===0)syncModes();}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>setTab(+b.dataset.t));
$('tabs').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();const t=(uiTab+d+3)%3;setTab(t);$('tabs').children[t].focus();}});
const isOpen=()=>document.body.classList.contains('open');
function setOpen(o){document.body.classList.toggle('open',o);$('tune').setAttribute('aria-expanded',o);$('tunePanel').inert=!o;$('qbox').title=o?'Свернуть настройки':'Настроить QR-код';$('tune').firstChild.textContent=o&&MOB.matches?'Готово':'Настроить QR-код';closePicker();closeSaved();if(o)setTimeout(syncModes,60);if(MOB.matches){placePreview();/* phone: the card turns into a sticky strip; bring it to the top when opening, back to the start when closing */requestAnimationFrame(()=>{const y=o?$('card').getBoundingClientRect().top+scrollY-8:0;scrollTo({top:Math.max(0,y),behavior:'smooth'});});}}
$('tune').onclick=()=>setOpen(!isOpen());$('qbox').onclick=()=>setOpen(!isOpen());
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(pickerEl||savedEl){closePicker();closeSaved();}else if(isOpen())setOpen(false);});

/* ---------- start ---------- */
function syncAll(){$('url').value=state.data.url;syncBar();syncLink();syncModes();syncStyle();placePreview();}
const fontsReady=document.fonts?Promise.race([document.fonts.load("600 40px 'Medeo Sans Display'"),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
layout();setTab(uiTab);setOpen(false);syncAll();thumbs();loadLocal();syncCount();fontsReady.then(()=>{dirty=true;schedule();});
(async()=>{if(!window.claude||!claude.use)return;const use=n=>claude.use(n).catch(()=>null);const [db,user,downloads]=await Promise.all([use('db'),use('user'),use('downloads')]);cap.downloads=downloads;if(db&&user&&user.id){try{cap.uid=await user.id();}catch{}if(cap.uid){cap.db=db;await loadRemote();}}})();
/* ---------- intro: the logo grows out of a blinking dot matrix (first «Колея», then «Линкер» below it); final frame = the supplied SVG ---------- */
const INTRO_A=["M884.189 526.722C880.739 525.435 877.765 523.597 875.266 521.209C872.764 518.82 870.814 516 869.413 512.739C868.009 509.481 867.309 505.843 867.309 501.826C867.309 497.809 868.027 494.134 869.468 490.799C870.906 487.464 872.878 484.644 875.38 482.33C877.882 480.019 880.853 478.22 884.303 476.93C887.749 475.644 891.482 474.999 895.5 474.999C899.517 474.999 903.361 475.644 906.811 476.93C910.257 478.22 913.213 480.056 915.678 482.444C918.14 484.832 920.071 487.655 921.475 490.913C922.876 494.171 923.579 497.809 923.579 501.826C923.579 505.843 922.857 509.614 921.42 512.909C919.979 516.207 918.01 519.03 915.508 521.378C913.006 523.729 910.053 525.528 906.641 526.778C903.231 528.027 899.517 528.653 895.5 528.653C891.482 528.653 887.638 528.009 884.189 526.719V526.722ZM901.01 515.639C902.639 514.921 904.04 513.896 905.215 512.569C906.388 511.246 907.279 509.669 907.887 507.852C908.492 506.032 908.797 504.026 908.797 501.826C908.797 499.626 908.495 497.754 907.887 495.973C907.279 494.193 906.409 492.62 905.271 491.256C904.136 489.892 902.75 488.852 901.121 488.13C899.489 487.411 897.616 487.05 895.493 487.05C893.371 487.05 891.495 487.43 889.866 488.186C888.237 488.945 886.833 489.988 885.66 491.311C884.485 492.638 883.596 494.208 882.988 496.029C882.381 497.849 882.078 499.781 882.078 501.826C882.078 503.872 882.381 505.803 882.988 507.624C883.593 509.444 884.466 511.033 885.602 512.397C886.74 513.76 888.141 514.822 889.807 515.581C891.473 516.34 893.368 516.719 895.49 516.719C897.613 516.719 899.375 516.361 901.004 515.639H901.01Z", "M1050.64 502.169C1050.64 498.368 1050.06 494.829 1048.87 491.53C1047.7 488.235 1046.01 485.36 1043.82 482.891C1041.63 480.439 1038.91 478.507 1035.68 477.094C1032.47 475.696 1028.82 474.999 1024.72 474.999C1020.94 474.999 1017.35 475.632 1013.97 476.93C1010.61 478.214 1007.67 480.031 1005.17 482.388C1002.67 484.727 1000.7 487.603 999.257 490.963C997.813 494.341 997.098 498.108 997.098 502.283C997.098 506.214 997.795 509.802 999.193 513.017C1000.61 516.247 1002.54 519.024 1004.99 521.381C1007.46 523.72 1010.43 525.522 1013.92 526.771C1017.41 528.021 1021.23 528.657 1025.4 528.657C1030.4 528.657 1034.97 527.78 1039.09 526.043C1043.03 524.374 1046.32 522.001 1048.99 518.907C1049.22 518.641 1049.18 518.24 1048.93 518.006L1042.04 511.712C1041.77 511.471 1041.37 511.483 1041.13 511.746C1039.46 513.557 1037.41 514.942 1035 515.926C1032.39 516.982 1029.58 517.518 1026.54 517.518C1024.19 517.518 1022.03 517.161 1020.07 516.429C1018.1 515.713 1016.41 514.677 1015 513.31C1013.6 511.946 1012.53 510.274 1011.77 508.309C1011.48 507.553 1011.25 506.757 1011.06 505.917C1010.97 505.51 1011.28 505.125 1011.7 505.125H1050C1050.36 505.125 1050.65 504.834 1050.65 504.474V502.169H1050.64ZM1012.08 496.597C1011.64 496.597 1011.32 496.168 1011.45 495.748C1011.52 495.551 1011.58 495.356 1011.65 495.165C1012.33 493.314 1013.24 491.737 1014.38 490.457C1015.51 489.158 1016.92 488.167 1018.63 487.436C1020.34 486.72 1022.19 486.366 1024.15 486.366C1026.12 486.366 1028.02 486.689 1029.61 487.325C1031.2 487.976 1032.56 488.852 1033.7 489.938C1034.83 491.043 1035.71 492.342 1036.31 493.869C1036.57 494.502 1036.77 495.15 1036.91 495.816C1036.99 496.217 1036.68 496.597 1036.27 496.597H1012.07H1012.08Z", "M956.648 477.128C958.986 482.144 958.986 487.939 956.648 492.956L952.362 502.144L944.386 519.249L940.588 527.394C940.474 527.641 940.224 527.799 939.953 527.799H924.276C923.764 527.799 923.424 527.265 923.64 526.802L927.161 519.249L935.136 502.144L939.422 492.956L943.115 485.042L947.213 476.255C947.327 476.008 947.577 475.85 947.848 475.85H955.611C955.882 475.85 956.132 476.008 956.246 476.255L956.654 477.128H956.648Z", "M996.432 527.802H980.712C980.447 527.802 980.206 527.648 980.095 527.407L976.291 519.249L968.315 502.144L964.032 492.956L960.475 485.329C960.389 485.147 960.389 484.934 960.475 484.752L964.443 476.243C964.554 476.002 964.794 475.848 965.06 475.848H972.844C973.11 475.848 973.35 476.002 973.461 476.243L977.562 485.039L981.255 492.953L985.537 502.141L993.513 519.246L997.049 526.827C997.259 527.281 996.929 527.799 996.432 527.799V527.802Z", "M865.94 526.077V527.175C865.94 527.521 865.659 527.802 865.314 527.802H850.578C850.374 527.802 850.183 527.703 850.066 527.536L834.867 506.013C834.75 505.846 834.559 505.748 834.355 505.748H826.509C826.265 505.748 826.043 505.889 825.941 506.109L819.817 519.249L816.019 527.398C815.905 527.644 815.655 527.802 815.383 527.802H799.703C799.188 527.802 798.849 527.268 799.068 526.805L802.588 519.249L808.882 505.748L810.564 502.144L814.849 492.956L815.352 491.879L818.542 485.042L822.637 476.255C822.754 476.008 823.001 475.85 823.272 475.85H830.637C831.152 475.85 831.621 476.15 831.84 476.616L832.078 477.128C834.417 482.144 834.414 487.939 832.078 492.956L831.566 494.057C831.371 494.474 831.677 494.949 832.134 494.949H834.602C834.815 494.949 835.012 494.841 835.126 494.665L847.224 476.134C847.341 475.958 847.539 475.85 847.749 475.85H861.448C861.793 475.85 862.074 476.131 862.074 476.477V477.584C862.074 477.714 862.034 477.84 861.957 477.948L846.875 499.126C846.718 499.345 846.721 499.642 846.882 499.861L865.82 525.704C865.9 525.812 865.94 525.941 865.94 526.074V526.077Z", "M1120.61 526.805L1117.09 519.249L1113.71 512.002L1109.11 502.144L1105.78 494.989L1104.83 492.956L1101.14 485.042L1097.04 476.255C1096.93 476.008 1096.68 475.85 1096.41 475.85H1083.27C1075.09 475.85 1069.03 477.378 1065.08 480.448C1061.14 483.517 1059.17 488.047 1059.17 494.039C1059.17 500.03 1061.14 504.513 1065.08 507.503C1065.86 508.08 1066.69 508.605 1067.59 509.074C1067.94 509.252 1068.05 509.697 1067.83 510.021L1057.35 525.701C1057.28 525.809 1057.24 525.935 1057.24 526.068V527.141C1057.24 527.506 1057.53 527.802 1057.9 527.802H1072.23C1072.45 527.802 1072.66 527.688 1072.78 527.499L1082.54 512.304C1082.66 512.116 1082.87 512.002 1083.1 512.002H1096.07C1096.32 512.002 1096.56 512.15 1096.67 512.381L1099.87 519.249L1103.67 527.398C1103.78 527.644 1104.03 527.802 1104.3 527.802H1119.98C1120.49 527.802 1120.83 527.268 1120.61 526.805H1120.61ZM1091.68 501.885H1083.84C1080.05 501.885 1077.38 501.314 1075.83 500.178C1074.27 499.04 1073.5 497.028 1073.5 494.153C1073.5 492.709 1073.7 491.521 1074.13 490.564C1074.53 489.623 1075.2 488.858 1076.11 488.291C1077.02 487.723 1078.14 487.331 1079.47 487.106C1080.79 486.877 1082.36 486.763 1084.18 486.763H1084.3C1084.55 486.763 1084.78 486.911 1084.9 487.143L1087.6 492.956L1091.68 501.706V501.885Z"];
const INTRO_B="M861.605 589.405H862.734C864.121 589.405 865.211 589.068 866.003 588.395C866.796 587.681 867.41 586.473 867.846 584.769C868.044 583.937 868.222 582.926 868.381 581.738C868.539 580.549 868.698 579.182 868.856 577.636L870.759 553.979H897.209V596.181H889.601V560.637H877.653L876.049 579.776C875.771 582.827 875.335 585.423 874.741 587.563C874.107 589.663 873.255 591.347 872.185 592.615C871.155 593.883 869.887 594.794 868.381 595.349C866.836 595.904 865.033 596.181 862.972 596.181H861.605V589.405ZM902.352 596.181V564.441H909.841V584.769L922.026 564.441H929.278V596.181H921.848V575.853L909.604 596.181H902.352ZM934.294 596.181V564.441H941.783V576.507H954.146V564.441H961.576V596.181H954.146V582.391H941.783V596.181H934.294ZM966.469 596.181V564.441H973.899V577.636H976.336L985.906 564.441H994.762L983.171 580.073L994.881 596.181H985.965L977.287 583.758H973.899V596.181H966.469ZM1009 596.895C1005.91 596.895 1003.22 596.221 1000.92 594.874C998.661 593.487 996.898 591.545 995.63 589.049C994.402 586.552 993.787 583.64 993.787 580.311C993.787 576.982 994.402 574.09 995.63 571.633C996.898 569.136 998.661 567.195 1000.92 565.808C1003.18 564.421 1005.81 563.727 1008.83 563.727C1011.8 563.727 1014.39 564.421 1016.61 565.808C1018.83 567.155 1020.55 569.097 1021.78 571.633C1023.01 574.129 1023.63 577.161 1023.63 580.727V582.391H1001.51C1001.63 585.244 1002.35 587.384 1003.65 588.811C1005 590.198 1006.8 590.891 1009.06 590.891C1010.77 590.891 1012.15 590.515 1013.22 589.762C1014.33 588.969 1015.11 587.88 1015.54 586.493L1023.15 586.968C1022.32 590.019 1020.63 592.437 1018.1 594.22C1015.6 596.003 1012.57 596.895 1009 596.895ZM1001.51 577.339H1015.84C1015.68 574.724 1014.97 572.802 1013.7 571.573C1012.47 570.305 1010.85 569.671 1008.83 569.671C1006.8 569.671 1005.16 570.325 1003.89 571.633C1002.62 572.94 1001.83 574.843 1001.51 577.339ZM1027.74 607.95V564.441H1034.88L1034.99 568.839C1035.75 567.492 1036.74 566.402 1037.97 565.57C1039.75 564.342 1041.83 563.727 1044.21 563.727C1047.18 563.727 1049.64 564.48 1051.58 565.986C1053.56 567.492 1055.05 569.493 1056.04 571.989C1057.07 574.486 1057.58 577.26 1057.58 580.311C1057.58 583.362 1057.07 586.136 1056.04 588.632C1055.05 591.129 1053.56 593.13 1051.58 594.636C1049.6 596.142 1047.12 596.895 1044.15 596.895C1042.6 596.895 1041.14 596.617 1039.75 596.062C1038.4 595.508 1037.25 594.715 1036.3 593.685C1035.87 593.249 1035.49 592.773 1035.17 592.258V607.95H1027.74ZM1042.54 590.832C1044.8 590.832 1046.59 589.901 1047.89 588.038C1049.2 586.176 1049.85 583.6 1049.85 580.311C1049.85 577.022 1049.2 574.446 1047.89 572.584C1046.59 570.721 1044.8 569.79 1042.54 569.79C1041 569.79 1039.67 570.186 1038.56 570.979C1037.49 571.771 1036.66 572.96 1036.06 574.545C1035.47 576.091 1035.17 578.013 1035.17 580.311C1035.17 582.609 1035.45 584.551 1036.01 586.136C1036.6 587.681 1037.45 588.85 1038.56 589.643C1039.67 590.435 1041 590.832 1042.54 590.832Z";
(function intro(){
 const el=$('intro');if(!el)return;
 const P=new URLSearchParams(location.search),q=P.get('introT'),dev=location.hostname==='localhost';
 if((dev&&q===null)||matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return;}
 const cv=$('introCv'),ctx=cv.getContext('2d');
 /* background: dot-matrix clusters that blink on and off along a grid (LED board), own tiny shader */
 const bgc=document.createElement('canvas');let g=null,prog,uR,uT,uS,uL;
 try{g=bgc.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});
  const mk=(t,src)=>{const sh=g.createShader(t);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));return sh;};
  prog=g.createProgram();g.attachShader(prog,mk(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
  g.attachShader(prog,mk(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform vec2 R;uniform float T,S,L;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 float pit=max(5.,R.y/46.);
 vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec2 c=floor(fc/pit),f=fract(fc/pit)-.5;
 vec2 B=vec2(6.,4.),bc=floor(c/B),lc=c-bc*B;
 float tt=T*S;
 float k=tt*(1.3+1.7*h(bc+7.7))+h(bc+3.1)*10.,st=floor(k),fr=fract(k);
 float on=step(.845,h(bc+st*vec2(1.37,2.91)));
 vec2 ctr=vec2(h(bc+st+.3),h(bc+st+.7))*(B-1.);
 vec2 rad=vec2(1.3+2.3*h(bc+st+1.9),.8+1.4*h(bc+st+2.3));
 float inb=step(length((lc-ctr)/rad),1.);
 float cell=step(.3,h(c+st*vec2(.73,1.91)));
 float env=smoothstep(0.,.06,fr)*smoothstep(1.,.85,fr);
 float flick=step(.1,h(c+floor(tt*14.)));
 float b=on*inb*cell*env*flick*(.6+.4*h(c+st+5.));
 b=max(b,step(.997,h(c+floor(tt*3.+h(c)*9.)*vec2(2.1,.7)))*.55);
 vec2 q=(fc-R*.5)/R.y;b*=mix(1.,smoothstep(.1,.24,length(q*vec2(.5,1.5))),L);
 float d=length(f),aa=1./pit;
 float dt=1.-smoothstep(.3-aa,.3+aa,d);
 vec3 col=vec3(b*dt);
 col+=(h(gl_FragCoord.xy+T*60.)-.5)*.02;
 gl_FragColor=vec4(clamp(col,0.,1.),1.);}`));
  g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error('link');
  g.useProgram(prog);const bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);const l=g.getAttribLocation(prog,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  uR=g.getUniformLocation(prog,'R');uT=g.getUniformLocation(prog,'T');uS=g.getUniformLocation(prog,'S');uL=g.getUniformLocation(prog,'L');
 }catch(e){g=null;}
 if(!g){el.remove();return;}
 const pa=INTRO_A.map(d=>new Path2D(d)),pb=new Path2D(INTRO_B);let CA,CB,W,H,dpr,cx,cy;
 function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const b0=Math.min(W/1920,H/1080),ls=(W<H?Math.max(b0,W*.5/322):b0)*dpr,/* portrait phone: the logo takes half the width */lx=(cv.width-1920*ls)/2,ly=(cv.height-1080*ls)/2;/* the logo sits in the 1920 × 1080 frame exactly as in the supplied SVG */cx=cv.width/2;cy=cv.height/2;const m={a:ls,b:0,c:0,d:ls,e:lx,f:ly};CA=new Path2D();pa.forEach(p=>CA.addPath(p,m));CB=new Path2D();CB.addPath(pb,m);bgc.width=cv.width;bgc.height=cv.height;g.viewport(0,0,bgc.width,bgc.height);}
 size();addEventListener('resize',size);
 const ease=x=>{x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3);},sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 const END=4.8;
 function frame(t){g.uniform2f(uR,bgc.width,bgc.height);g.uniform1f(uT,t+(+P.get('introOff')||0));g.uniform1f(uS,+(P.get('introSpd')||1));g.uniform1f(uL,P.get('introLogo')==='0'?0:ease((t-.9)/1));g.drawArrays(g.TRIANGLES,0,6);
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);
  const bg=sm(t/.5),dark=sm((t-3.3)/.8);
  ctx.save();ctx.globalAlpha=bg*(1-dark);ctx.drawImage(bgc,0,0,cv.width,cv.height);ctx.restore();
  if(P.get('introLogo')!=='0'){const la=ease((t-1.1)/1),lb=ease((t-2.1)/1),out=1;/* the logo stays: the last frame is the supplied SVG, then the whole intro fades out */
   for(const [path,p,dy] of [[CA,la,0],[CB,lb,10]]){if(p<=.001)continue;ctx.save();ctx.globalAlpha=p*out;try{ctx.filter='blur('+((1-p)*14*dpr).toFixed(1)+'px)';}catch{}ctx.translate(0,(1-p)*dy*dpr);ctx.fillStyle='#fff';ctx.fill(path);ctx.restore();}}}
 let start=null,done=false,T=q!==null?(+q||0):null;
 function finish(){if(done)return;done=true;el.classList.add('out');setTimeout(()=>{el.remove();g.getExtension('WEBGL_lose_context')?.loseContext();removeEventListener('resize',size);},900);}
 el.addEventListener('pointerdown',finish);addEventListener('keydown',finish,{once:true});
 function tick(now){if(done)return;if(T!==null){frame(T);return;}if(start===null)start=now;const t=(now-start)/1000;frame(t);if(t>=END){finish();return;}requestAnimationFrame(tick);}
 requestAnimationFrame(tick);
})();

if(location.hostname==='localhost')window.__q={state:()=>state,set:s=>{state=valid(s);syncAll();changed();},svg:()=>buildSVG(state,buildQR(state),1000),scan:()=>$('scanT').textContent+' | '+$('scanS').textContent};
})();
