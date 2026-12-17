serve:
	bundle exec jekyll s

build:
	bundle exec jekyll b

games:
	npx rollup -c --bundleConfigAsCjs -w --environment GAMES_ONLY:true

build-games:
	npx rollup -c --bundleConfigAsCjs --environment GAMES_ONLY:true

install_js_deps:
	npm ci && \
	NODE_ENV=production npx rollup -c --bundleConfigAsCjs

build-all:
	$(MAKE) install_js_deps &&\
	$(MAKE) build-games &&\
	$(MAKE) build