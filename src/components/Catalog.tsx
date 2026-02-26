'use client'

import styled from 'styled-components'
import { theme } from '@/styles/theme'
import { Product, ProductColor, ContactInfo, urlFor } from '@/lib/sanity'
import { useState } from 'react'
import Image from 'next/image'

const Section = styled.section`
  padding: 8rem 2rem;
  background:
    radial-gradient(ellipse 60% 40% at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 60%),
    ${theme.colors.darkGray};
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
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
  span { color: ${theme.colors.gold}; }
`

const Filters = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
`

const FilterBtn = styled.button<{ $active: boolean }>`
  padding: 0.5rem 1.5rem;
  border: 1px solid ${({ $active }) => ($active ? theme.colors.brightRed : theme.colors.border)};
  background: ${({ $active }) => ($active ? theme.colors.red : 'transparent')};
  color: ${theme.colors.cream};
  font-family: ${theme.fonts.heading};
  font-size: 0.88rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  transition: all 0.3s;

  &:hover {
    background: ${theme.colors.red};
    border-color: ${theme.colors.brightRed};
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`

const Card = styled.div`
  background: ${theme.colors.black};
  border: 1px solid ${theme.colors.border};
  position: relative;
  overflow: hidden;
  transition: transform 0.4s, box-shadow 0.4s;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(139,26,26,0.3), 0 0 0 1px rgba(201,168,76,0.35);
  }
`

const ImgWrapper = styled.div`
  width: 100%;
  aspect-ratio: 3/4;
  position: relative;
  background: ${theme.colors.darkGray};
`

const Placeholder = styled.div`
  width: 100%;
  aspect-ratio: 3/4;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  color: rgba(201,168,76,0.2);
  background: radial-gradient(ellipse at center, rgba(139,26,26,0.15) 0%, transparent 70%);
`

const OrixaBadge = styled.span`
  position: absolute;
  top: 1rem; left: 1rem;
  background: ${theme.colors.red};
  color: ${theme.colors.cream};
  font-family: ${theme.fonts.heading};
  font-size: 0.72rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  padding: 0.3rem 0.8rem;
  z-index: 2;
`

const CardInfo = styled.div`
  padding: 1.5rem;
  border-top: 1px solid ${theme.colors.border};
`

const CardName = styled.h3`
  font-family: ${theme.fonts.display};
  font-size: 0.8rem;
  color: ${theme.colors.white};
  margin-bottom: 0.5rem;
  line-height: 1.4;
`

const CardDesc = styled.p`
  font-size: 0.9rem;
  color: rgba(245,236,215,0.55);
  font-style: italic;
  line-height: 1.5;
  margin-bottom: 1rem;
`

const Sizes = styled.div`
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`

const SizeTag = styled.span`
  padding: 0.2rem 0.55rem;
  border: 1px solid rgba(201,168,76,0.3);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  color: ${theme.colors.gold};
`

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Price = styled.span`
  font-family: ${theme.fonts.display};
  font-size: 1.05rem;
  color: ${theme.colors.gold};
`

const InquireBtn = styled.a`
  padding: 0.5rem 1.2rem;
  background: ${theme.colors.red};
  color: ${theme.colors.cream};
  font-family: ${theme.fonts.heading};
  font-size: 0.82rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: background 0.3s;

  &:hover { background: ${theme.colors.brightRed}; }
`

const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 5rem 2rem;
  color: rgba(245,236,215,0.35);

  .icon { font-size: 4rem; margin-bottom: 1rem; }
  p { font-style: italic; font-size: 1.1rem; }
`

const COLOR_ICON: Record<ProductColor, string> = {
  white: '🤍',
  red: '❤️',
  black: '🖤',
  blue: '💙',
  yellow: '💛',
  green: '💚',
  other: '✨',
}

const FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'white', label: 'Blancos' },
  { key: 'red', label: 'Rojos' },
  { key: 'black', label: 'Negros' },
  { key: 'blue', label: 'Azules' },
  { key: 'yellow', label: 'Amarillos' },
]

interface Props {
  products: Product[]
  contact: ContactInfo | null
}

export default function Catalog({ products, contact }: Props) {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? products
    : products.filter((p) => p.color === filter)

  return (
    <Section id="catalog">
      <Header>
        <Tag>✦ Nuestra colección ✦</Tag>
        <Title>Catálogo Sagrado</Title>
        <Divider><span>☩</span></Divider>
      </Header>

      <Filters>
        {FILTERS.map((f) => (
          <FilterBtn
            key={f.key}
            $active={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </FilterBtn>
        ))}
      </Filters>

      <Grid>
        {filtered.length === 0 ? (
          <EmptyState>
            <div className="icon">🌙</div>
            <p>No hay vestidos en esta categoría por ahora.</p>
          </EmptyState>
        ) : (
          filtered.map((p) => {
            const waNumber = contact?.whatsapp || ''
            const waLink = `https://wa.me/${waNumber}?text=Hola! Me interesa el vestido "${p.name}" ($${p.price})`
            return (
              <Card key={p._id}>
                {p.orixa && <OrixaBadge>{p.orixa}</OrixaBadge>}
                {p.image ? (
                  <ImgWrapper>
                    <Image
                      src={urlFor(p.image).width(600).height(800).url()}
                      alt={p.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </ImgWrapper>
                ) : (
                  <Placeholder>{COLOR_ICON[p.color] || '✨'}</Placeholder>
                )}
                <CardInfo>
                  <CardName>{p.name}</CardName>
                  {p.description && <CardDesc>{p.description}</CardDesc>}
                  {p.sizes && p.sizes.length > 0 && (
                    <Sizes>
                      {p.sizes.map((s) => <SizeTag key={s}>{s}</SizeTag>)}
                    </Sizes>
                  )}
                  <CardFooter>
                    <Price>${p.price.toLocaleString('es-AR')}</Price>
                    <InquireBtn href={waLink} target="_blank" rel="noopener">
                      Consultar
                    </InquireBtn>
                  </CardFooter>
                </CardInfo>
              </Card>
            )
          })
        )}
      </Grid>
    </Section>
  )
}