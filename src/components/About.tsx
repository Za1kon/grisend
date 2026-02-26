'use client'

import styled from 'styled-components'
import { theme } from '@/styles/theme'

const Section = styled.section`
  padding: 8rem 2rem;
  background:
    radial-gradient(ellipse 75% 50% at 100% 50%, rgba(139,26,26,0.18) 0%, transparent 60%),
    ${theme.colors.black};
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 5rem;
`

const Tag = styled.span`
  font-family: ${theme.fonts.heading};
  font-size: 0.78rem;
  letter-spacing: 0.55em;
  text-transform: uppercase;
  color: ${theme.colors.gold};
  display: block;
  margin-bottom: 1rem;
`

const Title = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(1.7rem, 4vw, 2.8rem);
  color: ${theme.colors.white};
  line-height: 1.2;
`

const Divider = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;

  &::before, &::after {
    content: '';
    height: 1px;
    width: 80px;
    background: linear-gradient(to right, transparent, ${theme.colors.gold});
  }
  &::after { background: linear-gradient(to left, transparent, ${theme.colors.gold}); }
  span { color: ${theme.colors.gold}; font-size: 1.1rem; }
`

const Grid = styled.div`
  max-width: 980px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`

const TextCol = styled.div`
  p {
    font-size: 1.15rem;
    line-height: 1.95;
    color: rgba(245,236,215,0.78);
    margin-bottom: 1.5rem;
    font-weight: 300;

    em {
      color: ${theme.colors.lightGold};
      font-style: italic;
    }
  }
`

const ColorBadges = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  margin-top: 2rem;
`

const Badge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 1rem;
  border: 1px solid ${theme.colors.border};
  font-family: ${theme.fonts.heading};
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${theme.colors.cream};
`

const ColorDot = styled.div<{ $color: string; $border?: string }>`
  width: 10px; height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: ${({ $border }) => $border || 'none'};
`

const VisualCol = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) { display: none; }
`

const Frame = styled.div`
  width: 280px; height: 380px;
  border: 1px solid ${theme.colors.border};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at center, rgba(139,26,26,0.25) 0%, transparent 70%);

  &::before {
    content: '✦';
    position: absolute;
    top: -14px; left: 50%;
    transform: translateX(-50%);
    color: ${theme.colors.gold};
    font-size: 1.2rem;
    background: ${theme.colors.black};
    padding: 0 1rem;
  }
`

const Symbol = styled.span`
  font-size: 8rem;
  color: rgba(201,168,76,0.25);
`

const colors = [
  { dot: '#fdfcfb', border: '1px solid #666', label: 'Oxalá' },
  { dot: '#c0392b', label: 'Xangó' },
  { dot: '#111', border: '1px solid #555', label: 'Exú' },
  { dot: '#1a6fa8', label: 'Iemanjá' },
  { dot: '#f4d03f', label: 'Oxum' },
]

export default function About() {
  return (
    <Section id="about">
      <Header>
        <Tag>✦ Nuestra historia ✦</Tag>
        <Title>El origen de GriSend</Title>
        <Divider><span>☩</span></Divider>
      </Header>

      <Grid>
        <TextCol>
          <p>
            En <em>GriSend</em> nacemos de la devoción y el respeto por las tradiciones sagradas del
            Candomblé y la Umbanda, trayendo vestidos que honran la energía de los Orixás y los Santos.
          </p>
          <p>
            Cada pieza es confeccionada con amor y dedicación, eligiendo telas y colores que respetan el
            lenguaje sagrado de cada entidad: el blanco de Oxalá, el rojo de Xangó, el negro de Exú,
            el azul de Iemanjá.
          </p>
          <p>
            Trabajamos con personas que buscan vestirse con <em>fe, identidad y belleza</em> para sus
            rituales, fiestas y ceremonias.
          </p>

          <ColorBadges>
            {colors.map((c) => (
              <Badge key={c.label}>
                <ColorDot $color={c.dot} $border={c.border} />
                {c.label}
              </Badge>
            ))}
          </ColorBadges>
        </TextCol>

        <VisualCol>
          <Frame>
            <Symbol>⚜</Symbol>
          </Frame>
        </VisualCol>
      </Grid>
    </Section>
  )
}