import {
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs
} from "@ionic/react";

import { Route, Redirect } from "react-router-dom";

import Feed from "./home-tabs/Feed";
import Favorites from "./home-tabs/Favorites";
import Search from "./home-tabs/Search";

import { bookOutline, searchOutline, starOutline } from "ionicons/icons";

const Home: React.FC = () => {

  const tabs = [
    { name: 'Feed', tab: 'feed', url: '/app/home/feed', icon: bookOutline },
    { name: 'Favorites', tab: 'favorites', url: '/app/home/favorites', icon: starOutline },
    { name: 'Search', tab: 'search', url: '/app/home/search', icon: searchOutline },
  ];

  return (
    <IonTabs>

      <IonRouterOutlet>
        <Route exact path="/app/home/feed">
          <Feed />
        </Route>

        <Route exact path="/app/home/favorites">
          <Favorites />
        </Route>

        <Route exact path="/app/home/search">
          <Search />
        </Route>

        <Route exact path="/app/home">
          <Redirect to="/app/home/feed" />
        </Route>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        {tabs.map((item) => (
          <IonTabButton key={item.tab} tab={item.tab} href={item.url}>
            <IonIcon icon={item.icon} />
            <IonLabel>{item.name}</IonLabel>
          </IonTabButton>
        ))}
      </IonTabBar>

    </IonTabs>
  );
};

export default Home;