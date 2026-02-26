import { defineField, defineType } from 'sanity'

export const contactSchema = defineType({
  name: 'contact',
  title: 'Contact Info',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number',
      type: 'string',
      description: 'Full number with country code, e.g. 5491112345678',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram username',
      type: 'string',
      description: 'Without the @, e.g. grisend',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Contact Info' }
    },
  },
})