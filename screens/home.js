import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useStore } from '../context'


export default function home() {
  const {todos} = useStore().todoStore
  return (
    <View style={styles.container}>
      <Text>Welcome to the online climbing guide !</Text>
      {todos.map(td => (<div key={td}>{td}</div>))}
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
