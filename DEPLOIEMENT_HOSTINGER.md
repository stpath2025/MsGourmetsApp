# Guide de Déploiement - MS Gourmets sur Hostinger VPS

## 📋 Prérequis

Avant de déployer votre site MS Gourmets sur Hostinger VPS, assurez-vous d'avoir :

- Un compte Hostinger avec un VPS activé
- Accès SSH à votre VPS
- Nom de domaine configuré (exemple: msgourmets.fr)
- Clés API Stripe (publique et secrète)

## 🚀 Étapes de Déploiement

### 1. Préparation du VPS Hostinger

```bash
# Connexion SSH à votre VPS
ssh root@your-server-ip

# Mise à jour du système
apt update && apt upgrade -y

# Installation de Node.js (version 20)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt-get install -y nodejs

# Installation de PM2 pour la gestion des processus
npm install -g pm2

# Installation de Nginx
apt install nginx -y

# Installation de PostgreSQL
apt install postgresql postgresql-contrib -y
```

### 2. Configuration de la Base de Données

```bash
# Configuration PostgreSQL
sudo -u postgres psql

# Dans PostgreSQL, créer l'utilisateur et la base
CREATE USER msgourmets WITH PASSWORD 'VotreMotDePasse123!';
CREATE DATABASE msgourmets_db OWNER msgourmets;
GRANT ALL PRIVILEGES ON DATABASE msgourmets_db TO msgourmets;
\q
```

### 3. Déploiement de l'Application

```bash
# Cloner le projet depuis Replit ou votre dépôt Git
git clone [URL_DE_VOTRE_DEPOT] /var/www/msgourmets
cd /var/www/msgourmets

# Installation des dépendances
npm install

# Configuration des variables d'environnement
nano .env.production
```

**Contenu du fichier .env.production :**
```env
NODE_ENV=production
DATABASE_URL=postgresql://msgourmets:VotreMotDePasse123!@localhost:5432/msgourmets_db
SESSION_SECRET=VotreCleSecretePourLesSessions123!
STRIPE_SECRET_KEY=sk_live_VOTRE_CLE_SECRETE_STRIPE
VITE_STRIPE_PUBLIC_KEY=pk_live_VOTRE_CLE_PUBLIQUE_STRIPE
REPL_ID=votre-repl-id
ISSUER_URL=https://replit.com/oidc
REPLIT_DOMAINS=msgourmets.fr,www.msgourmets.fr
```

```bash
# Migration de la base de données
npm run db:push

# Construction de l'application
npm run build

# Configuration des permissions
chown -R www-data:www-data /var/www/msgourmets
chmod -R 755 /var/www/msgourmets
```

### 4. Configuration de PM2

```bash
# Création du fichier PM2
nano ecosystem.config.js
```

**Contenu de ecosystem.config.js :**
```javascript
module.exports = {
  apps: [{
    name: 'msgourmets',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/msgourmets',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/msgourmets/err.log',
    out_file: '/var/log/msgourmets/out.log',
    log_file: '/var/log/msgourmets/combined.log',
    time: true
  }]
};
```

```bash
# Création du dossier de logs
mkdir -p /var/log/msgourmets

# Démarrage avec PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 5. Configuration de Nginx

```bash
# Configuration du site
nano /etc/nginx/sites-available/msgourmets.fr
```

**Contenu de la configuration Nginx :**
```nginx
server {
    listen 80;
    server_name msgourmets.fr www.msgourmets.fr;

    # Redirection HTTPS (après installation SSL)
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name msgourmets.fr www.msgourmets.fr;

    # Certificats SSL (à configurer avec Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/msgourmets.fr/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/msgourmets.fr/privkey.pem;

    # Configuration SSL sécurisée
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES128-SHA256:ECDHE-RSA-AES256-SHA384;
    ssl_prefer_server_ciphers off;

    # Gestion des assets statiques
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        root /var/www/msgourmets/dist;
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    # Proxy vers l'application Node.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Sécurité
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

```bash
# Activation du site
ln -s /etc/nginx/sites-available/msgourmets.fr /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### 6. Installation SSL avec Let's Encrypt

```bash
# Installation de Certbot
apt install certbot python3-certbot-nginx -y

# Obtention du certificat SSL
certbot --nginx -d msgourmets.fr -d www.msgourmets.fr

# Renouvellement automatique
crontab -e
# Ajouter : 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔧 Configuration WooCommerce (Optionnel)

Si vous souhaitez utiliser WooCommerce en parallèle :

### 1. Installation WordPress + WooCommerce

```bash
# Installation dans un sous-répertoire
mkdir /var/www/msgourmets/wordpress
cd /var/www/msgourmets/wordpress

# Téléchargement de WordPress
wget https://wordpress.org/latest.tar.gz
tar -xvf latest.tar.gz
mv wordpress/* .
rm -rf wordpress latest.tar.gz

# Configuration de la base WordPress
mysql -u root -p
CREATE DATABASE wordpress_msgourmets;
GRANT ALL ON wordpress_msgourmets.* TO 'msgourmets'@'localhost';
```

### 2. Configuration Nginx pour WordPress

Ajoutez cette location dans votre configuration Nginx :

```nginx
# Gestion de WordPress/WooCommerce
location /shop-legacy/ {
    alias /var/www/msgourmets/wordpress/;
    index index.php;
    
    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $request_filename;
    }
}
```

### 3. Synchronisation Stripe

Dans WordPress, installer le plugin **WooCommerce Stripe Gateway** et configurer avec les mêmes clés API.

## 📊 Configuration de l'Administration

### 1. Création du Compte Admin

```bash
# Connexion à la base de données
psql -U msgourmets -d msgourmets_db -h localhost

# Mise à jour d'un utilisateur existant pour le rendre admin
UPDATE users SET role = 'admin' WHERE email = 'votre-email@example.com';
```

### 2. Accès au Dashboard Admin

Après déploiement, accédez à : `https://msgourmets.fr/admin`

**Fonctionnalités disponibles :**
- 📦 Gestion des commandes et statuts
- 👥 Gestion des utilisateurs et rôles
- 🍪 Gestion du catalogue de produits
- ⭐ Modération des avis clients
- 📊 Analytics et statistiques
- 📋 Logs d'activité administrateur

## 🔍 Monitoring et Maintenance

### 1. Surveillance avec PM2

```bash
# Status des processus
pm2 status

# Logs en temps réel
pm2 logs msgourmets

# Redémarrage
pm2 restart msgourmets

# Monitoring web (optionnel)
pm2 install pm2-server-monit
```

### 2. Sauvegarde Automatique

```bash
# Script de sauvegarde
nano /usr/local/bin/backup_msgourmets.sh
```

**Contenu du script :**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/msgourmets"

mkdir -p $BACKUP_DIR

# Sauvegarde base de données
pg_dump -U msgourmets -h localhost msgourmets_db > $BACKUP_DIR/db_$DATE.sql

# Sauvegarde fichiers
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/msgourmets --exclude=node_modules

# Nettoyage (garder 7 jours)
find $BACKUP_DIR -type f -mtime +7 -delete

echo "Sauvegarde terminée : $DATE"
```

```bash
# Rendre exécutable et programmer
chmod +x /usr/local/bin/backup_msgourmets.sh
crontab -e
# Ajouter : 0 2 * * * /usr/local/bin/backup_msgourmets.sh
```

## 🛠️ Dépannage Courant

### Problèmes de Connexion Base de Données
```bash
# Vérifier le service PostgreSQL
systemctl status postgresql
systemctl restart postgresql

# Test de connexion
psql -U msgourmets -d msgourmets_db -h localhost
```

### Problèmes de Performance
```bash
# Monitoring des ressources
top
htop
df -h
```

### Problèmes SSL
```bash
# Renouvellement forcé
certbot renew --force-renewal
systemctl reload nginx
```

## 📞 Support

Pour toute question ou problème de déploiement :

1. **Logs de l'application :** `/var/log/msgourmets/`
2. **Logs Nginx :** `/var/log/nginx/`
3. **Logs PostgreSQL :** `/var/log/postgresql/`

## 🎯 Checklist Post-Déploiement

- [ ] Site accessible via HTTPS
- [ ] Base de données fonctionnelle
- [ ] Paiements Stripe opérationnels
- [ ] Dashboard admin accessible
- [ ] Sauvegarde automatique configurée
- [ ] Monitoring en place
- [ ] Certificats SSL auto-renouvelables
- [ ] Permissions fichiers correctes
- [ ] PM2 configuré en startup

---

**🎉 Félicitations ! Votre site MS Gourmets est maintenant déployé en production sur Hostinger VPS !**