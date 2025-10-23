import React, { useState } from 'react';

function TodoCompleteList({completeText}){

    return(
        <div className="containerList">
            <h2>
                Todo完了一覧
            </h2>
            <ul>
                {completeText.map((text, index) => (
                    <li key={index}>
                        ・{text}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoCompleteList;