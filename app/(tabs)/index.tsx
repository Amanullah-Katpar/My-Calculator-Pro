import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {

  // State for what is shown on screen
  const [input, setInput] = useState("");

  // State for the result shown below the expression
  const [result, setResult] = useState("");

  // State to store last 5 calculations
  const [history, setHistory] = useState<string[]>([]);

  // State to show or hide history
  const [showHistory, setShowHistory] = useState(false);

  // Load history from AsyncStorage when app starts
  useEffect(() => {
    loadHistory();
  }, []);

  // Load saved history from AsyncStorage
  const loadHistory = async () => {
    try {
      const saved = await AsyncStorage.getItem("history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.log("Error loading history", e);
    }
  };

  // Save history to AsyncStorage
  const saveHistory = async (newHistory: string[]) => {
    try {
      await AsyncStorage.setItem("history", JSON.stringify(newHistory));
    } catch (e) {
      console.log("Error saving history", e);
    }
  };

  // Handle button press — add value to input
  const press = (val: string) => {
    setInput(input + val);
  };

  // Handle equals — evaluate the expression
  const calculate = () => {
    if (input === "") return;
    try {
      const answer = eval(input).toString();
      const entry = input + " = " + answer;

      // Save to history (keep last 5 only)
      const newHistory = [entry, ...history].slice(0, 5);
      setHistory(newHistory);
      saveHistory(newHistory);

      setResult(answer);
      setInput(answer);
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
      setInput("");
      setResult("");
    }
  };

  // Clear the screen
  const clear = () => {
    setInput("");
    setResult("");
  };

  // Delete last character (backspace)
  const deleteLast = () => {
    setInput(input.slice(0, -1));
  };

  // Toggle plus/minus sign
  const toggleSign = () => {
    if (input === "") return;
    if (input.startsWith("-")) {
      setInput(input.slice(1));
    } else {
      setInput("-" + input);
    }
  };

  // Convert to percentage
  const percentage = () => {
    if (input === "") return;
    try {
      const val = eval(input) / 100;
      setInput(val.toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Square root
  const squareRoot = () => {
    if (input === "") return;
    try {
      const val = Math.sqrt(eval(input));
      setInput(val.toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Square the number
  const square = () => {
    if (input === "") return;
    try {
      const val = Math.pow(eval(input), 2);
      setInput(val.toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Sine function (in degrees)
  const sine = () => {
    if (input === "") return;
    try {
      const val = Math.sin((eval(input) * Math.PI) / 180);
      setInput(parseFloat(val.toFixed(10)).toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Cosine function (in degrees)
  const cosine = () => {
    if (input === "") return;
    try {
      const val = Math.cos((eval(input) * Math.PI) / 180);
      setInput(parseFloat(val.toFixed(10)).toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Tangent function (in degrees)
  const tangent = () => {
    if (input === "") return;
    try {
      const val = Math.tan((eval(input) * Math.PI) / 180);
      setInput(parseFloat(val.toFixed(10)).toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Log base 10
  const log10 = () => {
    if (input === "") return;
    try {
      const val = Math.log10(eval(input));
      setInput(parseFloat(val.toFixed(10)).toString());
    } catch (e) {
      Alert.alert("Error", "Invalid expression");
    }
  };

  // Reusable styled button component
  const CalcButton = ({
    title,
    onPress,
    btnStyle,
    textStyle,
  }: {
    title: string;
    onPress: () => void;
    btnStyle?: object;
    textStyle?: object;
  }) => (
    <TouchableOpacity
      style={[styles.button, btnStyle]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>

      {/* App Title */}
      <Text style={styles.title}>Calculator Pro</Text>

      {/* Display Box */}
      <View style={styles.displayBox}>
        <Text style={styles.inputText} numberOfLines={2} adjustsFontSizeToFit>
          {input || "0"}
        </Text>
        <Text style={styles.resultText}>
          {result ? "= " + result : ""}
        </Text>
      </View>

      {/* --- Advanced Buttons --- */}
      <Text style={styles.sectionLabel}>Advanced</Text>
      <View style={styles.row}>
        <CalcButton title="√"   onPress={squareRoot} btnStyle={styles.btnAdv} />
        <CalcButton title="x²"  onPress={square}     btnStyle={styles.btnAdv} />
        <CalcButton title="sin" onPress={sine}       btnStyle={styles.btnAdv} />
        <CalcButton title="cos" onPress={cosine}     btnStyle={styles.btnAdv} />
      </View>
      <View style={styles.row}>
        <CalcButton title="tan" onPress={tangent}    btnStyle={styles.btnAdv} />
        <CalcButton title="log" onPress={log10}      btnStyle={styles.btnAdv} />
        <CalcButton title="+/-" onPress={toggleSign} btnStyle={styles.btnAdv} />
        <CalcButton title="%"   onPress={percentage} btnStyle={styles.btnAdv} />
      </View>

      {/* --- Top Row: C, ⌫, *, / --- */}
      <View style={styles.row}>
        <CalcButton title="C"  onPress={clear}            btnStyle={styles.btnClear} textStyle={styles.btnClearText} />
        <CalcButton title="⌫"  onPress={deleteLast}       btnStyle={styles.btnClear} textStyle={styles.btnClearText} />
        <CalcButton title="×"  onPress={() => press("*")} btnStyle={styles.btnOp}   textStyle={styles.btnOpText} />
        <CalcButton title="÷"  onPress={() => press("/")} btnStyle={styles.btnOp}   textStyle={styles.btnOpText} />
      </View>

      {/* --- Number Rows --- */}
      <View style={styles.row}>
        <CalcButton title="7" onPress={() => press("7")} btnStyle={styles.btnNum} />
        <CalcButton title="8" onPress={() => press("8")} btnStyle={styles.btnNum} />
        <CalcButton title="9" onPress={() => press("9")} btnStyle={styles.btnNum} />
        <CalcButton title="+" onPress={() => press("+")} btnStyle={styles.btnOp} textStyle={styles.btnOpText} />
      </View>

      <View style={styles.row}>
        <CalcButton title="4" onPress={() => press("4")} btnStyle={styles.btnNum} />
        <CalcButton title="5" onPress={() => press("5")} btnStyle={styles.btnNum} />
        <CalcButton title="6" onPress={() => press("6")} btnStyle={styles.btnNum} />
        <CalcButton title="−" onPress={() => press("-")} btnStyle={styles.btnOp} textStyle={styles.btnOpText} />
      </View>

      <View style={styles.row}>
        <CalcButton title="1" onPress={() => press("1")} btnStyle={styles.btnNum} />
        <CalcButton title="2" onPress={() => press("2")} btnStyle={styles.btnNum} />
        <CalcButton title="3" onPress={() => press("3")} btnStyle={styles.btnNum} />
        <CalcButton title="=" onPress={calculate}        btnStyle={styles.btnEquals} textStyle={styles.btnEqualsText} />
      </View>

      <View style={styles.row}>
        <CalcButton title="0" onPress={() => press("0")} btnStyle={[styles.btnNum, styles.btnWide]} />
        <CalcButton title="." onPress={() => press(".")} btnStyle={styles.btnNum} />
      </View>

      {/* --- History Toggle Button --- */}
      <TouchableOpacity
        style={styles.historyToggle}
        onPress={() => setShowHistory(!showHistory)}
        activeOpacity={0.7}
      >
        <Text style={styles.historyToggleText}>
          {showHistory ? "▲  Hide History" : "▼  Show History"}
        </Text>
      </TouchableOpacity>

      {/* --- History Panel --- */}
      {showHistory && (
        <View style={styles.historyPanel}>
          <Text style={styles.historyTitle}>Last 5 Calculations</Text>
          {history.length === 0 ? (
            <Text style={styles.historyEmpty}>No history yet</Text>
          ) : (
            history.map((item, index) => (
              <Text key={index} style={styles.historyItem}>
                {item}
              </Text>
            ))
          )}
          <TouchableOpacity
            style={styles.clearHistoryBtn}
            onPress={() => { setHistory([]); saveHistory([]); }}
            activeOpacity={0.7}
          >
            <Text style={styles.clearHistoryText}>Clear History</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#1c1c1e",
    padding: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginTop: 40,
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: 1,
  },

  // Display box
  displayBox: {
    backgroundColor: "#2c2c2e",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    minHeight: 100,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  inputText: {
    fontSize: 40,
    color: "#ffffff",
    fontWeight: "300",
    textAlign: "right",
  },
  resultText: {
    fontSize: 20,
    color: "#a0a0a0",
    marginTop: 4,
    textAlign: "right",
  },

  sectionLabel: {
    color: "#888",
    fontSize: 12,
    marginBottom: 6,
    marginLeft: 4,
    letterSpacing: 1,
  },

  // Button rows
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 10,
  },

  // Base button
  button: {
    flex: 1,
    height: 64,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#ffffff",
  },

  // Number buttons — dark gray
  btnNum: {
    backgroundColor: "#3a3a3c",
  },

  // Wide zero button
  btnWide: {
    flex: 2,
  },

  // Operator buttons — orange
  btnOp: {
    backgroundColor: "#ff9f0a",
  },
  btnOpText: {
    color: "#ffffff",
    fontSize: 24,
  },

  // Clear / backspace buttons
  btnClear: {
    backgroundColor: "#3a3a3c",
  },
  btnClearText: {
    color: "#ff453a",
    fontSize: 20,
    fontWeight: "600",
  },

  // Advanced function buttons — outlined dark
  btnAdv: {
    backgroundColor: "#2c2c2e",
    borderWidth: 1,
    borderColor: "#48484a",
    height: 50,
  },

  // Equals button — green
  btnEquals: {
    backgroundColor: "#30d158",
  },
  btnEqualsText: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "700",
  },

  // History section
  historyToggle: {
    backgroundColor: "#2c2c2e",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 6,
  },
  historyToggleText: {
    color: "#0a84ff",
    fontSize: 15,
    fontWeight: "600",
  },
  historyPanel: {
    backgroundColor: "#2c2c2e",
    borderRadius: 14,
    padding: 16,
    marginTop: 10,
  },
  historyTitle: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 10,
  },
  historyItem: {
    color: "#d0d0d0",
    fontSize: 14,
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: "#48484a",
  },
  historyEmpty: {
    color: "#888",
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 10,
  },
  clearHistoryBtn: {
    marginTop: 12,
    backgroundColor: "#3a3a3c",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  clearHistoryText: {
    color: "#ff453a",
    fontWeight: "600",
    fontSize: 14,
  },
});
