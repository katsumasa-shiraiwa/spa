import React, { useState } from 'react';

function TodoList({addText,onClickUpdText,onClickDelText,onClickCompleteText}) {
  
  return (
    <div className="containerList">
      <h2>
        Todo一覧
      </h2>
        <ul>
          {addText.map((text, index) => (
            <li key={index}>
              ・{text}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => onClickCompleteText(index)}>
                  完了
                </button>
                <button onClick={() => onClickUpdText(index)}>
                  更新
                </button>
                <button onClick={() => onClickDelText(index)}>
                  削除
                </button>
              </div>
            </li>
          ))}
        </ul>
    </div>
  );
}

export default TodoList;