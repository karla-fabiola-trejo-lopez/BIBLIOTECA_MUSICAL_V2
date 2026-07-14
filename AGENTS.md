# AGENTS.md — Biblioteca Musical

## Stack y Herramientas

- **Create React App** (`react-scripts 5.0.1`), React 19, React Router 7, Axios, Styled Components
- ESLint config inline en `package.json` (extiende `react-app`, `react-app/jest`) — sin `.eslintrc` ni Prettier personalizados
- Sin CI, sin pre-commit hooks, sin GitHub Actions

## Comandos

| Acción | Comando |
|--------|---------|
| Servidor dev | `npm start` (puerto 3000) |
| Tests (modo watch) | `npm test` |
| Build | `npm run build` (salida en `build/`) |

Sin scripts personalizados, sin typecheck, sin linter CLI.

## Estructura del Proyecto

```
src/
  App.js              — componente raíz, URL de TheAudioDB hardcodeada (Oasis)
  index.js            — entrypoint, envuelve App en BrowserRouter
  GlobalStyle.js      — reset global con styled-components
  hooks/useFetch.js   — hook personalizado que usa axios
  components/
    Header/           — encabezado simple con título
    Library/          — lista de favoritos (recibe prop `favoritas`)
    Song/             — lista de álbumes con enlaces a `/song/:idAlbum`
    SongDetail/       — página de detalle, lee `idAlbum` de params de ruta
    SearchBar/        — UI de búsqueda/filtro + agregar a favoritos
    SearchResults/    — código muerto (no importado en App.js)
```

## Notas de Arquitectura

- **Fuente de datos**: TheAudioDB `www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=Oasis` — hardcodeada en `App.js:14-15`. La clave API `2` es la de prueba.
- **Ruteo**: React Router con `<BrowserRouter>` en `index.js`. Dos rutas: `/` (principal) y `/song/:idAlbum` (detalle).
- **Estado de favoritos**: Elevado a `App.js`, se pasa por props a `SearchBar` y `Library`. `SearchBar` llama al callback `onActualizaFavoritas` para actualizar.
- **Estilos**: Mezcla de archivos CSS planos (nomenclatura BEM, ej. `.music-songs__item`) y `styled-components` (solo `GlobalStyle`). La importación de `App.css` está comentada en `App.js:2` pero el archivo persiste.
- **SearchResults.js**: Duplica la lógica de `SearchBar.js` — no está importado en ningún lado. Probablemente código huérfano/muerto.

## Testing

- Usa React Testing Library + jest-dom (configurado en `setupTests.js`)
- Aún no existen archivos de test
- Ejecutar un archivo específico: `npm test -- --testPathPattern=NombreComponente`
