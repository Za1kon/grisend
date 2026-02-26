import { defineField, defineType } from 'sanity'

export const productSchema = defineType({
  name: 'product',
  title: 'Dress',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Dress name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description / Material',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'color',
      title: 'Main color',
      type: 'string',
      options: {
        list: [
          { title: '⬜ White (Oxalá)', value: 'white' },
          { title: '🔴 Red (Xangó)', value: 'red' },
          { title: '⬛ Black (Exú)', value: 'black' },
          { title: '🔵 Blue (Iemanjá)', value: 'blue' },
          { title: '🟡 Yellow (Oxum)', value: 'yellow' },
          { title: '🟢 Green (Oxóssi)', value: 'green' },
          { title: '🌈 Other', value: 'other' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sizes',
      title: 'Available sizes',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One size'],
        layout: 'grid',
      },
    }),
    defineField({
      name: 'image',
      title: 'Dress photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'orixa',
      title: 'Orixá / Entity',
      type: 'string',
      description: 'e.g. Oxalá, Xangó, Iemanjá...',
    }),
    defineField({
      name: 'active',
      title: 'Visible in store?',
      type: 'boolean',
      initialValue: true,
      description: 'Deactivate to hide the dress without deleting it',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
      media: 'image',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? `$${subtitle}` : 'No price',
        media,
      }
    },
  },
})