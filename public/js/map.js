mapboxgl.accessToken = maptoken;

const defaultCoordinates = [77.19380, 28.75916];

const validCoordinates =
  Array.isArray(coordinates) &&
  coordinates.length === 2 &&
  coordinates.every(Number.isFinite);

const mapCenter = validCoordinates
  ? coordinates
  : defaultCoordinates;

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: mapCenter,
  zoom: 10
});

// Marker
if (validCoordinates) {
  const marker = new mapboxgl.Marker()
    .setLngLat(coordinates)
    .addTo(map);
}

// Map error
map.on("error", (e) => {
  console.log("Map Error:", e.error);
});

map.on("load", () => {
  console.log("Map Loaded Successfully!");
});