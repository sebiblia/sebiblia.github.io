# Tamaños estándar PWA + Apple Touch Icon
for s in 180 192 512; do
  magick icon-source.png -resize ${s}x${s} "icons/icon-${s}.png"
done

# Variante maskable (con margen de seguridad en fondo azul oscuro)
magick icon-source.png -resize 410x410 -gravity center -background "#0b1b48" -extent 512x512 "icons/icon-512-maskable.png"

# Favicon multi-tamaño
magick icon-source.png -define icon:auto-resize=48,32,16 favicon.ico
