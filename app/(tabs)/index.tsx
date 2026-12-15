import React from 'react';
import { Image, Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../../src/components/Screen';
import { TrackRow } from '../../src/components/TrackRow';
import { Glass } from '../../src/components/Glass';
import { useMusicStore } from '../../src/store/useMusicStore';
import { useColors } from '../../src/components/useColors';
import { Link } from 'expo-router';
export default function Home(){
 const c=useColors(); const tracks=useMusicStore(s=>s.tracks);
 return <Screen>
  <View style={s.top}><View><Text style={{color:c.muted,fontSize:13}}>GOOD EVENING</Text><Text style={[s.logo,{color:c.text}]}>FIKKY <Text style={{color:c.accent}}>MUSIC</Text></Text></View><Pressable style={[s.avatar,{backgroundColor:c.glass,borderColor:c.line}]}><Text style={{color:c.text,fontWeight:'800'}}>F</Text></Pressable></View>
  <LinearGradient colors={['#1D3A70','#39245F','#101522']} start={{x:0,y:0}} end={{x:1,y:1}} style={s.hero}>
   <Text style={s.eyebrow}>YOUR SOUND. YOUR SPACE.</Text><Text style={s.heroTitle}>Find your{'\n'}frequency.</Text><Text style={s.heroSub}>A little soundtrack for every version of you.</Text>
   <Link href="/(tabs)/explore" asChild><Pressable style={s.cta}><Text style={{color:'#101522',fontWeight:'800'}}>Explore music  →</Text></Pressable></Link>
  </LinearGradient>
  <View style={s.section}><Text style={[s.heading,{color:c.text}]}>Recently played</Text><Text style={{color:c.muted,fontSize:12}}>PICK UP WHERE YOU LEFT OFF</Text></View>
  {tracks.slice(0,3).map(t=><TrackRow key={t.id} track={t}/>)}
  <View style={s.section}><Text style={[s.heading,{color:c.text}]}>Made for your mood</Text><Text style={{color:c.muted,fontSize:12}}>CURATED FOR YOU</Text></View>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:13}}>
   {tracks.slice(2,6).map(t=><Pressable key={t.id} style={{width:148}}><Image source={{uri:t.artwork}} style={s.tile}/><Text style={{color:c.text,fontWeight:'700',marginTop:8}}>{t.album}</Text><Text style={{color:c.muted,fontSize:12}}>{t.artist}</Text></Pressable>)}
  </ScrollView>
 </Screen>
}
const s=StyleSheet.create({top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},logo:{fontSize:24,fontWeight:'900',letterSpacing:2,marginTop:4},avatar:{width:42,height:42,borderRadius:22,borderWidth:1,alignItems:'center',justifyContent:'center'},hero:{borderRadius:28,padding:23,minHeight:220,justifyContent:'center',overflow:'hidden'},eyebrow:{color:'#B9D4FF',fontSize:10,fontWeight:'800',letterSpacing:2},heroTitle:{color:'white',fontSize:38,fontWeight:'900',lineHeight:42,marginTop:13},heroSub:{color:'#D5DDF0',fontSize:13,marginTop:9},cta:{backgroundColor:'#E9F1FF',paddingVertical:11,paddingHorizontal:15,borderRadius:15,alignSelf:'flex-start',marginTop:17},section:{marginTop:8,gap:5},heading:{fontSize:21,fontWeight:'800'},tile:{width:148,height:148,borderRadius:20,backgroundColor:'#202638'}});
