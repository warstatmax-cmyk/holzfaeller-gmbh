# Holzfäller GmbH 🌲🪓

Baumfarm-Simulator im Browser: Bäume fällen, Holz verkaufen, Aufträge erfüllen, aufforsten und eine Holzfirma zum Imperium ausbauen. Mit 2D-Ansicht, optionaler 3D-Ansicht und Mehrspieler für bis zu 4 Spieler.

![2D-Ansicht](screenshots/screenshot-2d.png)
![3D-Ansicht](screenshots/screenshot-3d.png)

## Spielen

Das ganze Spiel steckt in einer Datei: `index.html`. Einfach im Browser öffnen oder mit einem Webserver ausliefern. Die 3D-Ansicht lädt Three.js bei Bedarf von cdn.jsdelivr.net, dafür braucht der Browser Internet.

## Auf dem Server (Caddy)

```bash
sudo git clone https://github.com/warstatmax-cmyk/holzfaeller-gmbh.git /var/www/holzfaeller
```

Caddyfile:

```
apps.s-net.ipv64.net {
    root * /var/www/holzfaeller
    file_server
}
```

Aktualisieren:

```bash
cd /var/www/holzfaeller && sudo git pull
```
