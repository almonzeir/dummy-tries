# sheet.sh <times> <cols> <out>
node lib/render.mjs --stills $1 --scale .5 --blur ${4:-1} && ffmpeg -v error -y -framerate 1 -i build/st/%03d.jpg -vf "scale=360:-1,tile=$2" -frames:v 1 $3
