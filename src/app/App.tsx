import { PhotoGallery } from "./components/PhotoGallery";
import { MusicSection } from "./components/MusicSection";
import { FinalMessage } from "./components/FinalMessage";
import { MusicPlayer } from "./components/MusicPlayer";

export default function App() {
  return (
    <div className="min-h-screen">
      <PhotoGallery />
      <MusicSection />
      <FinalMessage />
      <MusicPlayer />
    </div>
  );
}
