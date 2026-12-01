# jupyter-codemirror-extras

Extra editor features for JupyterLab 4 and JupyterLite:

- indentation guides
- highlight other occurrences of the selection
- add a cursor above / below with Ctrl/Cmd-Alt-Up/Down
- minimap in the file editor

```
pip install jupyter-codemirror-extras
```

Each feature can be switched off in *Settings → Settings Editor → CodeMirror*.

Demo: https://derthorsten.github.io/nicelite/

## Development

```
pixi run build    # builds the labextension and a wheel in dist/
```

## Release

Bump the version in `package.json` and `pyproject.toml`, then publish a GitHub
release. CI uploads the wheel to PyPI.
