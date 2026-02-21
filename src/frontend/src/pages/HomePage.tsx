import Home from '../components/sections/Home';
import NeuralNetworkBackground from '../components/NeuralNetworkBackground';

export default function HomePage() {
  return (
    <div className="relative">
      <NeuralNetworkBackground />
      <Home />
    </div>
  );
}
