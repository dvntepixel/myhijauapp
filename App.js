import React, { useState } from 'react';

import LoginScreen        from './screen/Loginscreen';
import HomeScreen         from './screen/Homescreen';
import LogRecyclingScreen from './screen/cameraroll';
import ProgressScreen     from './screen/progresstracker';
import RewardsScreen      from './screen/Rewardsscreen';
import MapScreen          from './screen/Mapscreen';
import RankingScreen      from './screen/Rankingscreen';
import MissionsScreen     from './screen/Missionscreen';
import HelpdeskScreen     from './screen/Helpdeskscreen';
import SettingScreen     from './screen/Settingscreen';
import EditProfileScreen  from './screen/EditProfilescreen';

const SCREENS = {
  Login:        LoginScreen,
  Home:         HomeScreen,
  LogRecycling: LogRecyclingScreen,
  Progress:     ProgressScreen,
  Rewards:      RewardsScreen,
  Map:          MapScreen,
  Ranking:      RankingScreen,
  Missions:     MissionsScreen,
  Helpdesk:     HelpdeskScreen,
  Settings:     SettingScreen,
  EditProfile: EditProfileScreen,
};

export default function App() {
  const [stack, setStack] = useState(['Login']);
  const currentScreen = stack[stack.length - 1];
  const CurrentComponent = SCREENS[currentScreen] || HomeScreen;
 
  const navigation = {
    navigate: (name) => setStack((prev) => [...prev, name]),
    goBack:   () => setStack((prev) => prev.length > 1 ? prev.slice(0, -1) : prev),
  };
 
  return <CurrentComponent navigation={navigation} />;
}
 