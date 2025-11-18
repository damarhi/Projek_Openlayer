import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import OSM from 'ol/source/OSM';
import { Vector as VectorSource } from 'ol/source.js';
import GeoJSON from 'ol/format/GeoJSON.js';
import { fromLonLat } from 'ol/proj.js';
import {Icon, Style} from 'ol/style.js';
import Overlay from 'ol/Overlay.js';


const container = document.getElementById('popup' );
const content_element = document.getElementById('popup-content');
const closer = document.getElementById('popup-closer' );

const overlay = new Overlay({
  element: container,
  autoPan: {
    animation: {
      duration: 250,
    },
  },
});

//menampilkan polygon riau
const riau = new VectorLayer({
  source: new VectorSource({
    format: new GeoJSON(),
    url: 'data/polygon_riau.json'
  })
})

const banjir = new VectorLayer({
  source: new VectorSource({
    format: new GeoJSON(),
    url: 'data/banjir.json'
  }),
  style: new Style({
    image: new Icon(({
      anchor: [0.5, 46],
      anchorXUnits: 'flaticon',
      anchorYUnits: 'pixels',
      src: 'icon/flood.png',
      width: 32,
      height: 32
    }))
  })
});


const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM()
    }), riau, banjir
  ],
  overlays: [overlay],
  view: new View({
    center: fromLonLat([101.438309, 0.510440]),
    zoom: 8
  })
});

map.addOverlay(overlay);

map.on('singleclick', function (evt) {
  const feature = map. forEachFeatureAtPixel(evt.pixel, function (feature) { 
    return feature;});
    if (!feature){
      return;
    }
    const coordinate = evt. coordinate;
    const content = '<h3>Nama Daerah: ' + feature.get('Nama_Pemetaan') +
    '</h3>' + '<p>Jumlah Korban: ' + feature.get('Jumlah_Korban') + '</p>';
    content_element.innerHTML = content;
    overlay.setPosition(coordinate);
    });

closer.onclick = function () {
    overlay.setPosition(undefined);
    closer.blur();
    return false;
};