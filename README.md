# jupyter-codemirror-extras

Extra editor features for JupyterLab 4 and JupyterLite:

- indentation guides
- highlight other occurrences of the selection
- add a cursor above / below with Ctrl/Cmd-Alt-Up/Down
- minimap in the file editor

![file editor](https://raw.githubusercontent.com/DerThorsten/jupyter-codemirror-extras/main/screenshots/file-editor.png)

```
pip install jupyter-codemirror-extras
```

Each feature can be switched off in *Settings → Settings Editor → CodeMirror*.

Demo (together with [jupyter-monokai-theme](https://github.com/DerThorsten/jupyter-monokai-theme)):
https://derthorsten.github.io/jupyter-codemirror-extras/lab/index.html?path=demo.ipynb

## Development

```
pixi run build    # builds the labextension and a wheel in dist/
pixi run lite     # builds the JupyterLite demo site in _site/
```

## Release

Bump the version in `package.json` and `pyproject.toml`, then publish a GitHub
release. CI uploads the wheel to PyPI.
