import { useState } from 'react';

// Estilos
import '@assets/styles/root.css';
import '@root/style.css';
import './App.css';

// Imagem
import restaurantImage from './assets/restaurante.webp';
import Navigation from './components/Navigation.jsx';
import Cards from './components/Cards.jsx';

// Função da aplicação
function App() {
	const [selectedCategory, setSelectedCategory] = useState(0);
	
	return (
		<>
			<div className="container">
				<div className="banner">
					<img src={restaurantImage} alt="Imagem do Restaurante" />
				</div>

				<Navigation
					selectedCategory={selectedCategory}
					setSelectedCategory={setSelectedCategory}
				/>
				
				<Cards selectedCategory={selectedCategory} />
			</div>
		</>
	);
}

export default App;
