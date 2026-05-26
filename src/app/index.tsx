import Checkbox from "expo-checkbox";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, FlatList, Task, Pressable  } from 'react-native';

export default function Index() {
 type Task = {
  id: string;
  title: string;
  done: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
  category: string;
};
  const [text,setText]=useState("");
  const [items,setItems]=useState<Task[]>([]);
  const btntitle="Add a Task";
  const handleAdd = () => {
    if (text.trim() !== '') {
      const newTask:Task={
        id: Date.now().toString(),
        title:text,
        done:false,
        priority:"medium",
        dueDate:null,
        category:"general",
      };
      setItems([...items,newTask]);
    }
    setText('');
  };
  const handleDelete=(index:number)=>{
    setItems(items.filter((item,i) => i !== index));
  };
  const handleToggle=(id:string)=>{
      setItems(items.map(item => {
        if(item.id === id){
          return {...item,done:!item.done};
      }
        return item;
  }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>
      <TextInput
        style={styles.ti}
        value={text}
        onChangeText={(value) => setText(value)}
        placeholder='type here' />
      <View style={styles.btn}><Button color="black" title={btntitle} onPress={handleAdd} /></View>
      <View style={styles.cont}>
      <FlatList
        data={items}
        renderItem={({ item, index }) =>
          <View style={styles.block}>
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
            <Text
              style={[styles.taskText,item.done && styles.doneText]}>{item.title}</Text>
              <Checkbox
              value={item.done}
              onValueChange={() => handleToggle(item.id)}/>
              </View>
            <View style={styles.btn2}>
              <Button title="Delete" onPress={() => handleDelete(index)} />
            </View>
          </View>}
        keyExtractor={(item, index) => index.toString()}
       ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
      />
      </View>
    </View>

  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    paddingHorizontal: 20,
    paddingTop: 70,
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#222",
    marginBottom: 25,
  },

  ti: {
    width: "100%",
    maxWidth: 400,
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#dcdcdc",
    marginBottom: 15,
  },

  btn: {
    width: "100%",
    maxWidth: 400,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 25,
  },

  cont: {
    width: "100%",
    maxWidth: 400,
    flex: 1,
  },
doneText: {
  textDecorationLine: "line-through",
  color: "gray",
  opacity: 0.6,
},
  block: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 4,
  },

  taskText: {
    fontSize: 18,
    color: "#333",
    flex: 1,
    fontWeight:'bold',
  },

  btn2: {
    marginLeft: 10,
    borderRadius: 8,
    overflow: "hidden",
  },

  emptyText: {
    textAlign: "center",
    fontSize: 18,
    color: "#777",
    marginTop: 40,
    fontStyle: "italic",
  },
});