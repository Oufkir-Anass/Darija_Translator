import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert
} from "react-native";
 
import { encode } from "base-64";

export default function App() {
  const [text, setText] = useState("");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);

  // Android Emulator:
  const API_URL =
    "http://192.168.11.185:8080/TranslatorService/api/translator/translate";

  const USERNAME = "translator";
  const PASSWORD = "Your_password";

  const translateText = async () => {
    if (!text.trim()) {
      Alert.alert("Error", "Please enter some text.");
      return;
    }

    setLoading(true);
    setTranslation("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
          "Authorization":
            "Basic " + encode(USERNAME + ":" + PASSWORD)
        },
        body: text
      });

      const result = await response.text();

      if (!response.ok) {
        throw new Error(
          `Server error: ${response.status} - ${result}`
        );
      }

      setTranslation(result);

    } catch (error) {
      Alert.alert("Translation Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🌍</Text>
        <Text style={styles.title}>Darija Translator</Text>
        <Text style={styles.subtitle}>
          AI-powered Moroccan Darija Translation
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Original Text</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your text here..."
          multiline
          value={text}
          onChangeText={setText}
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={translateText}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>
              Translate to Darija
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Darija Translation</Text>

        <View style={styles.result}>
          <Text style={styles.resultText} >
            {translation || "Your translation will appear here..."}
          </Text>
        </View>
      </View>

      <Text style={styles.footer}>
        Powered by Gemini AI • Jakarta REST • WildFly
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#edf3ff",
    padding: 22,
    paddingTop: 65
  },
  header: {
    alignItems: "center",
    marginBottom: 30
  },
  logo: {
    fontSize: 45
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#263b75",
    marginTop: 8
  },
  subtitle: {
    color: "#68738d",
    marginTop: 8
  },
  card: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 18,
    elevation: 4
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#34446b",
    marginBottom: 12
  },
  input: {
    height: 145,
    borderWidth: 1,
    borderColor: "#d8deeb",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 20
  },
  button: {
    backgroundColor: "#526fe0",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 25
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },
  result: {
    minHeight: 110,
    backgroundColor: "#f4f6fc",
    borderRadius: 10,
    padding: 16,
    justifyContent: "center"
  },
  resultText: {
    fontSize: 19,
    color: "#263b75",
    lineHeight: 32,
    textAlign: "right"
  },
  footer: {
    textAlign: "center",
    color: "#7c8498",
    marginTop: 30,
    marginBottom: 20,
    fontSize: 12
  }
});
