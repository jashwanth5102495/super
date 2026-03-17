import TimedCards from "./components/TimedCards";

const cards = [
  {
    id: 1,
    title: "Store",
    subtitle: "Retail · Shopping",
    image: "https://picsum.photos/seed/store/1600/900",
  },
  {
    id: 2,
    title: "TikTok",
    subtitle: "Social · Short Video",
    image: "https://picsum.photos/seed/tiktok/1600/900",
  },
  {
    id: 3,
    title: "Twitter",
    subtitle: "Social · Microblogging",
    image: "https://picsum.photos/seed/twitter/1600/900",
  },
];

function App() {
  return <TimedCards cards={cards} interval={4} />;
}

export default App;
