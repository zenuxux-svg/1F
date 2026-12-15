import React,{useState} from 'react';
import { Text, TextInput, View, StyleSheet } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { TrackRow } from '../../src/components/TrackRow';
import { useMusicStore } from '../../src/store/useMusicStore';
import { useColors } from '../../src/components/useColors';
export default function Search(){const [q,setQ]=useState('');const c=useColors();const tracks=useMusicStore(s=>s.tracks);const results=tracks.filter(t=>(t.title+' '+t.artist+' '+t.album).toLowerCase().includes(q.toLowerCase()));return <Screen><Text style={[s.title,{color:c.text}]}>Search</Text><TextInput value={q} onChangeText={setQ} placeholder="Songs, artists, albums..." placeholderTextColor={c.muted} style={[s.input,{color:c.text,backgroundColor:c.glass,borderColor:c.line}]}/><Text style={{color:c.muted,fontSize:12}}>{q?`${results.length} RESULTS`:'START WITH A SONG OR ARTIST'}</Text>{q?results.map(t=><TrackRow key={t.id} track={t}/>):<Text style={{color:c.text,fontSize:18,fontWeight:'700'}}>What are you in the mood for?</Text>}</Screen>}
const s=StyleSheet.create({title:{fontSize:30,fontWeight:'900'},input:{height:54,borderRadius:18,borderWidth:1,paddingHorizontal:17,fontSize:15},});
