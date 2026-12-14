# Pas à Pas · IA en Python

Pas à Pas est un prototype d’assistance visuelle pour les personnes malvoyantes. Il affiche des détections et les annonce en français. Cette version sert la page et l’API depuis le même serveur Python. Sur Android et iPhone, l’application s’ouvre dans le navigateur et peut être ajoutée à l’écran d’accueil.

## Démarrer sur un ordinateur

Utiliser Python 3.12. L’archive livrée inclut le modèle et l’interface déjà compilée.

Sur Windows, dans le dossier extrait `pas-a-pas-python` :

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn python_ai.api:app --port 3000
```

Sur macOS ou Linux :

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m uvicorn python_ai.api:app --port 3000
```

Ouvrir [http://localhost:3000](http://localhost:3000). Appuyer sur **Activer la caméra** et autoriser l’accès dans le navigateur. Une scène de démonstration est disponible dès l’ouverture. Le modèle est chargé au démarrage de l’API.

## Tester sur Android ou iPhone

1. Déployer le dossier sur un serveur capable d’exécuter Python 3.12. Installer `requirements.txt` et lancer `python -m uvicorn python_ai.api:app --host 0.0.0.0 --port 3000` depuis la racine du projet. Adapter le port au service d’hébergement si nécessaire.
2. Exposer ce service avec une URL **HTTPS** et ouvrir cette URL depuis le téléphone. Le même serveur fournit l’interface et l’API sous `/api/`. Un hébergement de fichiers statiques seul ne peut pas exécuter l’analyse Python.
3. Sous **Android**, ouvrir dans Chrome. Dans son menu, choisir **Installer l’application** ou **Ajouter à l’écran d’accueil**. Sous **iPhone**, ouvrir dans Safari, puis toucher **Partager → Sur l’écran d’accueil → Ajouter**. L’essai peut aussi se faire directement dans le navigateur.

L’accès à la caméra nécessite HTTPS sur téléphone. `localhost` n’est accessible que depuis l’appareil qui héberge le serveur. L’analyse en direct requiert une connexion au serveur, même après l’installation. Une fois l’interface en cache, le mode démo peut être ouvert hors ligne.

## Partie IA

- `python_ai/detector.py` exécute **YOLOX-Nano** via ONNX Runtime, sur processeur. Le modèle préentraîné reconnaît notamment piétons, vélos, voitures, bus, camions, feux de circulation et panneaux stop. Le code Python normalise les cadres dans les coordonnées de l’image, filtre les doublons et fournit les libellés en français.
- `python_ai/crossing.py` recherche des bandes claires répétées pour proposer le repère expérimental « Passage piéton possible ». C’est une heuristique distincte du modèle d’objets.
- `python_ai/api.py` fournit `GET /api/health` et `POST /api/detect`. L’API de détection accepte une image JPEG de 512 Kio au maximum, dont le côté le plus long mesure au plus 640 pixels. Elle renvoie les cadres, les catégories et les directions.
- L’interface capture des images réduites et les envoie à cadence limitée. Le serveur les traite en mémoire sans les enregistrer. Le navigateur n’envoie aucune image en mode démo et coupe la caméra en quittant l’assistance ou en passant en arrière-plan. L’historique reste dans la session du navigateur.

Les directions décrivent la position dans l’image. Le système n’estime ni la distance ni l’état du feu. Les détections peuvent se tromper. Garder les aides habituelles et ne pas utiliser un repère comme signal autorisant à traverser.

## Modifier l’interface

Node.js 22.12 ou une version ultérieure est nécessaire pour modifier le front. Exécuter `npm ci` puis `npm run build` pour régénérer `dist/`. Pour développer avec rechargement automatique, lancer l’API sur le port 8008 et `npm run dev` dans un autre terminal. Vite transmet alors les requêtes `/api/` au serveur Python.

Les poids et leur provenance figurent dans `python_ai/models/`. Les licences des poids, icônes et polices figurent dans `notices/`.
