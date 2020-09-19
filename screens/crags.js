import React from "react";
import { Button, Text, View } from "react-native";
import Container from './styles'

import { useStore } from '../context'


export default function crags({ navigation }) {
  const { crags } = useStore().cragStore
  return (
    <Container>
      <Text>Welcome the crags ! Where are we climbing today?</Text>
      {crags.map(crag => (<div key={crag}>{crag}</div>))}
      <Button
        title="take me home"
        onPress={() => navigation.push('Home')}
      />
    </Container>
  )
}

