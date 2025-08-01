# Portfolio Développeuse Web - 2ème année universitaire

## 📋 Description
Portfolio professionnel et moderne pour une développeuse web en 2ème année d'université, utilisant HTML5, Bootstrap 5, CSS3 et JavaScript vanilla.

## 🚀 Fonctionnalités
- ✅ Design moderne et responsive
- ✅ Animations fluides et micro-interactions
- ✅ Formulaire de contact fonctionnel avec envoi d'email
- ✅ Navigation sticky avec smooth scrolling
- ✅ Section projets avec 6 exemples
- ✅ Compétences organisées par catégories
- ✅ Timeline de formation interactive
- ✅ Particules animées en arrière-plan

## 📧 Configuration EmailJS

### Étape 1 : Créer un compte EmailJS
1. Allez sur [EmailJS.com](https://www.emailjs.com/)
2. Cliquez sur "Sign Up" et créez un compte avec : **alfrede2005@gmail.com**

### Étape 2 : Configurer un service email
1. Dans votre dashboard EmailJS, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez **Gmail** (recommandé)
4. Connectez votre compte email : **alfrede2005@gmail.com**
5. Notez votre **Service ID** (ex: `service_abc123`)

### Étape 3 : Créer un template email
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

```
Sujet: Nouveau message du portfolio - {{subject}}

Nom: {{from_name}}
Email: {{from_email}}
Sujet: {{subject}}

Message:
{{message}}

---
Envoyé depuis votre portfolio web
Destinataire: alfrede2005@gmail.com
```

4. Notez votre **Template ID** (ex: `template_abc123`)

### Étape 4 : Récupérer votre clé publique
1. Allez dans "Account" → "API Keys"
2. Copiez votre **Public Key** (ex: `user_abc123def456ghi789`)

### Étape 5 : Configurer le code
Dans `script.js`, remplacez les valeurs par défaut :

```javascript
// Dans la fonction initEmailJS()
const EMAILJS_PUBLIC_KEY = 'user_abc123def456ghi789'; // Votre clé publique
const EMAILJS_SERVICE_ID = 'service_abc123'; // Votre Service ID
const EMAILJS_TEMPLATE_ID = 'template_abc123'; // Votre Template ID
```

### Étape 6 : Tester
1. Rechargez votre page
2. Testez le formulaire de contact
3. Vérifiez votre email : **alfrede2005@gmail.com**

## 🔧 Configuration rapide

Si vous avez déjà un compte EmailJS, voici les étapes rapides :

1. **Service ID** : Copiez depuis Email Services
2. **Template ID** : Copiez depuis Email Templates  
3. **Public Key** : Copiez depuis API Keys
4. **Remplacez** dans `script.js`
5. **Rechargez** la page

## 📧 Email de récupération

Tous les messages du formulaire de contact seront envoyés à : **alfrede2005@gmail.com**

## 🛠️ Installation et utilisation

### Option 1 : Utilisation locale
1. Téléchargez tous les fichiers
2. Configurez EmailJS selon les étapes ci-dessus
3. Ouvrez `index.html` dans votre navigateur

### Option 2 : Déploiement en ligne
1. Uploadez les fichiers sur votre hébergeur (GitHub Pages, Netlify, etc.)
2. Configurez EmailJS
3. Votre portfolio sera accessible en ligne

## 📁 Structure des fichiers
```
portfolio/
├── index.html          # Structure HTML principale
├── styles.css          # Styles CSS et animations
├── script.js           # Fonctionnalités JavaScript
└── README.md           # Ce fichier
```

## 🎨 Personnalisation

### Couleurs
Modifiez les variables CSS dans `styles.css` :
```css
:root {
    --primary-color: #6366f1;    /* Couleur principale */
    --accent-color: #f59e0b;     /* Couleur d'accent */
    --text-dark: #1e293b;        /* Texte principal */
    /* ... autres couleurs */
}
```

### Contenu
- **Informations personnelles** : Modifiez dans `index.html`
- **Projets** : Remplacez par vos propres réalisations
- **Compétences** : Ajustez selon votre niveau
- **Contact** : Ajoutez vos vraies informations

### Images
- Remplacez les icônes Font Awesome par vos propres images
- Ajoutez des captures d'écran de vos projets
- Incluez votre photo professionnelle

## 📱 Responsive Design
Le portfolio est entièrement responsive et s'adapte à :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)

## 🔧 Technologies utilisées
- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec variables CSS
- **JavaScript** : Interactivité et animations
- **Bootstrap 5** : Framework CSS responsive
- **Font Awesome** : Icônes
- **EmailJS** : Envoi d'emails côté client

## 📈 SEO et Performance
- ✅ Meta tags optimisés
- ✅ Structure sémantique HTML5
- ✅ Images optimisées
- ✅ Code minifié et optimisé
- ✅ Temps de chargement rapide

## 🎯 Fonctionnalités avancées
- **Animations au scroll** : Intersection Observer API
- **Typing effect** : Animation d'écriture dynamique
- **Particules** : Effet visuel en arrière-plan
- **Notifications** : Système de feedback utilisateur
- **Accessibilité** : Navigation clavier et focus

## 🐛 Dépannage EmailJS

### Problème : "Email not sent"
1. Vérifiez que votre clé publique est correcte
2. Assurez-vous que votre service email est connecté
3. Vérifiez que votre template existe
4. Consultez la console du navigateur pour les erreurs

### Problème : "Service not found"
1. Vérifiez votre Service ID
2. Assurez-vous que le service est actif dans EmailJS

### Problème : "Template not found"
1. Vérifiez votre Template ID
2. Assurez-vous que le template est publié

## 📞 Support
Pour toute question ou problème :
1. Consultez la [documentation EmailJS](https://www.emailjs.com/docs/)
2. Vérifiez la console du navigateur pour les erreurs
3. Testez avec des données simples

## 📄 Licence
Ce projet est sous licence MIT. Vous êtes libre de l'utiliser et de le modifier selon vos besoins.

---

**🎉 Votre portfolio est maintenant prêt à recevoir de vrais messages ! 🎉** 