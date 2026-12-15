import React from 'react';
import { Text, View, Image, Pressable, StyleSheet } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useMusicStore } from '../../src/store/useMusicStore';
import { useColors } from '../../src/components/useColors';
import { TrackRow } from '../../src/components/TrackRow';
export default function Explore(){const c=useColors();const tracks=useMusicStore(s=>s.tracks);return <Screen><Text style={[s.title,{color:c.text}]}>Explore</Text><Text style={{color:c.muted}}>Discover something new.</Text><View style={s.grid}>{['Chill','Electronic','Indie','Focus'].map((x,i)=><View key={x} style={[s.genre,{backgroundColor:['#243B65','#46305E','#214C4C','#51402A'][i]}]}><Text style={{color:'white',fontSize:18,fontWeight:'800'}}>{x}</Text><Text style={{color:'#D9E3F5',fontSize:11}}>MOOD COLLECTION</Text></View>)}</View><Text style={[s.title,{color:c.text,fontSize:20}]}>Trending now</Text>{tracks.map(t=><TrackRow key={t.id} track={t}/>)}</Screen>}
const s=StyleSheet.create({title:{fontSize:30,fontWeight:'900'},grid:{flexDirection:'row',flexWrap:'wrap',gap:12,marginVertical:12},genre:{width:'47%',height:105,borderRadius:20,padding:16,justifyContent:'space-between'}});
