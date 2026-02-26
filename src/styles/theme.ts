'use client'

import { createGlobalStyle } from 'styled-components'

export const theme = {
  colors: {
    black: '#0a0608',
    darkGray: '#1e1414',
    red: '#8b1a1a',
    brightRed: '#c0392b',
    gold: '#c9a84c',
    lightGold: '#e8cc7a',
    cream: '#f5ecd7',
    white: '#fdf8f0',
    border: 'rgba(201,168,76,0.25)',
  },
  fonts: {
    display: "'Cinzel Decorative', serif",
    heading: "'Cormorant Garamond', serif",
    body: "'Crimson Pro', Georgia, serif",
  },
}

export type Theme = typeof theme

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    background: ${theme.colors.black};
    color: ${theme.colors.cream};
    font-family: ${theme.fonts.body};
    overflow-x: hidden;
  }

  body::after {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9998;
    opacity: 0.5;
  }

  a { color: inherit; text-decoration: none; }
  button { cursor: pointer; }
  img { max-width: 100%; display: block; }
`