// Every photo is the client's own job photo. Alt text describes what is actually in the picture.
import pipeTrench from '../assets/photos/trench-tap-brick-wall.jpg';
import orangeFitting from '../assets/photos/trench-orange-fitting.jpg';
import relining from '../assets/photos/relining-setup-tarp.jpg';
import bathroomVanity from '../assets/photos/bathroom-vanity.jpg';
import valveCabinet from '../assets/photos/valve-cabinet.jpg';
import downpipe from '../assets/photos/downpipe-tank.jpg';
import drainInterior from '../assets/photos/drain-pipe-interior.jpg';
import hotWaterKitchen from '../assets/photos/hot-water-units-kitchen.jpg';
import backflowTop from '../assets/photos/backflow-valve-topdown.jpg';
import backflowBench from '../assets/photos/backflow-under-bench.jpg';
import underSink from '../assets/photos/under-sink-trap.jpg';
import kitchenSink from '../assets/photos/commercial-kitchen-sink.jpg';
import accessibleBathroom from '../assets/photos/accessible-bathroom.jpg';
import balancingValves from '../assets/photos/balancing-valves.jpg';
import roofVent from '../assets/photos/roof-vent.jpg';
import leakTimber from '../assets/photos/leak-timber-pipe.jpg';
import leakHand from '../assets/photos/leak-yellow-pipe-hand.jpg';
import meterTrench from '../assets/photos/water-meter-trench.jpg';
import pumpStation from '../assets/photos/pump-station-jetting.jpg';
import hoseValve from '../assets/photos/trench-hose-valve.jpg';
import cameraMonitor from '../assets/photos/camera-monitor-pipe.jpg';

const p = (src: ImageMetadata, alt: string) => ({ src, alt });

export const photos = {
  pipeTrench: p(pipeTrench, 'Blue and orange pipe running from a tap at a brick wall into a dug trench'),
  orangeFitting: p(orangeFitting, 'Orange fitting on black pipe in a muddy trench'),
  relining: p(relining, 'Relining equipment with a blue hose set up on a blue tarp'),
  bathroomVanity: p(bathroomVanity, 'Bathroom vanity with a stone-look top and a bowl sink'),
  valveCabinet: p(valveCabinet, 'Pipework and valves inside a metal cabinet'),
  downpipe: p(downpipe, 'White downpipe running into a water tank beside a metal shed'),
  drainInterior: p(drainInterior, 'Inside of a drain pipe with heavy build-up on the walls'),
  hotWaterKitchen: p(hotWaterKitchen, 'Two wall-mounted hot water units above a commercial sink'),
  backflowTop: p(backflowTop, 'Top-down view of a white and red valve fitting'),
  backflowBench: p(backflowBench, 'Backflow prevention device with blue-handled valves under a bench'),
  underSink: p(underSink, 'White trap and tapware under a bathroom basin'),
  kitchenSink: p(kitchenSink, 'Stainless steel commercial kitchen sink with a spray tap'),
  accessibleBathroom: p(accessibleBathroom, 'Accessible toilet with grab rails in a tiled bathroom'),
  balancingValves: p(balancingValves, 'Brass balancing valves with red handles and tags on lagged pipes'),
  roofVent: p(roofVent, 'Roof vent cap on a metal roof'),
  leakTimber: p(leakTimber, 'Yellow pipe clipped to a water-stained timber beam'),
  leakHand: p(leakHand, 'Hand holding a yellow pipe up close'),
  meterTrench: p(meterTrench, 'Water meter and brass valve in a dug trench'),
  pumpStation: p(pumpStation, 'High-pressure water jet working inside an open pit'),
  hoseValve: p(hoseValve, 'Garden hose connected to a blue valve in a trench'),
  cameraMonitor: p(cameraMonitor, 'Drain camera monitor showing the inside of a pipe'),
} as const;

export type PhotoKey = keyof typeof photos;

// Photos rated Good in the Extraction Report (gallery page)
export const galleryKeys: PhotoKey[] = [
  'pumpStation', 'drainInterior', 'pipeTrench', 'meterTrench', 'valveCabinet', 'backflowBench', 'hotWaterKitchen',
  'orangeFitting', 'relining', 'balancingValves', 'kitchenSink', 'leakTimber', 'underSink', 'backflowTop',
  'accessibleBathroom', 'bathroomVanity', 'roofVent', 'downpipe', 'hoseValve',
];
// Home page track (SC4)
export const trackKeys: PhotoKey[] = ['relining', 'backflowBench', 'hotWaterKitchen', 'kitchenSink', 'balancingValves', 'leakTimber', 'roofVent', 'hoseValve'];
