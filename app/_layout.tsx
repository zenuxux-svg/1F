import React, { useEffect } from 'react';
import { Stack, usePathname } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Audio } from 'expo-av';
import { MiniPlayer } from '../src/components/MiniPlayer';
import { useMusicStore } from '../src/store/useMusicStore';
import { useColors } from '../src/components/useColors';
import { PlaybackProvider } from '../src/store/PlaybackProvider';
export default function RootLayout(){
 const c=useColors();
 return <PlaybackProvider><View style={{flex:1,backgroundColor:c.bg}}><StatusBar style={useMusicStore.getState().theme==='dark'?'light':'dark'}/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:c.bg},animation:'fade'}}/><View style={styles.mini}><MiniPlayer/></View></View></PlaybackProvider>;
}
const styles=StyleSheet.create({mini:{position:'absolute',left:12,right:12,bottom:Platform.OS==='web'?12:24,zIndex:20}});
