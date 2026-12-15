import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '../../src/components/useColors';
export default function TabLayout(){const c=useColors();return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:c.accent,tabBarInactiveTintColor:c.muted,tabBarStyle:{position:'absolute',bottom: PlatformBottom(),left:18,right:18,height:68,borderRadius:25,borderTopWidth:0,backgroundColor:c.glass,elevation:0,paddingTop:8,paddingBottom:8},tabBarBackground:()=>null,sceneStyle:{backgroundColor:c.bg}}}>
 <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:({color,size})=><Ionicons name="home" color={color} size={size}/>}}/>
 <Tabs.Screen name="explore" options={{title:'Explore',tabBarIcon:({color,size})=><Ionicons name="compass" color={color} size={size}/>}}/>
 <Tabs.Screen name="library" options={{title:'Library',tabBarIcon:({color,size})=><Ionicons name="albums" color={color} size={size}/>}}/>
 <Tabs.Screen name="search" options={{title:'Search',tabBarIcon:({color,size})=><Ionicons name="search" color={color} size={size}/>}}/>
 </Tabs>}
function PlatformBottom(){return 94;}
