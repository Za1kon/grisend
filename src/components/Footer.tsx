'use client'

import styled from 'styled-components'
import { theme } from '@/styles/theme'

const FooterEl = styled.footer`
  text-align: center;
  padding: 3rem 2rem;
  border-top: 1px solid ${theme.colors.border};
  background: ${theme.colors.black};
`

const Logo = styled.p`
  font-family: ${theme.fonts.display};
  font-size: 1.4rem;
  color: ${theme.colors.gold};
  margin-bottom: 0.8rem;
`

const Text = styled.p`
  font-size: 0.82rem;
  color: rgba(245,236,215,0.35);
  letter-spacing: 0.1em;
  font-style: italic;
`

export default function Footer() {
  return (
    <FooterEl>
      <Logo>GriSend</Logo>
      <Text>
        ✦ Vestidos sagrados con amor y devoción ✦<br />
        © {new Date().getFullYear()} GriSend. Todos los derechos reservados.
      </Text>
    </FooterEl>
  )
}