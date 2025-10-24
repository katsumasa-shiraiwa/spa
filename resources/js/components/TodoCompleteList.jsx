import React, { useState } from 'react';

function TodoCompleteList({completeText,onClickDelCompleteText}){

    return(
        <div className="containerList">
            <h2>
                Todo完了一覧
            </h2>
            <ul>
                {completeText.map((text, index) => (
                    <li key={index}>
                        ・{text}
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button onClick={() => onClickDelCompleteText(index)}>
                                削除
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoCompleteList;