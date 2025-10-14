import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// APIのURL（Laravelで作成したTodo API）
const API_URL = 'http://localhost:8080/api/todos';

function AddTodo({text,setText,onClickAddText}) {
  

  return (
    <div className="container"> 
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button onClick={onClickAddText}>追加</button> {/* ボタンクリックでaddTodo実行 */}
    </div>
  );
}

export default AddTodo;