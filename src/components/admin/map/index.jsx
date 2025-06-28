import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import "leaflet-geosearch/dist/geosearch.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const BAKU_CENTER = [40.4093, 49.8671];
const DEFAULT_ZOOM = 11;

function ClickLogger({ setMarkerPosition }) {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      console.log("Clicked coordinates:", {
        latitude: lat.toFixed(6),
        longitude: lng.toFixed(6),
        dms: `${lat.toFixed(6)}° N, ${lng.toFixed(6)}° E`,
      });
      setMarkerPosition([lat, lng]);
    },
  });
  return null;
}

function SearchControl({ setMarkerPosition }) {
  const map = useMap();

  useEffect(() => {
    const provider = new OpenStreetMapProvider();

    const searchControl = new GeoSearchControl({
      provider,
      style: "bar",
      autoComplete: true,
      autoCompleteDelay: 250,
      showMarker: false,
      showPopup: false,
      marker: {
        icon: new L.Icon.Default(),
        draggable: false,
      },
      maxMarkers: 1,
      retainZoomLevel: false,
      animateZoom: true,
      keepResult: true,
    });

    map.addControl(searchControl);

    map.on("geosearch/showlocation", (result) => {
      const { location } = result;
      console.log("Searched coordinates:", {
        latitude: location.y.toFixed(6),
        longitude: location.x.toFixed(6),
        dms: `${location.y.toFixed(6)}° N, ${location.x.toFixed(6)}° E`,
      });
      setMarkerPosition([location.y, location.x]);
    });

    return () => map.removeControl(searchControl);
  }, [map, setMarkerPosition]);

  return null;
}

const AzerbaijanMap = () => {
  const [markerPosition, setMarkerPosition] = useState(null);

  return (
    <div style={{ height: "70vh", width: "80%" }}>
      <MapContainer
        center={BAKU_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ height: "100%", width: "100%" }}
        minZoom={6}
        maxBounds={[
          [38.392, 44.763],
          [41.945, 50.37],
        ]}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <ClickLogger setMarkerPosition={setMarkerPosition} />
        <SearchControl setMarkerPosition={setMarkerPosition} />
        {markerPosition && <Marker position={markerPosition} />}
      </MapContainer>
    </div>
  );
};

export default AzerbaijanMap;
