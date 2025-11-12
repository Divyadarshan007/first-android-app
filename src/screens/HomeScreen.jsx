import { useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
} from "react-native";
import { signOut } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { LogOut } from "lucide-react-native";
import { addDoc, collection, doc, getDocs, updateDoc } from "firebase/firestore";
const HomeScreen = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    useEffect(() => {
        fetchTask()
    }, [])
    const fetchTask = async () => {
        const { docs } = await getDocs(collection(db, 'tasks'))
        const allData = docs.map((doc) => {
            return {
                id: doc.id,
                ...doc.data()
            }
        })
        setTasks(allData)
    }
    const handleAddTask = async () => {
        if (task.trim().length === 0) return;

        try {
            await addDoc(collection(db, 'tasks'), { text: task, completed: false });
            fetchTask()
            setTask("");
        } catch (err) {
            console.log("Error adding task:", err);
            Alert.alert("Error", "Failed to add task.");
        }
    };

    const toggleTaskCompletion = async(id) => {
        const taskRef = doc(db, "tasks", id);
        const task = tasks.find(t => t.id === id);
        await updateDoc(taskRef, { completed: !task.completed });
        setTasks(
            tasks.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );

        fetchTask()
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.log(err);
            Alert.alert("Error", "Failed to logout.");
        }
    };

    const renderTask = ({ item }) => (
        <TouchableOpacity
            style={[styles.taskItem, item.completed && styles.completedTask]}
            onPress={() => toggleTaskCompletion(item.id)}>
            <Text style={[styles.taskText, item.completed && styles.completedText]}>
                {item.text}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <Text style={styles.title}>My To-Do List</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                    <LogOut color={'#900'} size={15} />
                </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Add a new task..."
                    placeholderTextColor="#888"
                    value={task}
                    onChangeText={setTask}
                />
                <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
                    <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={renderTask}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}

            />
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fefefe",
        paddingHorizontal: 20,
        paddingTop: 60,
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: "700",
        color: "#333",
    },
    logoutButton: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        alignSelf: "flex-end",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    wrapper: {
        display: "flex",
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        marginTop: 20
    },
    logoutText: {
        color: "#900",
        fontWeight: "600",
    },
    inputContainer: {
        display: "flex",
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
        marginTop: 20,
    },
    input: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        paddingHorizontal: 15,
        paddingVertical: 20,
        borderRadius: 100,
        fontSize: 16,
        color: "#333",
    },
    addButton: {
        backgroundColor: "#900",
        marginLeft: 10,
        borderRadius: 100,
        paddingHorizontal: 20,
        paddingVertical: 13,
        alignItems: "center",
        justifyContent: "center",
    },
    addButtonText: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "600",
    },
    taskItem: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#e0e0e0",
    },
    taskText: {
        fontSize: 16,
        color: "#333",
    },
    completedTask: {
        backgroundColor: "#e0ffe0",
    },
    completedText: {
        textDecorationLine: "line-through",
        color: "#666",
    },
});
