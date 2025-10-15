import React from 'react';
import ReactDOM from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddTodo from './AddTodo';
import TodoList from "./TodoList";
import "./styles.css"
import { useState } from "react";

function App() {
	const [text, setText] = useState("");

	const initialState = [];

	/* ↓state変数「addText」を定義 */
	const [addText, setAddText] = useState(initialState);

	/* ↓関数onClickAddTextを定義 */
	const onClickAddText = () => {
		setAddText([...addText,text]);
		setText("");
	}
	

	return (
		<div style={{ padding: 20 }}>
			<h1>Todoリスト</h1>
			<hr />
			<AddTodo 
				text={text}
				setText={setText}
				onClickAddText={onClickAddText}
			/>
			{addText.map((text, index) => (
				<li key={index}>
					{text}
				</li>
			))}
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