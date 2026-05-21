import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Products from './ThinkingInReact/Page';
import Game from './TicTacToe/Page';

function App() {
    return (
        <BrowserRouter>
            {/* Navigation */}
            <nav style={{marginBottom: '20' + 'px'}}>
                <Link to="/products">Products</Link> |{" "}
                <Link to="/tictactoe">TicTacToe</Link>
            </nav>

            {/* Routes */}
            <Routes>
                <Route path="/products" element={<Products />} />
                <Route path="/tictactoe" element={<Game />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App