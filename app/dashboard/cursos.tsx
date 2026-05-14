import { StatusBar } from "expo-status-bar";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import styles from "../css/style";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Cursos() {
  const cursos = [
    { id: 1, titulo: "React Native", descricao: "Desenvolvimento mobile", icone: "react", cor: "#E74C3C" },
    { id: 2, titulo: "TypeScript", descricao: "Tipagem forte", icone: "language-typescript", cor: "#C0392B" },
    { id: 3, titulo: "Node.js", descricao: "Backend com JS", icone: "nodejs", cor: "#E67E22" },
    { id: 4, titulo: "React Web", descricao: "Desenvolvimento web", icone: "react", cor: "#D35400" },
    { id: 5, titulo: "Python", descricao: "Programação", icone: "language-python", cor: "#E8956C" },
    { id: 6, titulo: "SQL", descricao: "Banco de dados", icone: "database", cor: "#D68168" },
  ];

  return (
    <View style={estilos.container}>
      <View style={estilos.header}>
        <Text style={estilos.titulo}>Cursos</Text>
        <Link href="/home" style={estilos.botaoVoltar}>
          <Text style={estilos.textoBotao}>Voltar</Text>
        </Link>
      </View>

      <ScrollView style={estilos.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={estilos.grid}>
          {cursos.map((curso) => (
            <TouchableOpacity 
              key={curso.id} 
              style={[estilos.card, { backgroundColor: curso.cor }]}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name={curso.icone} size={40} color="white" style={estilos.icone} />
              <Text style={estilos.cardTitulo}>{curso.titulo}</Text>
              <Text style={estilos.cardDescricao}>{curso.descricao}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const estilos = {
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    width: "100%",
    paddingVertical: 25,
    paddingHorizontal: 15,
    backgroundColor: "#D32F2F",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
  },
  botaoVoltar: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 8,
  },
  textoBotao: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  scrollContainer: {
    flex: 1,
    width: "100%",
    padding: 15,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  card: {
    width: "48%",
    paddingVertical: 25,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  icone: {
    marginBottom: 12,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginBottom: 6,
    textAlign: "center",
  },
  cardDescricao: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.95)",
    textAlign: "center",
  },
};
