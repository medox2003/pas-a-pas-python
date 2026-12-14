import footprints from 'lucide/icons/footprints.svg?raw';
import scanLine from 'lucide/icons/scan-line.svg?raw';
import history from 'lucide/icons/history.svg?raw';
import settings from 'lucide/icons/settings.svg?raw';
import smartphone from 'lucide/icons/smartphone.svg?raw';
import arrowUpRight from 'lucide/icons/arrow-up-right.svg?raw';
import shieldCheck from 'lucide/icons/shield-check.svg?raw';
import camera from 'lucide/icons/camera.svg?raw';
import video from 'lucide/icons/video.svg?raw';
import volume2 from 'lucide/icons/volume-2.svg?raw';
import volumeX from 'lucide/icons/volume-x.svg?raw';
import listFilter from 'lucide/icons/list-filter.svg?raw';
import audioLines from 'lucide/icons/audio-lines.svg?raw';
import info from 'lucide/icons/info.svg?raw';
import trash2 from 'lucide/icons/trash-2.svg?raw';
import play from 'lucide/icons/play.svg?raw';
import x from 'lucide/icons/x.svg?raw';
import carFront from 'lucide/icons/car-front.svg?raw';
import person from 'lucide/icons/person-standing.svg?raw';
import signpost from 'lucide/icons/signpost.svg?raw';
import triangleAlert from 'lucide/icons/triangle-alert.svg?raw';
import square from 'lucide/icons/square.svg?raw';
import rectangles from 'lucide/icons/align-justify.svg?raw';

const icons = { footprints, 'scan-line': scanLine, history, settings, smartphone,
  'arrow-up-right': arrowUpRight, 'shield-check': shieldCheck, camera, video, 'volume-2': volume2,
  'volume-x': volumeX, 'list-filter': listFilter, 'audio-lines': audioLines, info, 'trash-2': trash2,
  play, x, 'car-front': carFront, 'person-standing': person, signpost, 'triangle-alert': triangleAlert,
  square, 'align-justify': rectangles };

export function paintIcon(node, name) {
  node.innerHTML = icons[name];
  node.setAttribute('aria-hidden', 'true');
}
