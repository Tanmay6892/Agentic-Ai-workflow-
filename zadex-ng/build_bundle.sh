set -e
cd "$(dirname "$0")"
mkdir -p out/components
# Button and Dropdown menu docs are hand-written; seed them before generating the rest
cp -r ../zadex/project/components/Button ../zadex/project/components/DropdownMenu out/components/
npx ng build >/tmp/ng.log 2>&1 || { cat /tmp/ng.log; exit 1; }
python3 gen_docs.py
HDR=$(python3 -c "import json;print(json.dumps({'format':4,'namespace':'Zadex','components':[{'name':x['name']} for x in json.load(open('out/components/meta.json'))]},separators=(',',':')))")
(echo "/* @ds-bundle: $HDR */"; npx esbuild dist/browser/main.js --format=iife --minify --legal-comments=none) > out/components/bundle.js
(cat node_modules/@angular/cdk/overlay-prebuilt.css; cd src/styles; cat button.css dropdown-menu.css $(ls *.css | grep -vxE 'button.css|dropdown-menu.css')) > out/components/bundle.css
mkdir -p out/components/src
cp src/styles/*.css src/helm/*.ts out/components/src/
rm out/components/src/demo.css
