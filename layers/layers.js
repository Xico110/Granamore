var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Coir52May2025_1 = new ol.format.GeoJSON();
var features_Coir52May2025_1 = format_Coir52May2025_1.readFeatures(json_Coir52May2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Coir52May2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Coir52May2025_1.addFeatures(features_Coir52May2025_1);
var lyr_Coir52May2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Coir52May2025_1, 
                style: style_Coir52May2025_1,
                popuplayertitle: "Coir (52) - May 2025",
                interactive: true,
                title: '<img src="styles/legend/Coir52May2025_1.png" /> Coir (52) - May 2025'
            });
var format_TimberDams569February2022May2025_2 = new ol.format.GeoJSON();
var features_TimberDams569February2022May2025_2 = format_TimberDams569February2022May2025_2.readFeatures(json_TimberDams569February2022May2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TimberDams569February2022May2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TimberDams569February2022May2025_2.addFeatures(features_TimberDams569February2022May2025_2);
var lyr_TimberDams569February2022May2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TimberDams569February2022May2025_2, 
                style: style_TimberDams569February2022May2025_2,
                popuplayertitle: "Timber Dams (569) - February 2022 - May 2025",
                interactive: true,
                title: '<img src="styles/legend/TimberDams569February2022May2025_2.png" /> Timber Dams (569) - February 2022 - May 2025'
            });
var format_StoneDams28January2023August2024_3 = new ol.format.GeoJSON();
var features_StoneDams28January2023August2024_3 = format_StoneDams28January2023August2024_3.readFeatures(json_StoneDams28January2023August2024_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StoneDams28January2023August2024_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StoneDams28January2023August2024_3.addFeatures(features_StoneDams28January2023August2024_3);
var lyr_StoneDams28January2023August2024_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StoneDams28January2023August2024_3, 
                style: style_StoneDams28January2023August2024_3,
                popuplayertitle: "Stone Dams (28) - January 2023 - August 2024",
                interactive: true,
                title: '<img src="styles/legend/StoneDams28January2023August2024_3.png" /> Stone Dams (28) - January 2023 - August 2024'
            });
var format_PiezometersandPeatDepths37_4 = new ol.format.GeoJSON();
var features_PiezometersandPeatDepths37_4 = format_PiezometersandPeatDepths37_4.readFeatures(json_PiezometersandPeatDepths37_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PiezometersandPeatDepths37_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PiezometersandPeatDepths37_4.addFeatures(features_PiezometersandPeatDepths37_4);
var lyr_PiezometersandPeatDepths37_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PiezometersandPeatDepths37_4, 
                style: style_PiezometersandPeatDepths37_4,
                popuplayertitle: "Piezometers and Peat Depths, (37)",
                interactive: true,
                title: '<img src="styles/legend/PiezometersandPeatDepths37_4.png" /> Piezometers and Peat Depths, (37)'
            });
var format_TreePlantingLocations171trees_5 = new ol.format.GeoJSON();
var features_TreePlantingLocations171trees_5 = format_TreePlantingLocations171trees_5.readFeatures(json_TreePlantingLocations171trees_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TreePlantingLocations171trees_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TreePlantingLocations171trees_5.addFeatures(features_TreePlantingLocations171trees_5);
var lyr_TreePlantingLocations171trees_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TreePlantingLocations171trees_5, 
                style: style_TreePlantingLocations171trees_5,
                popuplayertitle: "Tree Planting Locations (171 trees)",
                interactive: true,
                title: '<img src="styles/legend/TreePlantingLocations171trees_5.png" /> Tree Planting Locations (171 trees)'
            });
var format_SuspendedSolidsSamplePoints3_6 = new ol.format.GeoJSON();
var features_SuspendedSolidsSamplePoints3_6 = format_SuspendedSolidsSamplePoints3_6.readFeatures(json_SuspendedSolidsSamplePoints3_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SuspendedSolidsSamplePoints3_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SuspendedSolidsSamplePoints3_6.addFeatures(features_SuspendedSolidsSamplePoints3_6);
var lyr_SuspendedSolidsSamplePoints3_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SuspendedSolidsSamplePoints3_6, 
                style: style_SuspendedSolidsSamplePoints3_6,
                popuplayertitle: "Suspended Solids Sample Points (3)",
                interactive: true,
                title: '<img src="styles/legend/SuspendedSolidsSamplePoints3_6.png" /> Suspended Solids Sample Points (3)'
            });
var format_pHSamplePoints3_7 = new ol.format.GeoJSON();
var features_pHSamplePoints3_7 = format_pHSamplePoints3_7.readFeatures(json_pHSamplePoints3_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pHSamplePoints3_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pHSamplePoints3_7.addFeatures(features_pHSamplePoints3_7);
var lyr_pHSamplePoints3_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pHSamplePoints3_7, 
                style: style_pHSamplePoints3_7,
                popuplayertitle: "pH Sample Points (3)",
                interactive: true,
                title: '<img src="styles/legend/pHSamplePoints3_7.png" /> pH Sample Points (3)'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Coir52May2025_1.setVisible(true);lyr_TimberDams569February2022May2025_2.setVisible(true);lyr_StoneDams28January2023August2024_3.setVisible(true);lyr_PiezometersandPeatDepths37_4.setVisible(true);lyr_TreePlantingLocations171trees_5.setVisible(true);lyr_SuspendedSolidsSamplePoints3_6.setVisible(true);lyr_pHSamplePoints3_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Coir52May2025_1,lyr_TimberDams569February2022May2025_2,lyr_StoneDams28January2023August2024_3,lyr_PiezometersandPeatDepths37_4,lyr_TreePlantingLocations171trees_5,lyr_SuspendedSolidsSamplePoints3_6,lyr_pHSamplePoints3_7];
lyr_Coir52May2025_1.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'name': 'name', 'description': 'description', });
lyr_TimberDams569February2022May2025_2.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'Name': 'Name', 'description': 'description', 'Date of Construction': 'Date of Construction', });
lyr_StoneDams28January2023August2024_3.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'name': 'name', 'description': 'description', });
lyr_PiezometersandPeatDepths37_4.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'Piezometer Name': 'Piezometer Name', 'Peat Depth': 'Peat Depth', '2025 Average (cm)': '2025 Average (cm)', });
lyr_TreePlantingLocations171trees_5.set('fieldAliases', {'id': 'id', });
lyr_SuspendedSolidsSamplePoints3_6.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'name': 'name', });
lyr_pHSamplePoints3_7.set('fieldAliases', {'X': 'X', 'Y': 'Y', 'name': 'name', });
lyr_Coir52May2025_1.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'name': 'Range', 'description': 'DateTime', });
lyr_TimberDams569February2022May2025_2.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'Date of Construction': 'TextEdit', });
lyr_StoneDams28January2023August2024_3.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'name': 'TextEdit', 'description': 'TextEdit', });
lyr_PiezometersandPeatDepths37_4.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'Piezometer Name': 'TextEdit', 'Peat Depth': 'TextEdit', '2025 Average (cm)': 'TextEdit', });
lyr_TreePlantingLocations171trees_5.set('fieldImages', {'id': 'TextEdit', });
lyr_SuspendedSolidsSamplePoints3_6.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'name': 'TextEdit', });
lyr_pHSamplePoints3_7.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', 'name': 'TextEdit', });
lyr_Coir52May2025_1.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'name': 'inline label - visible with data', 'description': 'hidden field', });
lyr_TimberDams569February2022May2025_2.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'Name': 'inline label - visible with data', 'description': 'hidden field', 'Date of Construction': 'inline label - visible with data', });
lyr_StoneDams28January2023August2024_3.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'name': 'inline label - visible with data', 'description': 'inline label - visible with data', });
lyr_PiezometersandPeatDepths37_4.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'Piezometer Name': 'inline label - visible with data', 'Peat Depth': 'inline label - visible with data', '2025 Average (cm)': 'inline label - visible with data', });
lyr_TreePlantingLocations171trees_5.set('fieldLabels', {'id': 'inline label - visible with data', });
lyr_SuspendedSolidsSamplePoints3_6.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'name': 'inline label - visible with data', });
lyr_pHSamplePoints3_7.set('fieldLabels', {'X': 'hidden field', 'Y': 'hidden field', 'name': 'inline label - visible with data', });
lyr_pHSamplePoints3_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});