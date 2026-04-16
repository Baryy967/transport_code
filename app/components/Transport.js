import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const cities = ["Rabat", "Marrakech", "El Jadida", "Tanger", "Agadir"];

const tripData = [
  {
    from: "Rabat",
    to: "Marrakech",
    options: [
      {
        type: "Train ONCF",
        icon: "train",
        duration: "3h10",
        price: "120 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Rapide",
        recommendation: "Recommandé",
        details: "Départ depuis la gare de Rabat Ville, trajet confortable.",
      },
      {
        type: "Bus CTM",
        icon: "bus",
        duration: "4h30",
        price: "85 DH",
        availability: "Disponible",
        comfort: "Moyen",
        speedTag: "Économique",
        recommendation: "Petit budget",
        details: "Solution économique avec plusieurs départs dans la journée.",
      },
      {
        type: "Voiture de location",
        icon: "car",
        duration: "3h30",
        price: "350 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Flexible",
        recommendation: "Tourisme",
        details: "Idéal si vous voulez vous arrêter en route.",
      },
    ],
  },
  {
    from: "Marrakech",
    to: "Rabat",
    options: [
      {
        type: "Train ONCF",
        icon: "train",
        duration: "3h15",
        price: "120 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Rapide",
        recommendation: "Recommandé",
        details: "Trajet pratique pour rejoindre la capitale.",
      },
      {
        type: "Bus Supratours",
        icon: "bus",
        duration: "4h40",
        price: "90 DH",
        availability: "Places limitées",
        comfort: "Moyen",
        speedTag: "Économique",
        recommendation: "Petit budget",
        details: "Une option fiable mais plus lente que le train.",
      },
    ],
  },
  {
    from: "El Jadida",
    to: "Tanger",
    options: [
      {
        type: "Train ONCF",
        icon: "train",
        duration: "5h40",
        price: "160 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Confort",
        recommendation: "Confort",
        details: "Trajet via Casablanca, recommandé pour le confort.",
      },
      {
        type: "Bus CTM",
        icon: "bus",
        duration: "7h15",
        price: "110 DH",
        availability: "Disponible",
        comfort: "Moyen",
        speedTag: "Économique",
        recommendation: "Petit budget",
        details: "Dessert bien les grandes villes du Maroc.",
      },
      {
        type: "Grand taxi",
        icon: "taxi",
        duration: "6h00",
        price: "180 DH",
        availability: "Selon remplissage",
        comfort: "Faible",
        speedTag: "Direct",
        recommendation: "Rapide départ",
        details: "Part seulement quand le véhicule est complet.",
      },
    ],
  },
  {
    from: "Agadir",
    to: "El Jadida",
    options: [
      {
        type: "Bus CTM",
        icon: "bus",
        duration: "6h30",
        price: "130 DH",
        availability: "Disponible",
        comfort: "Moyen",
        speedTag: "Économique",
        recommendation: "Petit budget",
        details: "Le moyen le plus utilisé pour ce trajet.",
      },
      {
        type: "Voiture de location",
        icon: "car",
        duration: "4h50",
        price: "420 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Flexible",
        recommendation: "Tourisme",
        details: "Pratique si vous voyagez en groupe ou avec bagages.",
      },
    ],
  },
  {
    from: "Tanger",
    to: "Rabat",
    options: [
      {
        type: "TGV Al Boraq",
        icon: "train",
        duration: "1h20",
        price: "150 DH",
        availability: "Disponible",
        comfort: "Très élevé",
        speedTag: "Rapide",
        recommendation: "Meilleur choix",
        details: "Le choix le plus rapide et confortable.",
      },
      {
        type: "Bus CTM",
        icon: "bus",
        duration: "3h45",
        price: "95 DH",
        availability: "Disponible",
        comfort: "Moyen",
        speedTag: "Économique",
        recommendation: "Petit budget",
        details: "Solution plus lente mais abordable.",
      },
    ],
  },
  {
    from: "Marrakech",
    to: "Tanger",
    options: [
      {
        type: "Avion",
        icon: "plane",
        duration: "1h15",
        price: "700 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Rapide",
        recommendation: "Très rapide",
        details: "Idéal pour longues distances avec gain de temps.",
      },
      {
        type: "Train ONCF",
        icon: "train",
        duration: "5h50",
        price: "220 DH",
        availability: "Disponible",
        comfort: "Élevé",
        speedTag: "Confort",
        recommendation: "Confort",
        details: "Long mais confortable pour voyager sereinement.",
      },
    ],
  },
];

const filters = ["Tous", "Rapide", "Économique", "Confort"];

export default function Transport() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedTripIndex, setSelectedTripIndex] = useState(null);

  const filteredResults = useMemo(() => {
    if (!fromCity || !toCity) return [];

    const trip = tripData.find(
      (item) =>
        item.from.toLowerCase() === fromCity.toLowerCase() &&
        item.to.toLowerCase() === toCity.toLowerCase(),
    );

    if (!trip) return [];

    if (activeFilter === "Tous") return trip.options;

    return trip.options.filter((option) => {
      if (activeFilter === "Rapide") {
        return (
          option.speedTag === "Rapide" ||
          option.recommendation === "Meilleur choix" ||
          option.recommendation === "Très rapide"
        );
      }

      if (activeFilter === "Économique") {
        return (
          option.speedTag === "Économique" ||
          option.recommendation === "Petit budget"
        );
      }

      if (activeFilter === "Confort") {
        return (
          option.speedTag === "Confort" ||
          option.comfort === "Élevé" ||
          option.comfort === "Très élevé"
        );
      }

      return true;
    });
  }, [fromCity, toCity, activeFilter]);

  const swapCities = () => {
    const oldFrom = fromCity;
    setFromCity(toCity);
    setToCity(oldFrom);
  };

  const renderCityChips = (type) => {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {cities.map((city) => {
          const isActive =
            type === "from" ? fromCity === city : toCity === city;

          return (
            <TouchableOpacity
              key={`${type}-${city}`}
              style={[styles.cityChip, isActive && styles.cityChipActive]}
              onPress={() => {
                if (type === "from") setFromCity(city);
                else setToCity(city);
              }}
            >
              <Text
                style={[
                  styles.cityChipText,
                  isActive && styles.cityChipTextActive,
                ]}
              >
                {city}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/")}
          >
            <Icon name="arrow-left" size={18} color="#fff" />
          </TouchableOpacity>

          <View>
            <Text style={styles.headerTitle}>Transport</Text>
            <Text style={styles.headerSubtitle}>
              Démo intelligente de recherche d’itinéraire
            </Text>
          </View>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Planifiez votre trajet</Text>
          <Text style={styles.heroText}>
            Choisissez une ville de départ, une destination, une date, puis
            comparez les moyens de transport disponibles.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Ville de départ</Text>
          {renderCityChips("from")}

          <Text style={styles.label}>Ville d’arrivée</Text>
          {renderCityChips("to")}

          <TouchableOpacity style={styles.swapButton} onPress={swapCities}>
            <Icon name="exchange" size={16} color="#4F46E5" />
            <Text style={styles.swapText}>Inverser départ / arrivée</Text>
          </TouchableOpacity>

          <Text style={styles.label}>Date du voyage</Text>
          <View style={styles.inputBox}>
            <Icon
              name="calendar"
              size={16}
              color="#6B7280"
              style={styles.inputIcon}
            />
            <TextInput
              value={travelDate}
              onChangeText={setTravelDate}
              placeholder="Exemple : 20/04/2026"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Filtrer les résultats</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterChip,
                    isActive && styles.filterChipActive,
                  ]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      isActive && styles.filterChipTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Résultats</Text>

          {!fromCity || !toCity ? (
            <View style={styles.emptyState}>
              <Icon name="map-marker" size={22} color="#4F46E5" />
              <Text style={styles.emptyTitle}>Choisissez un trajet</Text>
              <Text style={styles.emptyText}>
                Sélectionnez une ville de départ et une ville d’arrivée pour
                afficher les moyens de transport.
              </Text>
            </View>
          ) : filteredResults.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="search" size={22} color="#EF4444" />
              <Text style={styles.emptyTitle}>Aucun trajet disponible</Text>
              <Text style={styles.emptyText}>
                Aucune donnée démo n’est encore disponible pour ce trajet.
              </Text>
            </View>
          ) : (
            <>
              <Text style={styles.resultPath}>
                {fromCity} → {toCity}
              </Text>

              {travelDate ? (
                <Text style={styles.resultDate}>
                  Date choisie : {travelDate}
                </Text>
              ) : null}

              {filteredResults.map((option, index) => {
                const isSelected = selectedTripIndex === index;

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.tripCard,
                      isSelected && styles.tripCardSelected,
                    ]}
                    activeOpacity={0.9}
                    onPress={() =>
                      setSelectedTripIndex(isSelected ? null : index)
                    }
                  >
                    <View style={styles.tripTop}>
                      <View style={styles.tripLeft}>
                        <View style={styles.iconWrap}>
                          <Icon name={option.icon} size={18} color="#4F46E5" />
                        </View>

                        <View style={{ flex: 1 }}>
                          <Text style={styles.tripTitle}>{option.type}</Text>
                          <Text style={styles.tripSubtitle}>
                            {option.details}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                          {option.recommendation}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.infoRow}>
                      <View style={styles.infoBox}>
                        <Text style={styles.infoLabel}>Durée</Text>
                        <Text style={styles.infoValue}>{option.duration}</Text>
                      </View>

                      <View style={styles.infoBox}>
                        <Text style={styles.infoLabel}>Prix</Text>
                        <Text style={styles.infoValue}>{option.price}</Text>
                      </View>

                      <View style={styles.infoBox}>
                        <Text style={styles.infoLabel}>Confort</Text>
                        <Text style={styles.infoValue}>{option.comfort}</Text>
                      </View>
                    </View>

                    <View style={styles.availabilityRow}>
                      <Icon
                        name="circle"
                        size={10}
                        color={
                          option.availability === "Disponible"
                            ? "#16A34A"
                            : option.availability === "Places limitées"
                              ? "#F59E0B"
                              : "#DC2626"
                        }
                      />
                      <Text style={styles.availabilityText}>
                        {option.availability}
                      </Text>
                    </View>

                    {isSelected && (
                      <View style={styles.detailsBox}>
                        <Text style={styles.detailsTitle}>
                          Informations complémentaires
                        </Text>
                        <Text style={styles.detailsText}>
                          • Moyen conseillé : {option.recommendation}
                        </Text>
                        <Text style={styles.detailsText}>
                          • Type de trajet : {option.speedTag}
                        </Text>
                        <Text style={styles.detailsText}>
                          • Départ estimé : à confirmer
                        </Text>
                        <Text style={styles.detailsText}>
                          • Réservation : non disponible en version démo
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  scrollContent: {
    paddingBottom: 28,
  },
  header: {
    backgroundColor: "#4F46E5",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
    marginTop: 2,
  },
  heroCard: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  heroText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#6B7280",
  },
  formCard: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
    marginTop: 8,
  },
  chipsRow: {
    paddingBottom: 6,
  },
  cityChip: {
    backgroundColor: "#F9FAFB",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cityChipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  cityChipText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },
  cityChipTextActive: {
    color: "#FFFFFF",
  },
  swapButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginTop: 14,
    marginBottom: 10,
    backgroundColor: "#EEF2FF",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  swapText: {
    marginLeft: 8,
    color: "#4F46E5",
    fontWeight: "700",
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 54,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 14,
  },
  filterRow: {
    paddingBottom: 4,
  },
  filterChip: {
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  filterChipActive: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },
  filterChipText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 10,
  },
  emptyText: {
    marginTop: 8,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 21,
    fontSize: 14,
  },
  resultPath: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4F46E5",
    marginBottom: 4,
  },
  resultDate: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 14,
  },
  tripCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  tripCardSelected: {
    borderColor: "#4F46E5",
  },
  tripTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  tripLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  tripTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
  },
  tripSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
    lineHeight: 18,
  },
  badge: {
    backgroundColor: "#EEF2FF",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: "#4F46E5",
    fontSize: 12,
    fontWeight: "700",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  infoBox: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  infoLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
    textAlign: "center",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },
  availabilityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },
  availabilityText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
  },
  detailsBox: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  detailsTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4F46E5",
    marginBottom: 8,
  },
  detailsText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 22,
  },
});
