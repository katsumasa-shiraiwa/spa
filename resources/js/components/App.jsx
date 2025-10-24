import React from 'react';
import ReactDOM from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddTodo from './AddTodo';
import TodoList from "./TodoList";
import TodoCompleteList from "./TodoCompleteList";
import "./styles.css"
import { useState } from "react";

function App() {
	const [text, setText] = useState("");

	/* ↓state変数「addText」を定義 */
	const [addText, setAddText] = useState([]);

	const [completeText, setCompleteText] = useState([]);

	/* ↓関数onClickAddTextを定義 */
	const onClickAddText = () => {
		setAddText([...addText,text]);
		setText("");
	}

	const onClickDelText = (i) => {
		setAddText(addText.filter((item, index) => index !== i));
	}

	const onClickUpdText = (i) => {
		setAddText(addText.map((item, index) => index === i ? text : item));
		setText("");
	}
	
	const onClickDelAll = () => {
		setAddText([]);
	}

	const onClickCompleteText = (i) =>{
		setCompleteText([...completeText,addText[i]]);
		setAddText(addText.filter((item, index) => index !== i));
	}

	const onClickDelCompleteText = (i) => {
		setCompleteText(completeText.filter((item, index) => index !== i));
	}

	return (
		<div style={{ padding: 20 }}>
			<h1>Todoリスト</h1>
			<button onClick={onClickDelAll}>
				全削除
			</button>
			<hr />
			<AddTodo 
				text={text}
				setText={setText}
				onClickAddText={onClickAddText}
			/>
			<TodoList
				addText={addText}
				onClickUpdText={onClickUpdText}
				onClickDelText={onClickDelText}
				onClickCompleteText={onClickCompleteText}
			/>
			<TodoCompleteList
				completeText={completeText}
				onClickDelCompleteText={onClickDelCompleteText}
			/>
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