.PHONY: test build serve clean

test:
	node tests/gen.test.js

build:
	python3 build.py || python build.py

serve:
	python3 -m http.server 8080 -d site || python -m http.server 8080 -d site

clean:
	rm -rf site/__pycache__
