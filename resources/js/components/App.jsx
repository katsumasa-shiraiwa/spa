import React from 'react';
import ReactDOM from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddTodo from './AddTodo';
import TodoList from "./TodoList";
import "./styles.css"
import { useState } from "react";

function App() {

	const [text, setText] = useState("");

	/* ↓state変数「addText」を定義 */
	const [addText, setAddText] = useState("");

	/* ↓関数onClickAddTextを定義 */
	const onClickAddText = () => {
		setAddText(text);
		setText("");
	}

	return (
       	// <Router>
		// 	<div style={{ padding: 20 }}>
		// 		<h1>Todo App</h1>
		// 		<nav>
		// 			<Link to="/" style={{ marginRight: 10 }}>一覧</Link>
		// 			<Link to="/add">追加</Link>
		// 		</nav>
		// 		<hr />
		// 		<Routes>
		// 			<Route path="/" element={<TodoList />} />
		// 			<Route path="/add" element={<AddTodo />} />
		// 		</Routes>
		// 	</div>
		// </Router>
		<div style={{ padding: 20 }}>
			<h1>Todoリスト</h1>
			<hr />
			{/* <AddTodo text={setText} addText={setAddText} /> */}
			
			<input
				value={text}
				onChange={(event) => setText(event.target.value)}
			/>

			{/* ↓buttonを追加 */}
			<button onClick={onClickAddText}>追加</button>

			<p>リアルタイム：{text}</p>

			{/* ↓pタグを追加 */}
			<p>ボタンクリック：{addText}</p>
		</div>
   );
}

export default App;

if (document.getElementById('app')) {
	const Index = ReactDOM.createRoot(document.getElementById("app"));

	Index.render(
		<React.StrictMode>
			<App/>
		</React.StrictMode>
	)
}