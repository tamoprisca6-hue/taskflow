# Taskflow

Projet complet Frontend HTML + Tailwind CSS + JavaScript et Backend Django.

## Installation locale

1. Ouvre le dossier `Taskflow` avec VSCode
2. Dans le terminal VSCode, va dans le backend :
   ```bash
   cd backend
   ```

3. Crée un environnement virtuel :
   ```bash
   python -m venv venv
   ```

4. Active le venv :
   - Windows : `venv\Scripts\activate`
   - Mac/Linux : `source venv/bin/activate`

5. Installe les dépendances :
   ```bash
   pip install -r requirements.txt
   ```

6. Lance les migrations :
   ```bash
   python manage.py migrate
   ```

7. Crée un superuser pour l'admin :
   ```bash
   python manage.py createsuperuser
   ```

8. Lance le serveur :
   ```bash
   python manage.py runserver
   ```

9. Ouvre http://127.0.0.1:8000

## Structure
```
Taskflow/
├── backend/          # Django
│   ├── taskflow_project/
│   ├── taskflow_app/
│   ├── templates/    # HTML avec Tailwind CDN
│   ├── static/       # CSS + JS
│   └── manage.py
└── frontend/         # Vide, pour maquettes HTML si besoin
```

## Déploiement
Prêt pour Render, Railway, ou PythonAnywhere. N'oublie pas de changer SECRET_KEY et DEBUG=False en prod.
