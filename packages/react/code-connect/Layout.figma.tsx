import figma from '@figma/code-connect'
import { Divider, ListContainer, MediaObject, Container, Avatar, ListItem } from '@state-complete/react'

figma.connect(Divider, '<KIT>?node-id=78-74', {
  props: {
    label: figma.enum('Type', { 'With label': 'or' }),
  },
  example: ({ label }) => <Divider label={label} />,
})

figma.connect(ListContainer, '<KIT>?node-id=78-179', {
  props: {
    type: figma.enum('Type', { Card: 'card', Flush: 'flush', Separated: 'separated' }),
  },
  example: ({ type }) => (
    <ListContainer type={type} label="Projects">
      <ListItem title="Checkout redesign" meta="Updated 2h ago" />
      <ListItem title="Brand refresh" meta="Updated 1d ago" />
    </ListContainer>
  ),
})

figma.connect(MediaObject, '<KIT>?node-id=78-198', {
  props: {
    align: figma.enum('Align', { Top: 'top', Center: 'center' }),
  },
  example: ({ align }) => (
    <MediaObject align={align} media={<Avatar name="Ana Ruiz" size={48} nameShown />} title="Ana Ruiz">
      Lead designer
    </MediaObject>
  ),
})

figma.connect(Container, '<KIT>?node-id=78-214', {
  props: {
    width: figma.enum('Width', { Narrow: 'narrow', Default: 'default', Wide: 'wide' }),
  },
  example: ({ width }) => <Container width={width}>{content}</Container>,
})
