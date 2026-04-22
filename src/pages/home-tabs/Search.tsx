import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonLabel,
  IonList,
  IonMenuButton,
  IonPage,
  IonRow,
  IonSearchbar,
  IonTitle,
  IonToolbar,
  IonImg
} from "@ionic/react";

import { thumbsUpOutline, chatboxOutline, shareOutline } from "ionicons/icons";
import { useState, useEffect } from "react";

type Game = {
  name: string;
  details: string;
  image: string;
};

const Search: React.FC = () => {

  const games: Game[] = [
    { name: 'Pokemon Yellow', details: "I love Pikachu", 
        image: '/assets/pokemon.png' },
    { name: 'Will', details: "Will Serfort is the protagonist of Wistoria...",
        image: '/assets/will.png' },
    { name: 'Wistoria', details: "Wistoria: Wand and Sword is a Japanese manga...", 
        image: '/assets/wistoria.png' },
    { name: 'Ragna', details: "Ragna is a dragon hunter...", 
        image: '/assets/ragna.png' },
    { name: 'Finn', details: "Finn is a dwarf...", 
        image: '/assets/finn.png' }
  ];

  const defaultImage = "/assets/default.png";

  const [searchText, setSearchText] = useState('');
  const [filtered, setFilteredGames] = useState<Game[]>(games);

  useEffect(() => {
    const debounce = setTimeout(() => {
      const result = games.filter(game =>
        game.name.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredGames(result);
    }, 400);

    return () => clearTimeout(debounce);
  }, [searchText]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Search</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <IonSearchbar
          placeholder="Search Games"
          value={searchText}
          debounce={0}
          onIonInput={(e) => setSearchText(e.detail.value!)}
        />

        <IonList>
          {filtered.map((item, index) => (
            <IonCard key={index}>

              <IonImg
                src={item.image || defaultImage}
                style={{ height: "400px", objectFit: "cover" }}
              />

              <IonCardHeader>
                <IonCardTitle>{item.name}</IonCardTitle>
                <IonCardSubtitle>{item.details}</IonCardSubtitle>
              </IonCardHeader>

              <IonCardContent>
                Anime
              </IonCardContent>

              <IonGrid>
                <IonRow>
                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={thumbsUpOutline} />
                      <IonLabel style={{ marginLeft: '5px' }}>Like</IonLabel>
                    </IonButton>
                  </IonCol>

                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={chatboxOutline} />
                      <IonLabel style={{ marginLeft: '5px' }}>Comment</IonLabel>
                    </IonButton>
                  </IonCol>

                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={shareOutline} />
                      <IonLabel style={{ marginLeft: '5px' }}>Share</IonLabel>
                    </IonButton>
                  </IonCol>
                </IonRow>
              </IonGrid>

            </IonCard>
          ))}
        </IonList>

      </IonContent>
    </IonPage>
  );
};

export default Search;