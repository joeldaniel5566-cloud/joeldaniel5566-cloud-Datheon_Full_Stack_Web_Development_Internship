
import json

print("Reading official city database...")

with open("city.list.json", "r", encoding="utf-8") as file:
    cities = json.load(file)

print("Filtering city records...")

filtered_cities = [
    {
        "id": city["id"],
        "name": city["name"],
        "country": city["country"]
    }
    for city in cities
    if city.get("name") and city.get("country") and city.get("id")
]

with open("cities.json", "w", encoding="utf-8") as file:
    json.dump(filtered_cities, file, separators=(",", ":"))

print(f"Done! Saved {len(filtered_cities)} cities.")
