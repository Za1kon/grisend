'use client'

import styled from 'styled-components'
import { theme } from '@/styles/theme'
import { useState, useEffect } from 'react'

const NavBar = styled.nav<{ $scrolled: boolean }>`
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  padding: 1.2rem 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.4s, border-color 0.4s;
  background: ${({ $scrolled }) =>
    $scrolled ? 'rgba(10,6,8,0.97)' : 'linear-gradient(to bottom, rgba(10,6,8,0.9) 0%, transparent 100%)'};
  border-bottom: 1px solid ${({ $scrolled }) => ($scrolled ? theme.colors.border : 'transparent')};
  backdrop-filter: blur(6px);

  @media (max-width: 768px) { padding: 1rem 1.5rem; }
`

const Logo = styled.a`
  font-family: ${theme.fonts.display};
  font-size: 1.4rem;
  color: ${theme.colors.gold};
  letter-spacing: 0.08em;

  @media (max-width: 480px) { font-size: 1.1rem; }
`

const Links = styled.ul<{ $open: boolean }>`
  display: flex;
  gap: 2.5rem;
  list-style: none;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
    background: rgba(10,6,8,0.99);
    backdrop-filter: blur(12px);
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    pointer-events: ${({ $open }) => ($open ? 'all' : 'none')};
    transition: opacity 0.3s;
    z-index: 100;
  }
`

const NavLink = styled.a`
  font-family: ${theme.fonts.heading};
  font-size: 0.95rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${theme.colors.cream};
  position: relative;
  transition: color 0.3s;

  &::after {
    content: '';
    position: absolute;
    bottom: -3px; left: 0;
    width: 0; height: 1px;
    background: ${theme.colors.gold};
    transition: width 0.3s;
  }

  &:hover {
    color: ${theme.colors.gold};
    &::after { width: 100%; }
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }
`

const Hamburger = styled.button<{ $open: boolean }>`
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  z-index: 102;
  padding: 4px;
  position: relative;

  span {
    display: block;
    width: 24px;
    height: 1px;
    background: ${theme.colors.gold};
    transition: all 0.3s;
  }

  ${({ $open }) => $open && `
    span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
    span:nth-child(2) { opacity: 0; }
    span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
  `}

  @media (max-width: 768px) { display: flex; }
`

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <NavBar $scrolled={scrolled}>
      <Logo href="#home">GriSend</Logo>
      <Links $open={open}>
        <li><NavLink href="#home" onClick={handleLinkClick}>Inicio</NavLink></li>
        <li><NavLink href="#about" onClick={handleLinkClick}>Nosotras</NavLink></li>
        <li><NavLink href="#catalog" onClick={handleLinkClick}>Catálogo</NavLink></li>
        <li><NavLink href="#contact" onClick={handleLinkClick}>Contacto</NavLink></li>
      </Links>
      <Hamburger $open={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </Hamburger>
    </NavBar>
  )
}