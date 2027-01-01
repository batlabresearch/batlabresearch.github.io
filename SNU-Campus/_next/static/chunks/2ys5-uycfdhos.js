(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,99926,85080,41590,a=>{var b=a.i(88177),c=a.i(26687);let d=`
#define HALL_GLOW 8.
uniform vec4 uHallO, uHallA, uHallBox, uHallWin; uniform float uHallTop; uniform vec3 uHallLamp, uHallSky; uniform vec2 uHallMe; uniform sampler2D uHallMap;
vec3 hallTurn( vec3 v ) { return vec3( dot( vec2( v.x, - v.z ), uHallA.xy ), dot( vec2( v.x, - v.z ), uHallA.zw ), v.y ); }
vec3 hallSpot( vec3 p ) { return hallTurn( p - vec3( uHallO.x, uHallO.z, - uHallO.y ) ); }
bool inHall( vec3 q ) { return q.x > uHallBox.x - .2 && q.x < uHallBox.y + .2 && q.y > uHallBox.z - .4 && q.y < uHallBox.w + .02 && q.z > - .2 && q.z < uHallTop + .2; }
vec2 hallUv( vec2 st ) { return ( st - uHallBox.xz ) / ( uHallBox.yw - uHallBox.xz ); }
/** 벽의 (s, h)가 창이면 1. soft만큼 가장자리를 흐린다 */
float hallPane( vec2 at, float soft ) {
  float u = ( fract( ( at.x - uHallWin.z ) / uHallWin.w ) - .5 ) * uHallWin.w, w = .5 * uHallWin.w - .3;
  return ( 1. - smoothstep( w - soft, w + soft, abs( u ) ) ) * smoothstep( uHallWin.x - soft, uHallWin.x + soft, at.y ) * ( 1. - smoothstep( uHallWin.y - soft, uHallWin.y + soft, at.y ) );
}
/** 창으로 든 햇볕 */
float hallSun( vec3 q ) {
  vec3 l = hallTurn( uSunDir );
  if ( l.y < .03 ) return 0.;
  float k = ( uHallBox.w + .3 - q.y ) / l.y; vec2 low = texture2D( uHallMap, hallUv( q.xy ) ).rg;
  return hallPane( q.xz + l.xz * k, .01 + .006 * k ) * ( 1. - low.r * ( 1. - smoothstep( .55, .7, q.z ) ) );
}
vec3 hallLight( vec3 q, vec3 n ) {
  vec3 away = vec3( min( q.x - uHallBox.x, uHallBox.y - q.x ), min( q.y - uHallBox.z, uHallBox.w - q.y ), min( q.z, uHallTop - q.z ) );
  vec3 near = mix( vec3( 1. ), .62 + .38 * smoothstep( vec3( 0. ), vec3( 1.1 ), away ), 1. - abs( n ) );
  vec3 blocked = texture2D( uHallMap, hallUv( q.xy ) ).rgb;
  float under = blocked.r * ( 1. - smoothstep( .4, .72, q.z ) ), aside = blocked.g * ( 1. - smoothstep( .2, 2.1, q.z ) );
  float pool = textureLod( uHallMap, hallUv( q.xy + n.xy * .5 ), 5. ).b;
  vec3 light = uHallLamp * ( .66 + .28 * max( n.z, 0. ) + .12 * max( - n.z, 0. ) + 1.5 * pool * ( .4 + .6 * max( n.z, 0. ) ) );
  float deep = uHallBox.w - q.y;
  light += uHallSky * 2.4 * ( .12 + .7 * max( n.y, 0. ) + .32 * max( n.z, 0. ) + .22 * max( - n.z, 0. ) ) * exp( - deep * .19 );
  light *= near.x * near.y * near.z * ( 1. - .72 * under ) * ( 1. - .5 * aside );
  // 주인공이 디딘 자리의 그늘
  vec2 me = q.xy - uHallMe; light *= 1. - .5 * exp( - dot( me, me ) * 9. ) * max( n.z, 0. ) * ( 1. - smoothstep( .02, .2, q.z ) );
  return light;
}
/** r 쪽으로 보이는 방의 모습: 창, 천장의 등, 벽과 바닥 */
vec3 hallSeen( vec3 q, vec3 r, float rough ) {
  vec3 low = vec3( uHallBox.xz, 0. ), high = vec3( uHallBox.yw, uHallTop ), d = vec3( abs( r.x ) < 1e-4 ? 1e-4 : r.x, abs( r.y ) < 1e-4 ? 1e-4 : r.y, abs( r.z ) < 1e-4 ? 1e-4 : r.z );
  vec3 k = ( mix( low, high, step( vec3( 0. ), d ) ) - q ) / d; float far = max( min( k.x, min( k.y, k.z ) ), 0. ), soft = .02 + rough * rough * far;
  vec3 at = q + d * far, dim = uHallLamp * .3183;
  vec3 seen = dim * ( r.z > 0. && k.z <= far + 1e-3 ? .75 : k.z <= far + 1e-3 ? .22 : .5 );
  if ( k.y <= far + 1e-3 && r.y > 0. ) seen = mix( seen, uHallSky * .9, hallPane( at.xz, soft ) * ( 1. - smoothstep( .3, 1.4, soft ) * .7 ) );
  if ( k.z <= far + 1e-3 && r.z > 0. ) seen += uHallLamp * 2.4 * textureLod( uHallMap, hallUv( at.xy ), clamp( log2( soft * 16. ), 0., 6. ) ).b;
  return seen;
}
`,e={uSunDir:{value:new b.cE(0,1,0)},uOpen:{value:null},uOpenHalf:{value:1400},uTime:{value:0},uEye:{value:new b.cE},uRoom:{value:new b.cE(.16,.14,.4)},uPane:{value:new b.cE(.07,.09,.11)},uNight:{value:0},uStreet:{value:new b.cE},uBeamAt:{value:new b.$i},uBeamTo:{value:new b.cE(0,0,-1)},uLawn:{value:new b.$i},uOak:{value:new b.$i},uFallen:{value:new b.$i},uSnow:{value:0},uThru:{value:new b.cE(1.14,1.3,.62)},uHallO:{value:new b.$i},uHallA:{value:new b.$i(1,0,0,1)},uHallBox:{value:new b.$i},uHallWin:{value:new b.$i},uHallTop:{value:3},uHallLamp:{value:new b.cE},uHallSky:{value:new b.cE},uHallMe:{value:new b.wq},uHallMap:{value:null},uMatColor:{value:null},uMatRelief:{value:null},uMat:{value:[]},uMatRough:{value:[]}};function f(a){Object.assign(a.uniforms,e)}let g=!1;a.s(["A",0,f,"H",0,function(){if(g)return;g=!0;let a=c.Y,b=a.lights_fragment_begin,e=b.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),f=b.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )");if(e<0||f<0)throw Error("three.js의 조명 코드가 바뀌었습니다");a.lights_fragment_begin=`${b.slice(0,e)}
float sunlit = 1.;
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  getDirectionalLightInfo( directionalLights[ 0 ], directLight );
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
  if ( receiveShadow ) {
    #ifdef SHADOW_POINT
    vec4 k0 = directionalShadowMatrix[ 0 ] * vec4( SHADOW_POINT, 1. ), k1 = directionalShadowMatrix[ 1 ] * vec4( SHADOW_POINT, 1. ), k2 = directionalShadowMatrix[ 2 ] * vec4( SHADOW_POINT, 1. );
    #else
    vec4 k0 = vDirectionalShadowCoord[ 0 ], k1 = vDirectionalShadowCoord[ 1 ], k2 = vDirectionalShadowCoord[ 2 ];
    #endif
    vec3 c0 = k0.xyz / k0.w, c1 = k1.xyz / k1.w; vec2 c2 = k2.xy / k2.w;
    vec2 e0 = abs( c0.xy - .5 ), e1 = abs( c1.xy - .5 );
    float out0 = smoothstep( .4, .49, max( e0.x, e0.y ) ), out1 = smoothstep( .4, .49, max( e1.x, e1.y ) );
    DirectionalLightShadow s0 = directionalLightShadows[ 0 ], s1 = directionalLightShadows[ 1 ], s2 = directionalLightShadows[ 2 ];
    float a = out0 < 1. ? shadeNear( directionalShadowMap[ 0 ], s0.shadowMapSize, vec3( c0.xy, c0.z + s0.shadowBias ) ) : 1.;
    float b = out0 > 0. && out1 < 1. ? shadeFar( directionalShadowMap[ 1 ], s1.shadowMapSize, vec3( c1.xy, c1.z + s1.shadowBias ) ) : 1.;
    float c = out0 * out1 > 0. ? shadeFar( directionalShadowMap[ 2 ], s2.shadowMapSize, vec3( c2, k2.z / k2.w + s2.shadowBias ) ) : 1.;
    sunlit = mix( a, mix( b, c, out1 ), out0 );
  }
  #endif
  #ifndef OUTDOOR
  if ( uHallO.w > .5 ) { vec3 q_ = hallSpot( cameraPosition + vWorldRay ); if ( inHall( q_ ) ) sunlit = hallSun( q_ ); }
  #endif
  directLight.color *= sunlit;
  #ifdef SUN_SHADE
  directLight.color *= SUN_SHADE;
  #endif
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
${b.slice(f)}`,a.lights_fragment_maps=`${a.lights_fragment_maps}
#if defined( RE_IndirectDiffuse ) && defined( USE_ENVMAP )
  {
    vec3 worldN = transpose( mat3( viewMatrix ) ) * geometryNormal, worldP = cameraPosition + vWorldRay;
    float open_ = skyOpen( worldP, worldN );
    #ifdef LEAVES
    open_ = mix( open_, 1., .55 );
    #endif
    #ifdef INDOOR
    open_ *= INDOOR;
    #endif
    iblIrradiance *= mix( vec3( .27, .25, .21 ), vec3( 1. ), open_ );
    radiance *= mix( .3, 1., open_ );
    if ( uNight > 0. ) {
      vec3 lamps = lampsAt( worldP, worldN );
      #ifdef INDOOR
      lamps *= .25;
      #endif
      #ifdef CABIN_LIGHT
      lamps += vec3( 1., .95, .86 ) * CABIN_LIGHT * uNight;
      #endif
      #ifdef FLOOD
      float over = max( worldP.y - texture2D( uOpen, vec2( worldP.x, - worldP.z ) / ( 2. * uOpenHalf ) + .5 ).g, 0. );
      lamps += vec3( 1., .86, .66 ) * FLOOD * uNight * exp( - over * .07 ) * ( .3 + .7 * smoothstep( .6, - .5, worldN.y ) ) * smoothstep( .2, 1.6, over );
      #endif
      // 구름과 도시의 불빛이 밤에도 어디나 조금씩 비춘다
      lamps += vec3( .105, .125, .165 ) * uNight * mix( .5, 1., open_ ) * ( .7 + .3 * worldN.y );
      iblIrradiance += lamps;
    }
    #ifndef OUTDOOR
    if ( uHallO.w > .5 ) {
      vec3 q_ = hallSpot( worldP );
      if ( inHall( q_ ) ) {
        iblIrradiance = hallLight( q_, hallTurn( worldN ) );
        radiance = hallSeen( q_, hallTurn( transpose( mat3( viewMatrix ) ) * reflect( - geometryViewDir, geometryNormal ) ), material.roughness );
      }
    }
    #endif
  }
#endif`,a.lights_physical_fragment=`
#ifdef SNOW
  if ( uSnow > 0. ) {
    vec3 snowN = transpose( mat3( viewMatrix ) ) * normal, snowP = cameraPosition + vWorldRay;
    float lumps = snowGrain( snowP.xz * .55 ) * .6 + snowGrain( snowP.xz * 2.3 ) * .4;
    float lies = smoothstep( .52, .82, snowN.y + ( lumps - .5 ) * .22 );
    #ifndef SNOW_OPEN
    lies *= smoothstep( .2, .52, skyOpen( snowP, vec3( 0. ) ) + ( lumps - .5 ) * .25 );
    #endif
    lies *= clamp( SNOW, 0., 1. ) * uSnow;
    diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .80, .83, .88 ) * ( .9 + .1 * lumps ), lies );
    roughnessFactor = mix( roughnessFactor, .82, lies ); metalnessFactor *= 1. - lies;
  }
#endif
${a.lights_physical_fragment}`,a.fog_pars_vertex="varying vec3 vWorldRay;",a.fog_vertex="vWorldRay = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;",a.fog_pars_fragment=`varying vec3 vWorldRay;
#if defined( SHADOW_POINT ) && defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
// 화소마다 다른 점을 찍으면 가장자리에 점무늬가 생긴다. 하드웨어가 네 점씩 섞어 주는 값을 정해진 자리에서 읽어 매끈하게 만든다 (The Witness의 방법)
float shadeNear( sampler2DShadow m, vec2 size, vec3 c ) {
  if ( c.z > 1. ) return 1.;
  vec2 at = c.xy * size, base = floor( at + .5 ), f = at + .5 - base; base = ( base - .5 ) / size;
  vec3 wu = vec3( 4. - 3. * f.x, 7., 1. + 3. * f.x ), wv = vec3( 4. - 3. * f.y, 7., 1. + 3. * f.y );
  vec3 u = ( vec3( 3. - 2. * f.x, 3. + f.x, f.x ) / wu + vec3( - 2., 0., 2. ) ) / size.x, v = ( vec3( 3. - 2. * f.y, 3. + f.y, f.y ) / wv + vec3( - 2., 0., 2. ) ) / size.y;
  float s = 0.;
  for ( int j = 0; j < 3; j ++ ) s += wv[ j ] * ( wu.x * texture( m, vec3( base + vec2( u.x, v[ j ] ), c.z ) ) + wu.y * texture( m, vec3( base + vec2( u.y, v[ j ] ), c.z ) ) + wu.z * texture( m, vec3( base + vec2( u.z, v[ j ] ), c.z ) ) );
  return s / 144.;
}
float shadeFar( sampler2DShadow m, vec2 size, vec3 c ) {
  if ( c.z > 1. ) return 1.;
  vec2 at = c.xy * size, base = floor( at + .5 ), f = at + .5 - base; base = ( base - .5 ) / size;
  vec2 w0 = 3. - 2. * f, w1 = 1. + 2. * f, o0 = ( ( 2. - f ) / w0 - 1. ) / size, o1 = ( f / w1 + 1. ) / size;
  return ( w0.x * w0.y * texture( m, vec3( base + o0, c.z ) ) + w1.x * w0.y * texture( m, vec3( base + vec2( o1.x, o0.y ), c.z ) )
    + w0.x * w1.y * texture( m, vec3( base + vec2( o0.x, o1.y ), c.z ) ) + w1.x * w1.y * texture( m, vec3( base + o1, c.z ) ) ) / 16.;
}
#endif
uniform vec3 uSunDir, uStreet, uBeamTo; uniform vec4 uBeamAt; uniform sampler2D uOpen; uniform float uOpenHalf, uNight;
uniform float uSnow;
#ifndef OUTDOOR
${d}
#endif
float snowSeed( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
float snowGrain( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f *= f * ( 3. - 2. * f ); return mix( mix( snowSeed( i ), snowSeed( i + vec2( 1., 0. ) ), f.x ), mix( snowSeed( i + vec2( 0., 1. ) ), snowSeed( i + 1. ), f.x ), f.y ); }
float skyOpen( vec3 p, vec3 n ) {
  vec4 s = texture2D( uOpen, ( vec2( p.x, - p.z ) + vec2( n.x, - n.z ) * 3.5 ) / ( 2. * uOpenHalf ) + .5 );
  float up = clamp( ( p.y - s.g ) / max( s.b, 3. ), 0., 1. );
  return mix( s.r, 1., up * up * ( 3. - 2. * up ) );
}
// 밤에 가로등과 전조등이 비추는 빛
vec3 lampsAt( vec3 p, vec3 n ) {
  vec4 s = texture2D( uOpen, ( vec2( p.x, - p.z ) + vec2( n.x, - n.z ) * 1.6 ) / ( 2. * uOpenHalf ) + .5 );
  float high = p.y - s.g;
  vec3 c = uStreet * s.a * ( .32 + .68 * max( n.y, 0. ) ) * ( 1. - smoothstep( 4., 9.5, high ) ) * step( abs( p.x ), uOpenHalf ) * step( abs( p.z ), uOpenHalf );
  if ( uBeamAt.w > 0. ) {
    vec3 b = p - uBeamAt.xyz; float l = length( b ); b /= l;
    // 가운데가 밝고 양옆으로 넓게 퍼진다. 위쪽은 마주 오는 사람이 눈부시지 않게 자른다
    vec3 across = normalize( vec3( - uBeamTo.z, 0., uBeamTo.x ) ); float side = dot( b, across ), rise = b.y - uBeamTo.y, ahead = dot( b, uBeamTo );
    float beam = step( 0., ahead ) * ( exp( - side * side * 26. - rise * rise * 420. ) + .32 * exp( - side * side * 7. - rise * rise * 90. ) ) * ( 1. - smoothstep( .015, .06, rise ) );
    c += vec3( 1., .95, .86 ) * uBeamAt.w * beam * max( dot( n, - b ), 0. ) * 60. / ( 14. + l * l * .32 );
  }
  return c;
}`,a.fog_fragment=""},"X",0,e,"Y",0,function(a={},c,d=""){let e=new b.aV(a);return e.onBeforeCompile=a=>{f(a),c?.(a)},e.customProgramCacheKey=()=>`lit ${d}`,e},"b",0,function(a){return a.defines={...a.defines,OUTDOOR:""},a},"c",0,{low:{dpr:1,finest:1,shadow:[1024,1024,2048],paint:[1024,1024,1024,2048],photo:512,treeNear:20,treeMid:60,impostor:64,grass:!1,samples:2,ao:!1,mirror:!1,city:.55,near:.6},high:{dpr:1.75,finest:2,shadow:[2048,2048,4096],paint:[2048,2048,2048,4096],photo:1024,treeNear:42,treeMid:120,impostor:128,grass:!0,samples:4,ao:!0,mirror:!0,city:1,near:1}},"l",0,function(a){e.uMatColor.value=a.color,e.uMatRelief.value=a.relief,e.uMat.value=a.facts,e.uMatRough.value=a.rough},"m",0,function(a,b="1.",c=!1){return a.defines={...a.defines,SNOW:b,...c?{SNOW_OPEN:1}:{}},a},"x",0,class{half;low;high;dir;lights;right;up;at;middle;shade;constructor(a,c,d,e,f){this.half=d,this.low=e,this.high=f,this.dir=new b.cE(0,1,0),this.right=new b.cE,this.up=new b.cE,this.at=new b.cE,this.middle=new b.cE(1/0,0,0),this.shade={at:new b.cE,r:0,dir:this.dir},this.lights=c.shadow.map((c,d)=>{let e=new b.ya(0xffffff,d?1e-4:1);return e.castShadow=!0,e.shadow.mapSize.setScalar(c),e.shadow.autoUpdate=0===d,a.add(e,e.target),e})}set(a){let{dir:c,right:d,up:e}=this;c.copy(a.dir);let[f,,g]=this.lights;f.color.setRGB(a.sun.x,a.sun.y,a.sun.z),d.crossVectors(new b.cE(0,1,0),c).normalize(),e.crossVectors(c,d);let h=(this.low+this.high)/2,i=new b.cE,j=new b.cE;for(let a of[-this.half,this.half])for(let b of[this.low,this.high])for(let f of[-this.half,this.half])i.set(a,b-h,f),j.set(Math.max(j.x,Math.abs(i.dot(d))),Math.max(j.y,Math.abs(i.dot(e))),Math.max(j.z,Math.abs(i.dot(c))));let k=g.shadow.camera;Object.assign(k,{left:-j.x,right:j.x,top:j.y,bottom:-j.y,near:1,far:2*j.z+40}),k.updateProjectionMatrix(),g.target.position.set(0,h,0),g.position.set(0,h,0).addScaledVector(c,j.z+20);let l=2*j.x/g.shadow.mapSize.x;g.shadow.bias=-1.6*l/k.far,g.shadow.normalBias=1.3*l,this.middle.x=1/0}place(a,b,c){let d=2*c/a.shadow.mapSize.x,e=Math.round(b.dot(this.right)/d)*d,f=Math.round(b.dot(this.up)/d)*d;this.at.copy(this.right).multiplyScalar(e).addScaledVector(this.up,f).addScaledVector(this.dir,b.dot(this.dir)),a.target.position.copy(this.at),a.position.copy(this.at).addScaledVector(this.dir,700),a.target.updateMatrixWorld(),a.updateMatrixWorld();let g=a.shadow.camera;(g.right!==c||1400!==g.far)&&(Object.assign(g,{left:-c,right:c,top:c,bottom:-c,near:1,far:1400}),g.updateProjectionMatrix(),a.shadow.bias=-1.5*d/1399,a.shadow.normalBias=.9*d)}follow(a,b){let c=Math.pow(2,Math.ceil(2*Math.log2(b))/2);return this.place(this.lights[0],a,c),this.shade.at.copy(this.at),this.shade.r=c,!(36>this.middle.distanceTo(a))&&(this.middle.copy(a),this.place(this.lights[1],a,Math.max(230,2.2*b)),!0)}dispose(a){for(let b of this.lights)a.remove(b,b.target),b.dispose()}}],99926);let h=["asphalt","block","slab","concrete","grass","litter","soil","cast","plaster","stone","brick","granite","bark","pine","wood","rock"],i=`
uniform sampler2DArray uMatColor, uMatRelief; uniform vec4 uMat[${h.length}]; uniform float uMatRough[${h.length}];
${h.map((a,b)=>`#define M_${a.toUpperCase()} ${b}`).join("\n")}
/** q는 m 단위 위치, dx\xb7dy는 그 화면 기울기. tint는 색의 비율, relief는 xy 기울기와 z 거칠기 비율 */
void photo(int id, vec2 q, vec2 dx, vec2 dy, out vec3 tint, out vec3 relief) {
  float k = 1. / uMat[id].w; vec3 at = vec3(q * k, float(id)); dx *= k; dy *= k;
  tint = textureGrad(uMatColor, at, dx, dy).rgb / uMat[id].rgb;
  relief = textureGrad(uMatRelief, at, dx, dy).rgb; relief = vec3(relief.xy * 2. - 1., relief.z / uMatRough[id]);
}
/** 풀이나 흙처럼 되풀이가 눈에 띄는 재질은 돌려서 두 번 읽고 섞는다. blend는 0~1 */
void photoWild(int id, vec2 q, vec2 dx, vec2 dy, float blend, out vec3 tint, out vec3 relief) {
  const mat2 R = mat2(.7431, .6691, -.6691, .7431);
  vec3 t, r; photo(id, q, dx, dy, tint, relief);
  photo(id, R * q * .83 + 17.3, R * dx * .83, R * dy * .83, t, r); r.xy = r.xy * R;
  tint = mix(tint, t, blend); relief = mix(relief, r, blend);
}`;a.s(["B",0,h,"I",0,i,"c",0,async function(a,c,d){let e=await fetch(`${a}/mat/materials.json`);if(!e.ok)throw Error("재질 목록을 받지 못했습니다");let f=await e.json(),g=async(e,g)=>{let h=new Uint8Array(c*c*4*f.length);await Promise.all(f.map(async(b,d)=>h.set(await async function(a,b){let c=await fetch(a);if(!c.ok)throw Error(`그림을 받지 못했습니다: ${a}`);let d=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=e.height=b;let f=e.getContext("2d",{willReadFrequently:!0});return f.imageSmoothingQuality="high",f.translate(0,b),f.scale(1,-1),f.drawImage(d,0,0,b,b),d.close(),f.getImageData(0,0,b,b).data}(`${a}/mat/${b.name}${e}.jpg`,c),d*c*c*4)));let i=new b.N(h,c,c,f.length);return i.format=b.W1,i.colorSpace=g?b.nj:b.Ik,i.wrapS=i.wrapT=b.FP,i.magFilter=b.VV,i.minFilter=b.Q4,i.generateMipmaps=!0,i.anisotropy=d,i.needsUpdate=!0,i},[h,i]=await Promise.all([g("",!0),g("_n",!1)]);return{color:h,relief:i,facts:f.map(a=>new b.$i(...a.mean,a.size)),rough:f.map(a=>a.rough)}}],85080);let j=["느티나무","벚나무","어린 가로수","참나무","소나무","잣나무","떨기나무","주목","수양버들"],k={bare:!0,dyed:!0,tints:[["#6d5f54","#54483f"]]},l={spring:{느티나무:{tints:[["#dbe6a4","#bccf86"],["#ece29a","#d0c678"],["#c4dc9c","#9cc07c"],["#b4d3a0","#8fb784"]]},벚나무:{bloom:!0,dyed:!0,tints:[["#fdf1f2","#fae2e8"],["#fbe3e9","#f6cfdb"],["#fbe3e9","#f3c2d2"],["#f7cbd9","#efabc3"],["#f0adc6","#e58bae"],["#e590b2","#d66f9b"]]},"어린 가로수":{tints:[["#dfe8a8","#c3d48c"],["#efe79a","#d8cf74"],["#c6e0a0","#a2c884"]]},참나무:{tints:[["#e6e6a0","#c0c978"],["#efdc96","#d3bd72"],["#cfe09a","#a4c077"],["#b9d49a","#90b47c"]]},떨기나무:{bloom:!0,dyed:!0,tints:[["#dd9dba","#c97ba0"],["#e2c758","#d3b548"],["#8fa45e","#7a9150"],["#8fa45e","#6f8549"],["#8fa45e","#7a9150"]]},수양버들:{tints:[["#dcee8c","#dcee8c"]]}},summer:{},autumn:{느티나무:{dyed:!0,tints:[["#bd8a48","#a5683c"],["#a4603f","#83493a"],["#b89c55","#9c7d47"]]},벚나무:{dyed:!0,tints:[["#b3563f","#8f423a"],["#bf7d4c","#a5603f"],["#c69a55","#ab7c45"],["#a88f52","#8a7a4a"],["#8b9156","#747f4c"]]},"어린 가로수":{dyed:!0,tints:[["#dcb850","#c79f43"]]},참나무:{dyed:!0,tints:[["#a07649","#7f5d42"],["#ab8a4f","#8a6a44"],["#878053","#73724e"],["#8d8a55","#6f744c"]]},떨기나무:{dyed:!0,tints:[["#a34d42","#83403a"],["#8a9155","#75804d"],["#8a9155","#6f7a4a"],["#b08250","#946642"]]},수양버들:{dyed:!0,tints:[["#bdb163","#bdb163"]]}},winter:{느티나무:k,벚나무:k,"어린 가로수":k,참나무:k,떨기나무:{dyed:!0,tints:[["#6f6a45","#5b5236"],["#6b7a4a","#566640"]]},수양버들:{...k,tints:[["#9c8550","#9c8550"]]}}},m=[.3,.3,.3,.11,.1,.1,.32,.1,.3],n=j.map(()=>({uDyed:{value:0},uBare:{value:0},uBloom:{value:0}})),o={value:j.map(()=>1)},p={spring:{lawn:["#8d9a4c",.45],oak:["#7f8f4c",.55],fallen:["#f6d3dc",.2],snow:0,thru:[1.12,1.16,.84]},summer:{lawn:["#000000",0],oak:["#000000",0],fallen:["#000000",0],snow:0,thru:[1.14,1.3,.62]},autumn:{lawn:["#a3924e",.6],oak:["#80603f",.85],fallen:["#a5733f",.42],snow:0,thru:[1.1,.98,.72]},winter:{lawn:["#a08a5c",.9],oak:["#5f5348",.9],fallen:["#7d6243",.1],snow:1,thru:[1,1,1]}},q=(a,b)=>l[a][j[b]]??{},r=`
uniform float uDyed, uBare, uBloom;
vec4 dressed(vec4 leaf, vec2 uv, float shade, float rough) {
  if (uDyed <= 0.) return leaf;
  float twig = smoothstep(.2, .34, leaf.b / max(leaf.r, .001)) * smoothstep(1.2, 1.5, leaf.r / max(leaf.g, .001));
  float light = clamp(dot(leaf.rgb, vec3(.3, .6, .1)) * uDyed, .25, 1.9);
  if (uBare > .5) {
    // 잔가지는 잎보다 성기다. 뭉치마다 다른 밝기를 제비로 삼아 절반 넘게 뺀다
    if (fract(floor(shade * 2048. + .5) * .61803) > mix(.42, .19, rough)) return vec4(0.);
    // 가운데 줄기에서 양옆으로 갈라지는 잔가지. 멀수록 굵게 그려야 사라지지 않는다
    vec2 q = fract(uv * vec2(4., 2.)); float x = abs(q.x - .5), side = step(.5, q.x), wide = mix(.035, .1, rough);
    float a = abs(fract(q.y * 6. - x * 7. + side * .5) - .5), b = abs(fract(q.y * 9. + x * 5. + side * .37) - .5);
    float reach = .46 * (1. - q.y * .55), tip = 1. - x / reach;
    float line = max(step(a, wide * (.35 + tip)) * step(0., tip), step(b, wide * .55 * (.3 + tip)) * step(.06, x) * step(.25, tip));
    line = max(line, step(x, .006 + .012 * rough) * step(q.y, .93));
    return vec4(vec3(.8 + .3 * a), line);
  }
  if (uBloom > .5) {
    // 다섯 장 꽃잎의 작은 꽃을 촘촘히 놓는다
    vec2 q = uv * vec2(4., 2.) * 15., cell = floor(q); float petal = 0., heart = 0.;
    for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) {
      vec2 c = cell + vec2(i, j), h = fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)))) * 43758.5453);
      vec2 d = q - c - .2 - .6 * h; float r = length(d) / (.62 + .2 * h.y), a = atan(d.y, d.x) + h.x * 6.28;
      petal = max(petal, 1. - smoothstep(.72, .8, r / (.8 + .2 * abs(cos(a * 2.5))))); heart = max(heart, 1. - smoothstep(.1, .24, r));
    }
    petal = mix(petal, 1., rough);
    vec3 c = mix(vec3(1.), vec3(.95, .62, .66), heart * (1. - rough)) * mix(1., light, .35);
    return vec4(mix(c, vec3(.32, .24, .2), twig * (1. - petal)), leaf.a * max(petal, twig));
  }
  return vec4(mix(vec3(light), vec3(.35, .3, .28), twig * .8), leaf.a);
}`;a.s(["H",0,q,"S",0,o,"V",0,{spring:{label:"봄",when:"4월 초, 벚꽃"},summer:{label:"여름",when:"5월 말, 새잎이 다 나온 때"},autumn:{label:"가을",when:"11월 초, 단풍"},winter:{label:"겨울",when:"1월, 눈 온 뒤"}},"c",0,n,"j",0,function(a){n.forEach((b,c)=>{let d=q(a,c);b.uDyed.value=d.dyed?1/m[c]:0,o.value[c]=d.dyed?2:1,b.uBare.value=+!!d.bare,b.uBloom.value=+!!d.bloom});let c=p[a],d=new b.Es;for(let[a,[b,f]]of[[e.uLawn,c.lawn],[e.uOak,c.oak],[e.uFallen,c.fallen]])d.set(b),a.value.set(d.r,d.g,d.b,f);e.uSnow.value=c.snow,e.uThru.value.set(...c.thru)},"k",0,j,"p",0,.5,"u",0,l,"w",0,r],41590)},33772,71602,7336,34844,a=>{a.s(["A",()=>t,"B",()=>B,"L",()=>D,"e",()=>A,"k",()=>C,"p",()=>u,"u",()=>x,"z",()=>s],33772);var b=a.i(88177),c=a.i(61734),d=a.i(99926);let e=`
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s / .9375; }
vec3 srgb(vec3 c) { return pow(c, vec3(2.2)); }
`;a.s(["f",0,e],71602);var f=a.i(41590);let g=`
vec2 toCell(vec3 d) { vec3 a = d / (abs(d.x) + abs(d.y) + abs(d.z)); return vec2(a.x + a.z, a.z - a.x); }
vec3 fromCell(vec2 e) { vec2 t = vec2(e.x - e.y, e.x + e.y) * .5; return normalize(vec3(t.x, 1. - abs(t.x) - abs(t.y), t.y)); }
vec3 acrossOf(vec3 d) { return d.y > .9995 ? vec3(1., 0., 0.) : normalize(cross(vec3(0., 1., 0.), d)); }`;var h=a.i(85080);async function i(a,c=!0){let d=await fetch(a);if(!d.ok)throw Error(`그림을 받지 못했습니다: ${a}`);let e=await createImageBitmap(await d.blob(),{imageOrientation:c?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),f=new b.Sk(e);return f.flipY=!1,f.needsUpdate=!0,f.onUpdate=()=>e.close(),f}function j(a){let b=0|a;return()=>{let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}a.s(["f",0,i],7336);let k=[{name:"느티나무",crown:[[.3,.14],[.42,.33],[.6,.43],[.78,.4],[.92,.26],[1,.08]],hollow:.35,fork:.24,girth:.021,tiers:0,sprays:[0,1],leaf:.135,cards:1500,flat:.35,bark:0,seed:11},{name:"벚나무",crown:[[.28,.16],[.42,.42],[.6,.5],[.78,.44],[.93,.26],[1,.08]],hollow:.4,fork:.2,girth:.026,tiers:0,sprays:[1,0],leaf:.15,cards:1300,flat:.45,bark:0,seed:23},{name:"어린 가로수",crown:[[.34,.08],[.46,.2],[.62,.25],[.8,.2],[.94,.11],[1,.03]],hollow:.15,fork:.36,girth:.013,tiers:0,sprays:[0,1],leaf:.12,cards:700,flat:.3,bark:0,seed:37},{name:"참나무",crown:[[.32,.1],[.46,.28],[.64,.36],[.8,.33],[.93,.21],[1,.06]],hollow:.4,fork:.34,girth:.018,tiers:0,sprays:[2,3],leaf:.13,cards:1300,flat:.35,bark:0,seed:41},{name:"소나무",crown:[[.46,.1],[.56,.3],[.7,.34],[.84,.27],[.95,.15],[1,.05]],hollow:.2,fork:.5,girth:.017,tiers:5,sprays:[4,5],leaf:.115,cards:1500,flat:.6,bark:1,seed:53},{name:"잣나무",crown:[[.12,.2],[.2,.25],[.45,.2],[.7,.125],[.9,.05],[1,.01]],hollow:.25,fork:.96,girth:.014,tiers:11,sprays:[6,4],leaf:.105,cards:1300,flat:.75,bark:1,seed:67},{name:"떨기나무",crown:[[.14,.4],[.3,.62],[.55,.64],[.78,.5],[.93,.18]],hollow:.55,fork:.05,girth:.02,tiers:0,sprays:[7],leaf:.115,cards:2e3,flat:.25,bark:0,seed:79},{name:"주목",crown:[[.03,.27],[.14,.32],[.4,.25],[.68,.145],[.9,.055],[1,.012]],hollow:.5,fork:.97,girth:.016,tiers:0,sprays:[6],leaf:.11,cards:1500,flat:.15,bark:1,seed:83}];function l(a,b){let c=a.crown;if(b<=c[0][0])return b<c[0][0]-.02?0:c[0][1];for(let a=0;a+1<c.length;a++){let[d,e]=[c[a],c[a+1]];if(b<=e[0]){let a=(b-d[0])/(e[0]-d[0]),c=a*a*(3-2*a);return d[1]+(e[1]-d[1])*(.5*a+.5*c)}}return 0}let m=(a,c,d)=>new b.cE(a,c,d);class n{pos=[];nor=[];uv=[];tone=[];side=[];vertex(a,b,c,d,e,f,g,h=o){this.pos.push(a.x,a.y,a.z),this.nor.push(b.x,b.y,b.z),this.uv.push(c,d),this.tone.push(e,f,g),this.side.push(h.x,h.y,h.z)}tube(a,b,c){let d=0,e=a.map((c,e)=>{let f=a[Math.max(0,e-1)].at,g=a[Math.min(a.length-1,e+1)].at.clone().sub(f).normalize(),h=m(0,0,1).cross(g);.02>h.lengthSq()&&h.set(1,0,0),h.normalize();let i=g.clone().cross(h);return e&&(d+=c.at.distanceTo(a[e-1].at)),Array.from({length:b+1},(a,e)=>{let f=e/b*Math.PI*2,g=h.clone().multiplyScalar(Math.cos(f)).addScaledVector(i,Math.sin(f));return{p:c.at.clone().addScaledVector(g,c.r),n:g,u:e/b,v:d}})});for(let a=0;a+1<e.length;a++)for(let d=0;d<b;d++){let[b,f,g,h]=[e[a][d],e[a][d+1],e[a+1][d+1],e[a+1][d]];for(let a of[b,f,g,b,g,h])this.vertex(a.p,a.n,a.u,a.v,c(a.p),1,0)}}card(a,b,c,d,e,f,g,h,i){let j=b.clone().cross(c).normalize(),k=j.clone().cross(b).normalize(),[l,m]=[e%4,Math.floor(e/4)],n=(c,e)=>{let g=i?k.clone().multiplyScalar((.16*Math.abs(c)-e*e*.2)*d):o,h=a.clone().addScaledVector(j,c*d*.5).addScaledVector(b,e*d).add(g),n=h.clone().sub(f).normalize();return{p:h,n:n.lerp(k,.35).normalize(),u:(l+.5+.496*c)/4,v:1-(m+.998-.996*e)/2}},p=i?[-1,0,1]:[-1,1];for(let a=0;a+1<p.length;a++){let b=[n(p[a],0),n(p[a+1],0),n(p[a+1],1),n(p[a],1)];for(let a of[0,1,2,0,2,3])this.vertex(b[a].p,b[a].n,b[a].u,b[a].v,g,0,h*(2===a||3===a?1.25:.8),j)}}geometry(){let a=new b.ld;return a.setAttribute("position",new b.ki(this.pos,3)),a.setAttribute("normal",new b.ki(this.nor,3)),a.setAttribute("uv",new b.ki(this.uv,2)),a.setAttribute("aTone",new b.ki(this.tone,3)),a.setAttribute("aSide",new b.ki(this.side,3)),a}}let o=new b.cE;function p(a,b){let{nodes:c,spots:d}=function(a){let b=j(a.seed),c=function(a,b){let c=[],[d,e]=[a.crown[0][0],1],f=Array.from({length:16},()=>({d:m(2*b()-1,1.6*b()-.6,2*b()-1).normalize(),k:.74+.42*b()})),g=m(0,(d+e)/2,0);for(let h=0;c.length<230&&h<13800;h++){let h=d+(e-d)*b();if(a.tiers){let c=Math.round((h-d)/(e-d)*a.tiers)/a.tiers;h=d+(e-d)*c+(b()-.5)*(e-d)*(.32/a.tiers)}let i=l(a,h);if(b()>(i/.45)**1.4+.08)continue;let j=b()*Math.PI*2,k=Math.sqrt(a.hollow*a.hollow+(1-a.hollow*a.hollow)*b()),n=m(Math.cos(j)*i*k,h,Math.sin(j)*i*k),o=n.clone().sub(g).normalize(),p=1,q=-2;for(let a of f){let b=a.d.dot(o);b>q&&(q=b,p=a.k)}a.tiers&&(p=.7+.45*Math.sin(2.4*Math.floor((h-d)/(e-d)*a.tiers+.5)+2*j+a.seed)**2),n.x*=p,n.z*=p,a.tiers||(n.y=g.y+(n.y-g.y)*(.9+.12*p)),c.push(n)}return c}(a,b),d=[{at:m(0,-.02,0),parent:-1,r:0,kids:0}],e=m((b()-.5)*.05,0,(b()-.5)*.05);for(let c=.034;c<a.fork;c+=.034){let a=d[d.length-1].at;d.push({at:m(a.x+.034*e.x*3+(b()-.5)*.004,c,a.z+.034*e.z*3+(b()-.5)*.004),parent:d.length-1,r:0,kids:0})}let f=c.map(a=>({p:a,done:!1})),g=d.map(()=>m(0,0,0));for(let a=0;a<60;a++){for(let a of g)a.set(0,0,0);let a=!1;for(let b of f){if(b.done)continue;let c=-1,e=1/0;for(let a=Math.min(d.length-1,4);a<d.length;a++){let f=d[a].at.distanceTo(b.p)+.9*Math.max(0,d[a].at.y-b.p.y);f<e&&([e,c]=[f,a])}if(.05>d[c].at.distanceTo(b.p)){b.done=!0;continue}g[c].add(b.p.clone().sub(d[c].at).normalize()),a=!0}if(!a)break;let c=d.length;for(let a=0;a<c;a++){if(.01>g[a].lengthSq())continue;let c=d[a],e=c.parent>=0?c.at.clone().sub(d[c.parent].at).normalize():m(0,1,0),f=g[a].clone().normalize().multiplyScalar(.72).addScaledVector(e,.42).add(m((b()-.5)*.3,(b()-.35)*.3,(b()-.5)*.3)).normalize();d.push({at:c.at.clone().addScaledVector(f,.034),parent:a,r:0,kids:0}),g.push(m(0,0,0))}if(d.length>2600)break}for(let a of d)a.parent>=0&&d[a.parent].kids++;for(let a=d.length-1;a>0;a--){let b=d[a];b.kids||(b.r=1),d[b.parent].r+=b.r}let h=d[0].r**(1/2.3);for(let b of d)b.r=b.r**(1/2.3)/h*a.girth;return{nodes:d,spots:c}}(a),e=j(a.seed+7),f=new n,g=a.crown[0][0],h=m(0,g+(1-g)*.4,0),i=a=>{let b=0;for(let c of d){let[d,e,f]=[c.x-a.x,c.y-a.y,c.z-a.z],g=d*d+e*e+f*f;g<.05&&e>-.06&&(b+=(1-g/.05)*(e>0?1:.35))}return Math.exp(-b/d.length*11)},k=b>.5?.0016:.0052,o=c.map(()=>[]);c.forEach((a,b)=>a.parent>=0&&o[a.parent].push(b));let p=(a,d)=>{let e=[...d,a],g=a;for(;;){let a=o[g].filter(a=>c[a].r>k).sort((a,b)=>c[b].r-c[a].r);for(let b of a.slice(1))p(b,[g]);if(!a.length)break;g=a[0],e.push(g)}let h=c[e[0]],j=e.map((a,b)=>({at:c[a].at,r:0===b&&d.length?c[e[1]].r:c[a].r})),l=b>.5?j:j.filter((a,b)=>b%3==0||b===j.length-1);h.parent<0&&(j[0].r*=1.55,j[1]&&(j[1].r*=1.12));let m=b>.5?j[0].r>.008?8:j[0].r>.004?5:3:4;l.length>1&&f.tube(l,m,a=>.35+.65*i(a))};p(0,[]);let q=c.map((a,b)=>({n:a,i:b})).filter(({n:b,i:c})=>b.parent>=0&&b.r<.24*a.girth&&o[c].length<2&&b.at.y>g-.06),r=Math.round(a.cards*b),s=a.leaf*(b>.5?1:Math.sqrt(.62/b));for(let d=0;d<r&&q.length;d++){let{n:d}=q[Math.floor(e()*q.length)],g=c[d.parent].at,j=d.at.clone().sub(g).normalize(),k=d.at.clone().sub(h).normalize(),l=j.multiplyScalar(.5).addScaledVector(k,.75).add(m((e()-.5)*1.5,(e()-.45)*1.1,(e()-.5)*1.5)).normalize();l.y=l.y*(1-.6*a.flat)-.08*!a.tiers,l.normalize();let n=m((e()-.5)*1.3,.55+a.flat,(e()-.5)*1.3).addScaledVector(k,.7*(1-a.flat)).normalize(),o=d.at.clone().addScaledVector(l,-s*(.2+.35*e()));o.y-=Math.max(0,o.y+Math.max(0,l.y)*s-1.02);let p=o.clone().addScaledVector(l,.6*s),r=Math.hypot(p.x,p.z);f.card(o,l,n,s*(.78+.44*e()),a.sprays[Math.floor(e()*a.sprays.length)],h,.3+.7*i(p),Math.min(1,1.6*r+.4*p.y),+(b>.5&&7!==a.sprays[0]))}return f.geometry()}function q(a){let c=new b.Pg(1,1),d=c.getAttribute("position"),[e,f]=[a.crown[0][0],new b.cE],g=j(a.seed),h=new Map;for(let b=0;b<d.count;b++){f.fromBufferAttribute(d,b).normalize();let c=`${f.x.toFixed(3)},${f.y.toFixed(3)},${f.z.toFixed(3)}`;h.has(c)||h.set(c,.74+.24*g());let i=e+(1-e)*(.5+.48*f.y),j=Math.max(.02,l(a,i))*h.get(c),k=Math.hypot(f.x,f.z)||1;d.setXYZ(b,f.x/k*j*Math.min(1,1.6*k),i,f.z/k*j*Math.min(1,1.6*k))}return c.computeVertexNormals(),c}function r(a){let b=a.getAttribute("position"),[c,d,e]=[1/0,-1/0,0];for(let a=0;a<b.count;a++)c=Math.min(c,b.getY(a)),d=Math.max(d,b.getY(a)),e=Math.max(e,Math.hypot(b.getX(a),b.getZ(a)));let f=(Math.max(0,c)+d)/2;return{radius:.94*Math.hypot(e,(d-c)/2),middle:f}}a.s(["C",0,n,"G",0,p,"T",0,q,"W",0,j,"d",0,k,"r",0,r],34844);let s=[[["#b3c19c","#83a06f"],["#cbd68c","#a2ba5f"],["#86a873","#5b8450"],["#c2c98a","#94a75c"],["#9dbfa0","#6f9a7c"]],[["#b8c29c","#90a474"],["#8fae72","#658a4e"],["#c8d08c","#a0b264"],["#a3bd9a","#78997a"],["#b4c57c","#86a052"]],[["#c3cea3","#98b07b"],["#dde08d","#bcc862"],["#a5c08a","#77995f"],["#b2d0a6","#86ae86"]],[["#a9bf95","#6b8c66"],["#bccb7e","#8aa352"],["#7f9f70","#4f7549"],["#a8bb7c","#74904e"],["#8fb39a","#5f8872"]],[["#b9c8a8","#849f88"],["#c5c98f","#98a46c"],["#93b3a4","#638a7e"]],[["#aebfa3","#7c967e"],["#90b2aa","#5f877f"],["#b5bf8c","#87986a"]],[["#aabd90","#7b9668"],["#cdd07f","#a5ae57"],["#86a56c","#587d49"],["#b98f7c","#94685c"],["#9dbb94","#6e9470"]],[["#7f9f74","#5f805a"],["#a0ad68","#7c8c4d"],["#6d9179","#4d7060"]]],t=[1.3,1.36,1.45,1.72,1.4,1.36,1.6,1.55];async function u(a,c){let[d,e]=await Promise.all(["leaves","leaves_n"].map(async(d,e)=>{let f=await i(`${a}/tree/${d}.webp`);return f.colorSpace=e?b.Ik:b.nj,f.anisotropy=c,f}));return{color:d,relief:e}}let v=[.697,.0695],w=k.map(a=>1.42/(2*Math.max(...a.crown.map(a=>a[1]))));class x{group=new b.C9;matrix;tint;spots;species;cells=[];side;near;mid;casting=k.map(()=>0);far=new b.C9;plots=[];blobs=[];impostors;pictures;deep;bake;hole={value:new b.$i(0,0,0,0)};last=new b.cE(1/0,0,0);looked=new b.cE;lit=new b.cE(1/0,0,0);wide=0;reach;constructor(a,h,i,j,l,m,n){var o,s;let t,{count:u,xy:x,height:y,kind:z}=h;this.reach=[n.treeNear,n.treeMid],this.matrix=new Float32Array(16*u),this.tint=new Float32Array(3*u),this.spots=new Float32Array(3*u),this.deep=new Float32Array(u),this.species=new Uint8Array(u),this.side=Math.ceil(2*j/50);for(let a=0;a<this.side*this.side;a++)this.cells.push([]);let E=new b.nd,F=new b.as,G=new b.cE(0,1,0),H=function(a,b){let[c,d]=[9,9],[e,f,g,h]=[1/0,1/0,-1/0,-1/0];for(let c=0;c<b;c++)e=Math.min(e,a[2*c]),g=Math.max(g,a[2*c]),f=Math.min(f,a[2*c+1]),h=Math.max(h,a[2*c+1]);let i=Math.floor((g-e)/c)+1,j=Math.floor((h-f)/c)+1,k=b=>Math.floor((a[2*b+1]-f)/c)*i+Math.floor((a[2*b]-e)/c),l=new Uint32Array(i*j+1);for(let a=0;a<b;a++)l[k(a)+1]++;for(let a=0;a<i*j;a++)l[a+1]+=l[a];let m=l.slice(),n=new Uint32Array(b);for(let a=0;a<b;a++)n[m[k(a)]++]=a;let o=new Float32Array(b),p=[0,0,0,0];for(let g=0;g<b;g++){p.fill(d*d);let[b,h]=[a[2*g],a[2*g+1]],[k,m]=[Math.floor((b-e)/c),Math.floor((h-f)/c)];for(let c=Math.max(0,m-1);c<=Math.min(j-1,m+1);c++)for(let d=l[c*i+Math.max(0,k-1)];d<l[c*i+Math.min(i-1,k+1)+1];d++){let c=n[d],e=(a[2*c]-b)**2+(a[2*c+1]-h)**2;if(c===g||e>=p[3])continue;let f=3;for(;f>0&&p[f-1]>e;)p[f]=p[f-1],f--;p[f]=e}o[g]=(Math.sqrt(p[0])+Math.sqrt(p[1])+Math.sqrt(p[2])+Math.sqrt(p[3]))/4}return o}(x,u);for(let a=0;a<u;a++){let[d,e,f]=[x[2*a],x[2*a+1],y[a]],g=i(d,e),h=l(d,e),j=function(a,b,d,e,f,g){let h=function(a,b,d,e,f,g){if(2===a)return 6;if(3===a)return 7;if(4===a)return 4;if(5===a)return 2;let h=.7*(0,c.x)(91*Math.floor(e/45)+7,57*Math.floor(f/45)+3)+.3*(0,c.x)(g,9);return 1===a?d>.45?h>.72?5:4:h>.55?5:4:d>.45?h>.84?1:h>.7?0:3:b<7?h>.5?2:1:h>.74?3:h>.42?0:1}(a,b,d,e,f,g);return 0===a&&(0,c.x)(g,11)<v[+(d>.45)]?1:h}(z[a],f,h,d,e,a);this.species[a]=j,this.deep[a]=h;let k=f*(.86+.32*(0,c.x)(a,2))*(6===j?1:f<9?1.08:f>17?.84:1)*(h>.55&&z[a]<2?1.3:1),m=h>.6&&z[a]<2?Math.max(k,Math.min(H[a]*w[j],1.75*f)):k;F.setFromAxisAngle(G,(0,c.x)(a,1)*Math.PI*2),E.compose(new b.cE(d,g-.05,-e),F,new b.cE(m,f,m)),E.toArray(this.matrix,16*a),this.spots.set([d,g+.5*f,e],3*a),this.cells[this.cellOf(d,e)].push(a)}this.paint("summer");let I=k.map(a=>p(a,1)),J=k.map(a=>p(a,"떨기나무"===a.name?.36:.2)),K=(a,c,d,e)=>{let f=d?700:2600,g=new b.YJ(a,C(m,c,d,e),f);return g.instanceColor=new b.VZ(new Float32Array(3*f),3),g.instanceMatrix.setUsage(b.DT),g.instanceColor.setUsage(b.DT),g.count=0,g.frustumCulled=!1,g.receiveShadow=!0,g.customDepthMaterial=D(m.color,e),this.group.add(g),g};this.near=k.map((a,b)=>K(I[b],a.bark,!0,b)),this.mid=k.map((a,b)=>{let c=K(J[b],a.bark,!1,b);c.castShadow=!0;let d=0;return c.onBeforeShadow=()=>{d=c.count,c.count=this.casting[b]},c.onAfterShadow=()=>{c.count=d},c});let L=I.map(r);this.bake=()=>{var c,d;let e,h,i,j,l,o,p,q,r;return c=k.map(a=>a.bark),d=n.impostor,h={color:(e=()=>new b.VH(8*d,8*d,I.length,{depthBuffer:!0,generateMipmaps:!1,minFilter:b.Q4,magFilter:b.VV}))(),relief:e()},i=new b.Zg({glslVersion:b.n,side:b.Vs,uniforms:{map:{value:m.color},uRelief:{value:m.relief},uFrame:{value:new b.wq},uBark:{value:new b.Es},uMode:{value:0},uDyed:{value:0},uBare:{value:0},uBloom:{value:0},uKeep:{value:1}},vertexShader:`
attribute vec3 aTone, aSide; uniform vec2 uFrame;
varying vec2 vUv; varying vec3 vN, vS, vTone; varying float vDeep;
${g}
void main() {
  vec2 cell = vec2(float(gl_InstanceID % 8), float(gl_InstanceID / 8));
  vec3 d = fromCell(cell / 7. * 2. - 1.), r = acrossOf(d), u = cross(d, r), p = position - vec3(0., uFrame.y, 0.);
  vec3 q = vec3(dot(p, r), dot(p, u), dot(p, d)) / uFrame.x;
  vUv = uv; vN = normal; vS = aSide; vTone = aTone; vDeep = q.z * .5 + .5;
  gl_Position = vec4((cell + clamp(q.xy, -.99, .99) * .5 + .5) / 8. * 2. - 1., -q.z * .9, 1.);
}`,fragmentShader:`
${f.w}
uniform sampler2D map, uRelief; uniform vec3 uBark; uniform float uMode, uKeep;
varying vec2 vUv; varying vec3 vN, vS, vTone; varying float vDeep;
layout(location = 0) out vec4 o;
void main() {
  vec3 c = (uBare > .5 ? vec3(.85, .82, .8) : uBark) * vTone.x, n = normalize(vN);
  if (vTone.y < .5) {
    vec4 leaf = texture2D(map, vUv, -1.);
    leaf = dressed(leaf, vUv, vTone.x, 1.);
    if (leaf.a < .4) discard;
    vec3 rel = texture2D(uRelief, vUv).rgb;
    c = leaf.rgb * vTone.x * mix(.35, 1., rel.b);
    vec3 S = normalize(vS), B = normalize(cross(n, S)); n = normalize(n + (S * (rel.x * 2. - 1.) + B * (rel.y * 2. - 1.)) * .4);
  }
  // 어두운 색의 단계가 끊기지 않게 제곱근으로 담는다
  o = uMode < .5 ? vec4(sqrt(min(c * uKeep, 1.)), 1.) : vec4(n * .5 + .5, vDeep);
}`}),j=new b.P6,l=new b.VT,o=a.getRenderTarget(),p=new b.Es,q=a.getClearAlpha(),a.getClearColor(p),a.setClearColor(0,0),r=a.shadowMap.autoUpdate,a.shadowMap.autoUpdate=!1,I.forEach((d,e)=>{let g=new b.Kx;for(let a of["position","normal","uv","aTone","aSide"])g.setAttribute(a,d.getAttribute(a));g.instanceCount=64;let k=new b.kE(g,i);for(let a of(k.frustumCulled=!1,j.add(k),i.uniforms.uFrame.value.set(L[e].radius,L[e].middle),i.uniforms.uBark.value.setRGB(...c[e]?[.235,.125,.075]:[.185,.155,.125]),["uDyed","uBare","uBloom"]))i.uniforms[a].value=f.c[e][a].value;for(let[b,c]of(i.uniforms.uKeep.value=f.c[e].uDyed.value?f.p:1,[h.color,h.relief].entries()))i.uniforms.uMode.value=b,c.texture.generateMipmaps=e===I.length-1,a.setRenderTarget(c,e),a.clear(),a.render(j,l);j.remove(k)}),i.dispose(),a.shadowMap.autoUpdate=r,a.setRenderTarget(o),a.setClearColor(p,q),{...h,dispose:()=>(h.color.dispose(),h.relief.dispose())}},this.impostors=this.bake(),this.pictures={color:{value:this.impostors.color.texture},relief:{value:this.impostors.relief.texture}};let M=new Map;for(let a=0;a<u;a++){let b=4096*Math.floor(this.spots[3*a]/400)+Math.floor(this.spots[3*a+2]/400),c=M.get(b);c?c.push(a):M.set(b,[a])}let N=(o=this.pictures,s=this.hole,(t=new b.aV({roughness:.85,metalness:0,alphaTest:.36})).alphaToCoverage=!0,t.defines={SHADOW_POINT:"gSpot",LEAVES:1,LEAF_THRU:".4"},(0,d.m)(t,"vDyed > 1.5 ? .05 : .28"),t.onBeforeCompile=a=>{(0,d.A)(a),Object.assign(a.uniforms,{uPictures:o.color,uNormals:o.relief,uLift:f.S,uHole:s,uFrames:{value:L.map(a=>new b.wq(a.radius,a.middle))}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aPlace, aTurn; attribute vec3 aTint; uniform vec4 uHole; uniform float uLift[${f.S.value.length}]; uniform vec2 uFrames[${L.length}];
varying vec2 vA, vB, vC; flat varying vec2 vCellA, vCellB, vCellC; flat varying vec3 vMix, vTint; flat varying vec4 vTurn; flat varying float vKind, vDyed; flat varying vec3 vToward; varying vec3 vSpot; uniform vec3 uSunDir;
${g}
vec2 seen(vec3 p, vec3 eye, vec3 d, float radius) {
  vec3 v = normalize(eye - p), q = p - v * (dot(p, d) / max(dot(v, d), .15)), r = acrossOf(d);
  return vec2(dot(q, r), dot(q, cross(d, r))) / radius * .5 + .5;
}`).replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>${A}`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0., 1., 0.);").replace("#include <begin_vertex>",`
  vec2 frame = uFrames[int(aPlace.w + .5)]; float radius = frame.x;
  vec3 axis = vec3(aTurn.x, 0., aTurn.y), side = vec3(-aTurn.y, 0., aTurn.x); // 나무의 가로축과 앞뒤축
  vec3 heart = aPlace.xyz + vec3(0., frame.y * aTurn.w, 0.), away = cameraPosition - heart;
  vec3 eye = vec3(dot(away, axis) / aTurn.z, away.y / aTurn.w, dot(away, side) / aTurn.z); // 나무의 자리에서 본 카메라
  vec3 d = normalize(eye), r = acrossOf(d), u = cross(d, r);
  vec3 p = (r * position.x + u * position.y) * radius;
  vec3 h = normalize(vec3(d.x, max(d.y, .02), d.z));
  vec2 g = (toCell(h) * .5 + .5) * 7., base = min(floor(g), 6.), f = g - base;
  vCellA = base; vCellC = base + 1.; vCellB = f.x > f.y ? base + vec2(1., 0.) : base + vec2(0., 1.);
  vMix = f.x > f.y ? vec3(1. - f.x, f.x - f.y, f.y) : vec3(1. - f.y, f.y - f.x, f.x);
  vA = seen(p, eye, fromCell(vCellA / 7. * 2. - 1.), radius);
  vB = seen(p, eye, fromCell(vCellB / 7. * 2. - 1.), radius);
  vC = seen(p, eye, fromCell(vCellC / 7. * 2. - 1.), radius);
  vDyed = uLift[int(aPlace.w + .5)]; vTint = aTint * vDyed; vTurn = aTurn; vKind = aPlace.w; vCrown = crownAt(aPlace.xyz + vec3(0., aTurn.w, 0.) + uSunDir * 2.5);
  vec3 world = heart + axis * (p.x * aTurn.z) + vec3(0., p.y * aTurn.w, 0.) + side * (p.z * aTurn.z);
  vToward = normalize(away) * radius * mix(aTurn.z, aTurn.w, .5); vSpot = world;
  vec3 transformed = distance(vec3(aPlace.x, aPlace.y + aTurn.w * .5, aPlace.z), uHole.xyz) < uHole.w ? vec3(0.) : world;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA, vB, vC; flat varying vec2 vCellA, vCellB, vCellC; flat varying vec3 vMix, vTint; flat varying vec4 vTurn; flat varying float vKind, vDyed; flat varying vec3 vToward; varying vec3 vSpot; varying float vCrown;
${e}
uniform sampler2DArray uPictures, uNormals; vec3 gLeaf, gN, gSpot; uniform vec3 uThru;
vec3 at(vec2 cell, vec2 uv) { return vec3((cell + clamp(uv, .004, .996)) / 8., vKind); }
float tuft(vec3 q, float f) { return vnoise(vec2(q.x + q.y * .62, q.z - q.y * .71) * f); }
float inside(vec2 uv) { vec2 e = abs(uv - .5); return step(max(e.x, e.y), .5); }`).replace("#include <map_fragment>",`
  // 갓의 가장자리가 둥글게 떨어지지 않게 그림을 뭉치 크기로 조금씩 흔들어 읽는다
  float grit = 1. - smoothstep(.2, .85, length(fwidth(vSpot)));
  vec2 sway = vec2(tuft(vSpot, 1.15) + tuft(vSpot, 2.9) * .5 - .75, tuft(vSpot + 31., 1.15) + tuft(vSpot + 17., 2.9) * .5 - .75) * .062 * grit;
  vec3 pa = at(vCellA, vA + sway), pb = at(vCellB, vB + sway), pc = at(vCellC, vC + sway), w = vMix * vec3(inside(vA), inside(vB), inside(vC));
  vec4 c = texture(uPictures, pa) * w.x + texture(uPictures, pb) * w.y + texture(uPictures, pc) * w.z;
  if (c.a < .05) discard;
  vec4 n = (texture(uNormals, pa) * w.x + texture(uNormals, pb) * w.y + texture(uNormals, pc) * w.z) / c.a;
  vec3 t = c.rgb / c.a; vec2 fx = dFdx(vA), fy = dFdy(vA);
  float small = max(0., .5 * log2(max(dot(fx, fx), dot(fy, fy)) * 16384.));
  diffuseColor = vec4(t * t * vTint * .7 * mix(.5, 1.02, smoothstep(.3, .72, n.a)), c.a * (1. + small * .22)); gLeaf = diffuseColor.rgb;
  vec3 k = n.xyz * 2. - 1.; gN = normalize(vec3(vTurn.x * k.x - vTurn.y * k.z, k.y * vTurn.z / vTurn.w, vTurn.y * k.x + vTurn.x * k.z));
  // 제 그림자에 묻히지 않게 해 쪽으로 조금 당긴 자리에서 그늘을 잰다
  gSpot = vSpot + vToward * (n.a * 2. - 1.) + uSunDir * vTurn.z * .16;
  // 찍은 그림은 잎이 뭉개져 공처럼 매끈하다. 잎 뭉치마다 해를 받는 쪽은 밝고 틈은 어둡게, 가장자리는 들쭉날쭉하게 한다
  vec3 q = vSpot + vToward * (n.a * 2. - 1.);
  if (grit > 0.) {
    vec3 sun = uSunDir * .5; float big = tuft(q, .85), fine = tuft(q + 9., 2.3);
    float lump = (big - tuft(q + sun, .85)) * 1.9 + (fine - tuft(q + 9. + sun * .42, 2.3)) * 1.0;
    float shade = (.70 + .40 * smoothstep(.1, .62, big) + .34 * (fine - .5)) * (1. + clamp(lump, -.62, 1.));
    diffuseColor.rgb *= mix(1., shade * 1.06, grit * (vDyed > 1.5 ? .4 : 1.)); gLeaf = diffuseColor.rgb;
  }`).replace("#include <normal_fragment_begin>","vec3 normal = normalize((viewMatrix * vec4(gN, 0.)).xyz); vec3 nonPerturbedNormal = normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>${B}`).replace("#include <aomap_fragment>","#include <aomap_fragment>\n  reflectedLight.indirectDiffuse *= 1.45; reflectedLight.directSpecular *= .35; reflectedLight.indirectSpecular *= .2;")},t.customProgramCacheKey=()=>"impostor",t);for(let a of M.values()){let c=new b.kE(function(a,c,d,e){let f=new b.Kx;f.setAttribute("position",new b.ki([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setAttribute("normal",new b.ki([0,0,1,0,0,1,0,0,1,0,0,1],3)),f.setIndex([0,1,2,0,2,3]);let g=e.length,h=new Float32Array(4*g),i=new Float32Array(4*g),j=new Float32Array(3*g),k=new b.VQ,l=new b.cE,m=0;return e.forEach((b,e)=>{let f=a.subarray(16*b,16*b+16),g=Math.hypot(f[0],f[2]);h.set([f[12],f[13],f[14],d[b]],4*e),i.set([f[0]/g,f[2]/g,g,f[5]],4*e),j.set(c.subarray(3*b,3*b+3),3*e),k.expandByPoint(l.set(f[12],f[13],f[14])),m=Math.max(m,g,f[5])}),f.setAttribute("aPlace",new b.VZ(h,4)),f.setAttribute("aTurn",new b.VZ(i,4)),f.setAttribute("aTint",new b.VZ(j,3)),f.instanceCount=g,f.boundingBox=k.expandByScalar(1.2*m),f.boundingSphere=k.getBoundingSphere(new b.L0),f}(this.matrix,this.tint,this.species,a),N);c.receiveShadow=!0,this.plots.push({mesh:c,list:a}),this.far.add(c)}this.group.add(this.far);let O=k.map(()=>[]);for(let a=0;a<u;a++)O[this.species[a]].push(a);O.forEach((a,c)=>{if(!a.length)return;let d=new b.YJ(q(k[c]),new b.p$,a.length);a.forEach((a,b)=>d.instanceMatrix.array.set(this.matrix.subarray(16*a,16*a+16),16*b)),d.frustumCulled=!1,d.castShadow=!0,d.visible=!1,d.userData.kind=c,this.blobs.push(d),this.group.add(d)})}paint(a){let d=new b.Es,e=k.map((c,d)=>{let e=(0,f.H)(a,d);return{pairs:(e.tints??s[d]).map(([a,c])=>[new b.Es(a),new b.Es(c)]),bright:e.dyed?e.bloom?1.4:1.08:t[d],dyed:!!e.dyed}});for(let a=0;a<this.species.length;a++){let{pairs:b,bright:f,dyed:g}=e[this.species[a]],[h,i]=b[Math.floor((0,c.x)(a,5)*b.length)%b.length],j=this.deep[a]>.55?.77+.16*(0,c.x)(a,4):g?.86+.24*(0,c.x)(a,4):.8+.36*(0,c.x)(a,4);d.copy(h).lerp(i,(0,c.x)(a,3)).multiplyScalar(j*f).toArray(this.tint,3*a)}}dress(a){for(let{mesh:b,list:c}of(this.paint(a),this.plots)){let a=b.geometry.getAttribute("aTint");c.forEach((b,c)=>a.setXYZ(c,this.tint[3*b],this.tint[3*b+1],this.tint[3*b+2])),a.needsUpdate=!0}this.impostors.dispose(),this.impostors=this.bake(),this.pictures.color.value=this.impostors.color.texture,this.pictures.relief.value=this.impostors.relief.texture,this.last.set(1/0,0,0)}cellOf(a,b){let d=50*this.side/2,e=a=>(0,c.O)(Math.floor((a+d)/50),0,this.side-1);return e(b)*this.side+e(a)}copy(a,b,c){let d=a.instanceMatrix.array;for(let a=0;a<16;a++)d[16*b+a]=this.matrix[16*c+a];let e=a.instanceColor.array;for(let a=0;a<3;a++)e[3*b+a]=this.tint[3*c+a]}update(a){let{eye:b,way:d,half:e,shade:f}=a;if(4>this.last.distanceTo(b)&&this.looked.dot(d)>.9950041652780258&&e<this.wide+.1&&6>this.lit.distanceTo(f.at))return;this.last.copy(b),this.looked.copy(d),this.lit.copy(f.at),this.wide=e;let[g,h]=[b.x,-b.z],[i,j]=this.reach;this.hole.value.set(b.x,b.y,b.z,j);let l=k.map(()=>0),m=k.map(()=>0),n=k.map(()=>[]),o=50*this.side/2,p=a=>(0,c.O)(Math.floor((a-j+o)/50),0,this.side-1),q=a=>(0,c.O)(Math.floor((a+j+o)/50),0,this.side-1);for(let c=p(h);c<=q(h);c++)for(let d=p(g);d<=q(g);d++)for(let e of this.cells[c*this.side+d]){let[c,d,g]=[this.spots[3*e],this.spots[3*e+1],-this.spots[3*e+2]],h=Math.hypot(c-b.x,d-b.y,g-b.z);if(h>=j)continue;let k=this.species[e],o=Math.max(this.matrix[16*e+5],Math.hypot(this.matrix[16*e],this.matrix[16*e+2])),p=function({at:a,r:b,dir:c},d,e,f,g){let[h,i,j]=[d-a.x,e-a.y,f-a.z],k=h*c.x+i*c.y+j*c.z;return Math.hypot(h-k*c.x,i-k*c.y,j-k*c.z)<b*Math.SQRT2+g}(f,c,d,g,o);!function(a,b,c,d,e,f=0){let[g,h,i]=[b-a.eye.x,c-a.eye.y,d-a.eye.z],j=Math.hypot(g,h,i);if(j<2*e)return!0;let k=Math.min(Math.PI,a.half+f+Math.asin(e/j));return(g*a.way.x+i*a.way.z+Math.abs(h*a.way.y))/j>=Math.cos(k)}(a,c,d,g,o,.22)?p&&n[k].push(e):h<i&&l[k]<700?(this.copy(this.near[k],l[k]++,e),p&&n[k].push(e)):m[k]<2600&&this.copy(this.mid[k],m[k]++,e)}k.forEach((a,b)=>{let c=m[b];for(let a of n[b])c<2600&&this.copy(this.mid[b],c++,a);this.casting[b]=c,y(this.near[b],l[b],l[b]),y(this.mid[b],m[b],c)})}ease(){this.reach[0]*=.6,this.reach[1]*=.55,this.last.set(1/0,0,0)}baking(a){for(let b of(this.far.visible=!a,[...this.near,...this.mid]))b.visible=!a;for(let b of this.blobs)b.visible=a&&!f.c[b.userData.kind].uBare.value}dispose(){for(let a of[...this.near,...this.mid,...this.blobs])a.geometry.dispose(),a.material.dispose(),a.customDepthMaterial?.dispose(),a.dispose();for(let{mesh:a}of this.plots)a.geometry.dispose();this.plots[0]?.mesh.material.dispose(),this.impostors.dispose()}}function y(a,b,c){for(let[d,e]of(a.count=b,[[a.instanceMatrix,16],[a.instanceColor,3]]))d.clearUpdateRanges(),c&&d.addUpdateRange(0,c*e),d.needsUpdate=!0}let z=`
  #ifdef USE_INSTANCING
  {
    vec3 o = instanceMatrix[3].xyz; float gust = .6 + .4 * sin(uTime * .37 + o.x * .021 + o.z * .017);
    vec3 e = vec3(sin(uTime * 1.3 + o.x * .31 + position.y * 3.), 0., sin(uTime * 1.1 + o.z * .27 + position.x * 5.)) * .011
      + vec3(sin(uTime * 4.3 + position.x * 37. + o.x), sin(uTime * 3.7 + position.z * 41.), cos(uTime * 4.9 + position.y * 33.)) * .0035;
    transformed += e * aTone.z * gust;
  }
  #endif`,A=`
varying float vCrown;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
#endif
float crownAt( vec3 p ) {
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
  vec4 k = directionalShadowMatrix[ 2 ] * vec4( p, 1. ); vec3 c = k.xyz / k.w;
  vec2 e = abs( c.xy - .5 ); if ( max( e.x, e.y ) > .499 ) return 1.;
  c.z -= .0006; vec2 d = vec2( 1.7 / float( textureSize( directionalShadowMap[ 2 ], 0 ).x ), 0. );
  return ( texture( directionalShadowMap[ 2 ], c ) * 2. + texture( directionalShadowMap[ 2 ], vec3( c.xy + d.xy, c.z ) ) + texture( directionalShadowMap[ 2 ], vec3( c.xy - d.xy, c.z ) )
    + texture( directionalShadowMap[ 2 ], vec3( c.xy + d.yx, c.z ) ) + texture( directionalShadowMap[ 2 ], vec3( c.xy - d.yx, c.z ) ) ) / 6.;
  #else
  return 1.;
  #endif
}`,B=`
#ifndef LEAF_THRU
#define LEAF_THRU 1.
#endif
#if NUM_DIR_LIGHTS > 0
  {
    float facing = dot( geometryNormal, directLight.direction );
    float thru = .5 * clamp( .5 - facing * .7, 0., 1. ) + .75 * pow( clamp( dot( geometryViewDir, -directLight.direction ), 0., 1. ), 5. );
    reflectedLight.directDiffuse += directionalLights[ 0 ].color * vCrown * gLeaf * uThru * ( thru * mix( .34, 1., sunlit ) * LEAF_THRU + .07 ) * RECIPROCAL_PI;
  }
#endif`;function C(a,c,e,g){let i=new b.aV({map:a.color,roughness:.72,metalness:0,side:b.Vs,alphaTest:.38});return i.alphaToCoverage=!0,i.defines={...i.defines,LEAVES:1},(0,d.m)(i,"( 1. - uBare * .8 ) * .55"),i.onBeforeCompile=b=>{(0,d.A)(b),Object.assign(b.uniforms,f.c[g]),b.uniforms.uRelief={value:a.relief},b.vertexShader=b.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aTone, aSide; varying vec3 vTone, vSide; varying vec2 vBark; uniform float uTime; uniform vec3 uSunDir;").replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>${A}`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vTone = aTone; vBark = uv * vec2(1., length(instanceMatrix[1].xyz));
  vSide = (viewMatrix * instanceMatrix * vec4(aSide, 0.)).xyz;
  vCrown = crownAt(instanceMatrix[3].xyz + vec3(0., instanceMatrix[1].y, 0.) + uSunDir * 2.5);${z}`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTone, vSide; varying vec2 vBark; varying float vCrown; uniform sampler2D uRelief; vec3 gLeaf, gBump; float gWood; uniform vec3 uThru;
${f.w}
${h.I}`).replace("#include <map_fragment>",`
  gWood = step(.5, vTone.y); gBump = vec3(0., 0., 1.); gLeaf = vec3(0.);
  vec2 bx = dFdx(vBark), by = dFdy(vBark);
  if (gWood > .5) {
    vec3 t, r; photo(${c?"M_PINE":"M_BARK"}, vec2(vBark.x * uMat[${c?"M_PINE":"M_BARK"}].w, vBark.y), bx, by, t, r);
    diffuseColor = vec4(${c?"vec3(.165, .108, .078)":"vec3(.185, .155, .125)"} * t * vTone.x, 1.); gBump.xy = r.xy;
  } else {
    vec4 leaf = texture2D(map, vMapUv);
    // 작아 보일 때 잎이 성겨지지 않게 보정한다
    vec2 fx = dFdx(vMapUv) * 2048., fy = dFdy(vMapUv) * 1024.;
    float coarse = max(0., .5 * log2(max(dot(fx, fx), dot(fy, fy))));
    leaf = dressed(leaf, vMapUv, vTone.x, smoothstep(1.6, 3.4, coarse));
    leaf.a *= 1. + coarse * .3;
    // 눈앞을 가리는 잎은 성기게 지운다
    float close = length(vViewPosition);
    if (close < 1.6 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > smoothstep(.55, 1.6, close)) discard;
    vec3 rel = texture2D(uRelief, vMapUv).rgb; gBump = vec3((rel.xy * 2. - 1.) * .75, 1.);
    diffuseColor = vec4(leaf.rgb * vTone.x * mix(.35, 1., rel.b), leaf.a);
  }`).replace("#include <color_fragment>","if (gWood < .5) { diffuseColor.rgb *= vColor.rgb * .7; gLeaf = diffuseColor.rgb; }").replace("#include <normal_fragment_begin>",`
  vec3 normal = normalize(vNormal);
  if (gWood > .5) { normal *= gl_FrontFacing ? 1. : -1.; normal = normalize(normal + vec3(gBump.xy, 0.) * .6); }
  else { vec3 T = normalize(vSide), B = normalize(cross(normal, T)); normal = normalize(normal + T * gBump.x${e?"":" * .6"} + B * gBump.y${e?"":" * .6"}); }
  vec3 nonPerturbedNormal = normal;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>${B}`).replace("#include <aomap_fragment>","#include <aomap_fragment>\n  // 하늘빛도 잎을 비쳐 지난다\n  if (gWood < .5) { reflectedLight.indirectDiffuse *= 1.15 + .95 * vTone.x; reflectedLight.directSpecular *= .3; }\n  reflectedLight.indirectSpecular *= .1 + .4 * vTone.x;")},i.customProgramCacheKey=()=>`foliage ${c} ${e}`,i}function D(a,c){let d=new b.QQ({map:a,alphaTest:.38,side:b.Vs});return d.onBeforeCompile=a=>{Object.assign(a.uniforms,f.c[c]),a.vertexShader=a.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aTone; varying float vWood, vShade;").replace("#include <begin_vertex>","#include <begin_vertex>\nvWood = aTone.y; vShade = aTone.x;"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vWood, vShade;
${f.w}`).replace("#include <map_fragment>","#include <map_fragment>\n if (vWood > .5) diffuseColor.a = 1.; else diffuseColor.a = dressed(diffuseColor, vMapUv, vShade, .3).a;")},d}}]);})()