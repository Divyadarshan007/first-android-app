import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { auth } from '../config/firebase';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';


const SignupScreen = () => {
  const navigation = useNavigation()

  const [input, setInput] = useState({
    email: '', password: '', name: ''
  })

  const handleChange = (name, value) => {
    setInput({ ...input, [name]: value })
  }

  const handleSubmit = async () => {
    try {
      const user = await createUserWithEmailAndPassword(auth, input.email, input.password)
      if (user) {
        navigation.navigate('Tabs')
      }
    } catch (err) {
      console.log(err);

    }

  }
  return (
    <SafeAreaProvider style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subHeading}>Sign up to get started</Text>


        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#888"
          onChangeText={(text) => handleChange('name', text)}
        />


        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#888"
          onChangeText={(text) => handleChange('email', text)}
        />


        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry={true}
          onChangeText={(text) => handleChange('password', text)}
        />


        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>


        <View style={styles.signinTextContainer}>
          <Text style={styles.signinText}>Already have an account? </Text>
          <Text style={styles.signinLink} onPress={()=>navigation.navigate('Signin')}>Sign In</Text>
        </View>
      </View>
    </SafeAreaProvider>

  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 5,
    color: '#222',
  },
  subHeading: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#900',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  signinTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  signinText: {
    color: '#666',
    fontSize: 14,
  },
  signinLink: {
    color: '#900',
    fontSize: 14,
    fontWeight: '600',
  },
});
