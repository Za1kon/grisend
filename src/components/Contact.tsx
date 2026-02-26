'use client'

import styled from 'styled-components'
import { theme } from '@/styles/theme'
import { useState } from 'react'

const Section = styled.section`
  padding: 8rem 2rem;
  background:
    radial-gradient(ellipse 70% 50% at 0% 50%, rgba(139,26,26,0.18) 0%, transparent 60%),
    ${theme.colors.black};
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

const Inner = styled.div`
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
`

const Description = styled.p`
  font-family: ${theme.fonts.heading};
  font-style: italic;
  font-size: 1.2rem;
  line-height: 1.8;
  color: rgba(245,236,215,0.65);
  margin-bottom: 3rem;
`

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`

const ContactCard = styled.a`
  border: 1px solid ${theme.colors.border};
  padding: 2rem 1.5rem;
  text-align: center;
  display: block;
  transition: all 0.3s;
  color: ${theme.colors.cream};

  &:hover {
    background: rgba(139,26,26,0.18);
    border-color: rgba(201,168,76,0.5);
    transform: translateY(-4px);
  }
`

const CardIcon = styled.span`
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.8rem;
`

const CardLabel = styled.span`
  display: block;
  font-family: ${theme.fonts.display};
  font-size: 0.65rem;
  color: ${theme.colors.gold};
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
`

const CardValue = styled.span`
  display: block;
  font-size: 0.95rem;
  font-style: italic;
  color: rgba(245,236,215,0.65);
`

const Form = styled.form`
  background: rgba(42,31,31,0.45);
  border: 1px solid ${theme.colors.border};
  padding: 2.5rem;
  text-align: left;
`

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 600px) { grid-template-columns: 1fr; }
`

const FormGroup = styled.div`
  margin-bottom: 1.2rem;

  label {
    display: block;
    font-size: 0.72rem;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
    margin-bottom: 0.5rem;
    font-family: ${theme.fonts.heading};
  }

  input, textarea, select {
    width: 100%;
    background: rgba(10,6,8,0.6);
    border: 1px solid ${theme.colors.border};
    color: ${theme.colors.cream};
    padding: 0.85rem 1rem;
    font-family: ${theme.fonts.body};
    font-size: 1rem;
    outline: none;
    transition: border-color 0.3s;
    appearance: none;

    &:focus { border-color: ${theme.colors.gold}; }
  }

  textarea { resize: vertical; min-height: 120px; }
`

const SubmitBtn = styled.button<{ $sent: boolean }>`
  width: 100%;
  padding: 1rem;
  background: ${({ $sent }) => ($sent ? '#2ecc71' : theme.colors.red)};
  color: ${theme.colors.cream};
  border: none;
  font-family: ${theme.fonts.heading};
  font-size: 1rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  transition: all 0.3s;

  &:hover:not(:disabled) {
    background: ${({ $sent }) => ($sent ? '#27ae60' : theme.colors.brightRed)};
    box-shadow: 0 0 30px rgba(192,57,43,0.4);
  }

  &:disabled { opacity: 0.7; cursor: not-allowed; }
`

import { ContactInfo } from '@/lib/sanity'

interface Props {
  contact: ContactInfo | null
}

export default function Contact({ contact }: Props) {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const waLink = contact?.whatsapp ? `https://wa.me/${contact.whatsapp}` : '#'
  const igLink = contact?.instagram ? `https://instagram.com/${contact.instagram}` : '#'
  const mailLink = contact?.email ? `mailto:${contact.email}` : '#'

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 1500)
  }

  return (
    <Section id="contact">
      <Header>
        <Tag>✦ Hablemos ✦</Tag>
        <Title>Contacto</Title>
        <Divider><span>☩</span></Divider>
      </Header>

      <Inner>
        <Description>
          ¿Tenés una consulta, querés encargar un vestido especial<br />
          o simplemente saber más? Estamos para ayudarte.
        </Description>

        <Cards>
          <ContactCard href={waLink} target="_blank" rel="noopener">
            <CardIcon>📱</CardIcon>
            <CardLabel>WhatsApp</CardLabel>
            <CardValue>{contact?.whatsapp || 'Próximamente'}</CardValue>
          </ContactCard>
          <ContactCard href={igLink} target="_blank" rel="noopener">
            <CardIcon>📷</CardIcon>
            <CardLabel>Instagram</CardLabel>
            <CardValue>{contact?.instagram ? `@${contact.instagram}` : 'Próximamente'}</CardValue>
          </ContactCard>
          <ContactCard href={mailLink}>
            <CardIcon>✉️</CardIcon>
            <CardLabel>Email</CardLabel>
            <CardValue>{contact?.email || 'Próximamente'}</CardValue>
          </ContactCard>
        </Cards>

        <Form onSubmit={handleSubmit}>
          <FormRow>
            <FormGroup>
              <label htmlFor="name">Nombre</label>
              <input id="name" type="text" placeholder="Tu nombre" required />
            </FormGroup>
            <FormGroup>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="tu@email.com" required />
            </FormGroup>
          </FormRow>
          <FormGroup>
            <label htmlFor="subject">Asunto</label>
            <select id="subject">
              <option value="inquiry">Consulta general</option>
              <option value="order">Hacer un pedido</option>
              <option value="sizes">Consulta de tallas</option>
              <option value="other">Otro</option>
            </select>
          </FormGroup>
          <FormGroup>
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" placeholder="Contanos qué necesitás..." required />
          </FormGroup>
          <SubmitBtn type="submit" $sent={sent} disabled={sending || sent}>
            {sending ? 'Enviando...' : sent ? '✓ Mensaje enviado' : 'Enviar mensaje'}
          </SubmitBtn>
        </Form>
      </Inner>
    </Section>
  )
}