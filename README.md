# React text selection handler

Library used to handle text selections. Selected text will return with contents, and rectangles for the region selected.

## Demo

You can see how the library works by running

```
yarn build-test-app
```

This will build the app in `/e2e/build_test_app/index.htm`. This file will open a page with a basic usage of this library. You can also check `/e2e/test_app/src/App.tsx` for an example of how to implement the library.

## Customizing highlights

Pass a React `CSSProperties` object as the optional `style` prop on
`Highlight` to customize each selection rectangle.

```tsx
<Highlight
  textSelection={currentSelection}
  color="yellow"
  style={{ opacity: 0.8, borderRadius: 3, mixBlendMode: 'multiply' }}
/>
```

The style object is merged over the default rectangle styles (including the
`color` prop's background color), so only specified properties are changed.
Omitting `style` preserves the default appearance and selection geometry.
