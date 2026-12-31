# Visual presentations

The presentation files and images live here; reveal.js is a Git submodule at
`revealjs/`. The frontend presentation also uses npm packages for Mermaid and
its syntax highlighting theme.

After cloning the repository, run from the repository root:

```sh
git submodule update --init --recursive
npm ci --prefix visual
python3 -m http.server 8000
```

Open <http://localhost:8000/visual/> for the visual resume or
<http://localhost:8000/visual/fe.html> for the frontend presentation. A local
server is required because the slides load Markdown files.

The submodule is pinned to a specific reveal.js commit. To update it, check out
the desired release in `visual/revealjs`, test both presentations, and stage
the changed submodule pointer in the parent repository.
