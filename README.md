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

## Mehrspieler auf dem eigenen Server

Damit Freunde zuverlässig beitreten können, läuft auf dem Server ein kleiner Spielserver (`relay.js`, ohne Zusatzpakete). Das Spiel erkennt ihn automatisch.

Einmalig einrichten:

```bash
sudo apt install -y nodejs
sudo cp /var/www/holzfaeller/holzfaeller-relay.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now holzfaeller-relay
```

Caddyfile ergänzen:

```
apps.s-net.ipv64.net {
    root * /var/www/holzfaeller
    reverse_proxy /relay/* localhost:8090
    file_server
}
```

Danach `sudo systemctl reload caddy`. Test: `https://apps.s-net.ipv64.net/relay/ping` zeigt `{"ok":1,...}`.

Nach einem `git pull` mit neuer `relay.js`: `sudo systemctl restart holzfaeller-relay`.
