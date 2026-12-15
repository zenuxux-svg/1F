import React from 'react';
import { Text, View, Pressable, Alert, StyleSheet } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Screen } from '../../src/components/Screen';
import { TrackRow } from '../../src/components/TrackRow';
import { useMusicStore } from '../../src/store/useMusicStore';
import { useColors } from '../../src/components/useColors';
export default function Library(){
 const c=useColors();const tracks=useMusicStore(s=>s.tracks);const fav=useMusicStore(s=>s.favorites);const add=useMusicStore(s=>s.addTrack);const toggleTheme=useMusicStore(s=>s.toggleTheme);const theme=useMusicStore(s=>s.theme);
 async function importAudio(){const r=await DocumentPicker.getDocumentAsync({type:'audio/*',copyToCacheDirectory:true});if(r.canceled)return;const f=r.assets[0];add({id:'local-'+Date.now(),title:f.name.replace(/\.[^.]+$/,''),artist:'Local audio',album:'On this device',artwork:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',duration:0,audioUrl:f.uri,source:'local'});}
 return <Screen><Text style={[s.title,{color:c.text}]}>Your Library</Text><Text style={{color:c.muted}}>Your music, all in one place.</Text>
 <Pressable onPress={importAudio} style={[s.import,{backgroundColor:c.accent}]}><Text style={{color:'#07101F',fontWeight:'900'}}>＋  Import audio from device</Text></Pressable>
 <Pressable onPress={toggleTheme} style={[s.theme,{borderColor:c.line,backgroundColor:c.glass}]}><Text style={{color:c.text}}>Appearance · {theme} mode</Text><Text style={{color:c.accent}}>Switch</Text></Pressable>
 <Text style={[s.heading,{color:c.text}]}>Favorites · {fav.length}</Text>{tracks.filter(t=>fav.includes(t.id)).map(t=><TrackRow key={t.id} track={t}/>)}
 <Text style={[s.heading,{color:c.text,marginTop:14}]}>All tracks · {tracks.length}</Text>{tracks.map(t=><TrackRow key={t.id} track={t}/>)}
 </Screen>
}
const s=StyleSheet.create({title:{fontSize:30,fontWeight:'900'},import:{padding:17,borderRadius:18,alignItems:'center',marginTop:10},theme:{padding:16,borderRadius:17,borderWidth:1,flexDirection:'row',justifyContent:'space-between'},heading:{fontSize:19,fontWeight:'800',marginTop:10}});
