'use client'

import styled, { keyframes } from 'styled-components'
import { theme } from '@/styles/theme'

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
`

const rotateSlow = keyframes`
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to   { transform: translate(-50%, -50%) rotate(360deg); }
`

const floatAnim = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50%       { transform: translateY(-18px) rotate(6deg); }
`

const scrollPulse = keyframes`
  0%, 100% { transform: scaleY(1); opacity: 1; }
  50%       { transform: scaleY(0.4); opacity: 0.3; }
`

const Section = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse 65% 60% at 20% 50%, rgba(139,26,26,0.4) 0%, transparent 60%),
    radial-gradient(ellipse 55% 65% at 80% 30%, rgba(201,168,76,0.12) 0%, transparent 60%),
    radial-gradient(ellipse 50% 80% at 50% 100%, rgba(139,26,26,0.25) 0%, transparent 60%),
    ${theme.colors.black};
`

const Ornament = styled.div`
  position: absolute;
  width: 580px; height: 580px;
  border: 1px solid rgba(201,168,76,0.1);
  border-radius: 50%;
  top: 50%; left: 50%;
  animation: ${rotateSlow} 35s linear infinite;

  &::before {
    content: '';
    position: absolute;
    inset: 40px;
    border: 1px solid rgba(201,168,76,0.07);
    border-radius: 50%;
  }
  &::after {
    content: '';
    position: absolute;
    inset: 80px;
    border: 1px solid rgba(201,168,76,0.04);
    border-radius: 50%;
  }

  @media (max-width: 768px) { width: 360px; height: 360px; }
`

const Deco = styled.span<{
  $delay?: string
  $size?: string
  $top?: string
  $left?: string
  $right?: string
  $bottom?: string
}>`
  position: absolute;
  font-size: ${({ $size }) => $size || '7rem'};
  color: rgba(201,168,76,0.12);
  user-select: none;
  animation: ${floatAnim} 7s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay || '0s'};
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};
  bottom: ${({ $bottom }) => $bottom};

  @media (max-width: 768px) { display: none; }
`

const Content = styled.div`
  text-align: center;
  z-index: 2;
  padding: 2rem;
  animation: ${fadeUp} 1.2s ease both;
`

const Eyebrow = styled.p`
  font-family: ${theme.fonts.heading};
  font-size: 0.82rem;
  letter-spacing: 0.55em;
  text-transform: uppercase;
  color: ${theme.colors.gold};
  margin-bottom: 1.5rem;
  animation: ${fadeUp} 1.2s 0.15s ease both;
`

const Title = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: clamp(3.2rem, 9vw, 7rem);
  font-weight: 900;
  line-height: 1.05;
  color: ${theme.colors.white};
  text-shadow:
    0 0 80px rgba(201,168,76,0.25),
    0 0 180px rgba(139,26,26,0.4);
  margin-bottom: 0.8rem;
  animation: ${fadeUp} 1.2s 0.25s ease both;

  span {
    color: ${theme.colors.gold};
    display: block;
  }
`

const Subtitle = styled.p`
  font-family: ${theme.fonts.heading};
  font-style: italic;
  font-size: clamp(1.05rem, 2.5vw, 1.45rem);
  color: rgba(245,236,215,0.65);
  margin-bottom: 3rem;
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.7;
  animation: ${fadeUp} 1.2s 0.35s ease both;
`

const CTAs = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: ${fadeUp} 1.2s 0.45s ease both;
`

const PrimaryBtn = styled.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: ${theme.colors.red};
  color: ${theme.colors.cream};
  font-family: ${theme.fonts.heading};
  font-size: 0.95rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  border: 1px solid ${theme.colors.brightRed};
  transition: all 0.4s;

  &:hover {
    background: ${theme.colors.brightRed};
    box-shadow: 0 0 35px rgba(192,57,43,0.5);
    transform: translateY(-3px);
  }
`

const OutlineBtn = styled.a`
  display: inline-block;
  padding: 1rem 2.5rem;
  background: transparent;
  color: ${theme.colors.gold};
  font-family: ${theme.fonts.heading};
  font-size: 0.95rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  border: 1px solid ${theme.colors.gold};
  transition: all 0.4s;

  &:hover {
    background: rgba(201,168,76,0.1);
    box-shadow: 0 0 30px rgba(201,168,76,0.2);
    transform: translateY(-3px);
  }
`

const ScrollHint = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  color: rgba(201,168,76,0.45);
  font-family: ${theme.fonts.heading};
  font-size: 0.7rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  animation: ${fadeUp} 1.2s 1s ease both;
`

const ScrollLine = styled.div`
  width: 1px; height: 45px;
  background: linear-gradient(to bottom, ${theme.colors.gold}, transparent);
  animation: ${scrollPulse} 2.2s ease-in-out infinite;
`

export default function Hero() {
  return (
    <Section id="home">
      <Ornament />
      <Deco $top="8%" $left="4%" $size="9rem" $delay="0s">☩</Deco>
      <Deco $top="12%" $right="6%" $size="5rem" $delay="2s">✦</Deco>
      <Deco $bottom="18%" $left="8%" $size="6rem" $delay="4s">☩</Deco>
      <Deco $bottom="15%" $right="4%" $size="11rem" $delay="1s">✦</Deco>

      <Content>
        <Eyebrow>✦ Vestidos Sagrados ✦</Eyebrow>
        <Title>
          Gri<span>Send</span>
        </Title>
        <Subtitle>
          Vestidos de fe, luz y devoción.<br />
          Umbanda · Candomblé · Tradición
        </Subtitle>
        <CTAs>
          <PrimaryBtn href="#catalog">Ver Catálogo</PrimaryBtn>
          <OutlineBtn href="#contact">Consultar</OutlineBtn>
        </CTAs>
      </Content>

      <ScrollHint>
        <ScrollLine />
        <span>Explorar</span>
      </ScrollHint>
    </Section>
  )
}