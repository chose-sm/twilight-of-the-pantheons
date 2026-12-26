// created by Samuel 25.12.2026
// ===== Spoločné uniformy grafiky: plní ich render.js, materiály ich len čítajú =====
import * as T from 'three';
const biela = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), cierna = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); biela.needsUpdate = cierna.needsUpdate = true;
export const TEX1 = biela, TEX0 = cierna;
// EFF: čo má na zvolenej kvalite a rýchlosti počítača bežať (plní render.js): rf odraz, soft drahé mäkké tiene, ao zatienenie, fog hmla; prechod sa volá len keď má bežať
export const EFF = { rf: 0, soft: 0, ao: 0, fog: 0 };
// sunC = farba × intenzita (lineárne); sun.shadow.radius = koľko bodov tieňovej mapy pripadá na 1 m, 0 = lacný filter; blízka/ďaleká rovina tieňa 1 a 110 m; view.warming = práve sa predhrieva, prechody majú bežať, aj keď nič nevidno
// rf odraz (a = 0: nič), rs rozmer obrazovky v bodoch, rH výška zrkadliacej roviny, rK sila odrazu, sunD smer k slnku, sunC farba slnka, wl hladina vody (-999 = bez vody), t čas
export const GX = { rf: { value: cierna }, rs: { value: new T.Vector2(1, 1) }, rH: { value: -999 }, rK: { value: 0 }, sunD: { value: new T.Vector3(0, 1, 0) }, sunC: { value: new T.Color(1, 1, 1) }, wl: { value: -999 }, t: { value: 0 } };
