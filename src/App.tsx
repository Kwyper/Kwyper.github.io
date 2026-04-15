import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AgGridReact } from 'ag-grid-react'; // React Data Grid Component
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the Data Grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the Data Gri
import Draggable from 'react-draggable';
import YouTube from 'react-youtube';
// @ts-ignore
import Minesweeper from 'minesweeper';
interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const onPlayerReady = (event: any) => {
    //event.target.playVideo();
    console.log(event)
  };
  const [items, setItems] = useState<TodoItem[]>([]);
  const [input, setInput] = useState('');
  const [count, setCount] = useState(0)
  const [rowData, setRowData] = useState([
    { make: "Tesla", model: "Model Y", price: 64950, electric: true },
    { make: "Ford", model: "F-Series", price: 33850, electric: false },
    { make: "Toyota", model: "Corolla", price: 29600, electric: false },
  ]);
  const [colDefs] = useState([
    { field: "make" },
    { field: "model" },
    { field: "price" },
    { field: "electric" }
  ] as any);
  const game = new Minesweeper(10, 10, 10); // width, height, mines
  
  // const canvasRef = useRef<HTMLCanvasElement>(null)
  function bruh(e: any){
    setRowData([{ make: e.screenX, model: e.screenY, price: 0, electric: false }]);
  }
  const addItem = () => {
    if (input.trim()) {
      setItems([...items, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };
  const toggleItem = (id: number) => {
  setItems(items.map(item => 
    item.id === id ? { ...item, completed: !item.completed } : item
  ));
    
};
  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <button>Add more rows</button>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <div>
        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={addItem}>Add</button>
        
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <input 
                type="checkbox" 
                checked={item.completed}
                onChange={() => toggleItem(item.id)}
              />
              <span style={{textDecoration: item.completed ? 'line-through' : 'none'}}>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Draggable>
        <div>
          <YouTube
            videoId="zKx1VJsLsfk"
            onReady={onPlayerReady}
          />
        </div>
      </Draggable>
      <div>
        <h1>MINES</h1>
        <button onClick={() => {game.reveal(0, 0);}}>PLAY</button>
      </div>
      <Draggable onDrag={bruh}>
      <div
        className="ag-theme-quartz" // applying the Data Grid theme
        style={{ height: 1000, width: 2000 }} // the Data Grid will fill the size of the parent container
      >
        <AgGridReact
            rowData={rowData}
            columnDefs={colDefs}
        />
      </div>
      </Draggable>
    </>
  )
}

export default App
