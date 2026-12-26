// created by Samuel 25.12.2026
// ===== Mäkké tiene: ostré pri dotyku, rozmazané ďalej od predmetu =====
import * as T from 'three';
// sun.shadow.radius = koľko bodov tieňovej mapy pripadá na 1 m (zapne mäkké tiene bez nového prekladu shaderov), 0 = pôvodný lacný filter; hĺbka mapy je 109 m
const HLA = 'float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {', OKRAJ = 'bool frustumTest = inFrustum && shadowCoord.z <= 1.0;', TEST = 'if ( frustumTest ) {', ROH = 'shadowCoord.z += shadowBias;';
// Bez náhodného šumu: váhy sa počítajú presne od stredov bodov mapy, preto je okraj hladký a pri chôdzi nebliká.
// Postavy (POSTAVA z mesh.js) a lístie (obojstranné materiály) ostávajú pri lacnom filtri: na drobných listoch rozdiel nevidno a stálo by najviac.
// Rovina plochy (sklon hĺbky sk) sa odčíta pri každej vzorke, takže sa plocha sama nezatieňuje.
const KOD = `
	float tnZ( sampler2D m, ivec2 p ) { return unpackRGBAToDepth( texelFetch( m, clamp( p, ivec2( 0 ), textureSize( m, 0 ) - 1 ), 0 ) ); }
	float tnS( sampler2D m, vec2 ms, vec3 q, vec2 sk, float bm ) {
		vec2 p = q.xy * ms - .5; ivec2 c = ivec2( floor( p / 3. ) ) * 3; float zb = 0., n = 0., W = 0.;
		for ( int y = - 6; y <= 9; y += 3 ) for ( int x = - 6; x <= 9; x += 3 ) { ivec2 t = c + ivec2( x, y ); vec2 o = vec2( t ) - p; float g = max( 0., 1. - dot( o, o ) / 64. ), d; if ( g > 0. ) { d = q.z + dot( sk, o ) - tnZ( m, t ) - .0001; W += g; if ( d > 0. ) { zb += d * g; n += g; } } }
		if ( n <= 0. ) return 1.; if ( n > W * .9999 ) return 0.;
		float w = clamp( zb / n * 109. * .04 * bm, 1.6, 8. ), s = 0., e = .00005 * w; int R = int( ceil( w ) ), k = w > 4. ? 2 : 1; W = 0.; c = ivec2( floor( p / float( k ) ) ) * k; if ( k > 1 ) R += R & 1;
		for ( int y = k - R; y <= R; y += k ) for ( int x = k - R; x <= R; x += k ) { ivec2 t = c + ivec2( x, y ); vec2 o = vec2( t ) - p; float g = max( 0., 1. - dot( o, o ) / ( w * w ) ); if ( g > 0. ) { g *= g; W += g; s += g * smoothstep( - e, e, tnZ( m, t ) - q.z - dot( sk, o ) + e ); } }
		return s / W;
	}
`;
export function installShadows() {
  const C = T.ShaderChunk, k = 'shadowmap_pars_fragment', s = C[k]; if (s.includes('tnS(')) return true;
  if ([HLA, OKRAJ, TEST, ROH].some(x => s.split(x).length !== 2)) { console.error('TIENE: súbor three.js má iný text tieňov (čakaná verzia 0.170, je ' + T.REVISION + '), mäkké tiene sú vypnuté'); return false; }
  C[k] = s.replace(HLA, () => KOD + HLA).replace(ROH, () => `
		vec3 tnX = dFdx( shadowCoord.xyz ), tnY = dFdy( shadowCoord.xyz ); float tnD = tnX.x * tnY.y - tnX.y * tnY.x; vec2 tnK = abs( tnD ) < 1e-14 ? vec2( 0. ) : vec2( tnX.z * tnY.y - tnY.z * tnX.y, tnY.z * tnX.x - tnX.z * tnY.x ) / tnD / shadowMapSize; tnK = clamp( tnK, - .003, .003 );
		` + ROH).replace(TEST, () => '\n#ifdef POSTAVA\n#define LACNY\n#endif\n#ifdef DOUBLE_SIDED\n#define LACNY\n#endif\n#ifndef LACNY\n		if ( frustumTest && shadowRadius > 1.5 ) shadow = tnS( shadowMap, shadowMapSize, vec3( shadowCoord.xy, shadowCoord.z - shadowBias - .00005 - .3 * max( abs( tnK.x ), abs( tnK.y ) ) ), tnK, shadowRadius ); else\n#endif\n		' + TEST);
  return true;
}
