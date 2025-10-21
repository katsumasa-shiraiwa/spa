import React, { useState } from 'react';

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