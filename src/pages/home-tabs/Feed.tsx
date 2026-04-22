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
  IonToolbar,
  IonImg
} from "@ionic/react";

import { thumbsUpOutline, chatboxOutline, shareOutline } from "ionicons/icons";

type Game = {
  name: string;
  image?: string;
};

const Feed: React.FC = () => {

  const games: Game[] = [
    { name: 'Pokemon Yellow', image: '/assets/pokemon.png' },
    { name: 'Will', image: '/assets/will.png' },
    { name: 'Wistoria', image: '/assets/wistoria.png' },
    { name: 'Pac-Man', image: '/assets/ragna.png'},
    { name: 'Finn', image: '/assets/finn.png' }
  ];

  const defaultImage = "/assets/default.jpg";

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          {games.map((item, index) => (
            <IonCard key={index}>

            
              <IonImg
                src={item.image || defaultImage}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <IonCardHeader>
                <IonCardTitle>{item.name}</IonCardTitle>
                <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
              </IonCardHeader>

              <IonCardContent>
                Here's a small text description for the card content.
              </IonCardContent>

              <IonGrid>
                <IonRow>
                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={thumbsUpOutline} />
                      <IonLabel style={{ marginLeft: "5px" }}>Like</IonLabel>
                    </IonButton>
                  </IonCol>

                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={chatboxOutline} />
                      <IonLabel style={{ marginLeft: "5px" }}>Comment</IonLabel>
                    </IonButton>
                  </IonCol>

                  <IonCol>
                    <IonButton fill="clear" expand="full">
                      <IonIcon icon={shareOutline} />
                      <IonLabel style={{ marginLeft: "5px" }}>Share</IonLabel>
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

export default Feed;