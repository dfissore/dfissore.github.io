serve:
	bundle exec jekyll s

build:
	bundle exec jekyll b

games:
	npx rollup -c --bundleConfigAsCjs -w --environment GAMES_ONLY:true

install_js_deps:
	npm install && \
	NODE_ENV=production npx rollup -c --bundleConfigAsCjs

build-all:
	$(MAKE) install_js_deps &&\
	$(MAKE) gamse &&\
	$(MAKE) build