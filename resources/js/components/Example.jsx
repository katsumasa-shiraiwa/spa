import React from 'react';
import ReactDOM from 'react-dom/client';

function Example() {
    return (
       <div className="container">
           <div className="row justify-content-center">
               <div className="col-md-8">
                   <div className="card">
                       <div className="card-header">ToDo App</div>

                       <div className="card-body">

							{ /* form */ }
							<form>
								<h2>タスクの追加</h2>

								<div className="form-group">
									<input 
										type="text" 
										className="form-control" 
										name="text" 
										autoComplete="off" />
								</div>
								
								<button 
									type="submit"
									className="btn btn-primary"
									>追加</button>
							</form>

							{ /* list */ }
							<div className="todo-list mt-3">
								<h2>タスク一覧</h2>
								<ul>
									<li><input type="checkbox" /> あいうえお</li>
									<li><input type="checkbox" defaultChecked /> かきくけこ</li>
								</ul>
							</div>
                           
						</div>
                   </div>
               </div>
           </div>
       </div>
   );
}

export default Example;

if (document.getElementById('example')) {
    const Index = ReactDOM.createRoot(document.getElementById("example"));

    Index.render(
        <React.StrictMode>
            <Example/>
        </React.StrictMode>
    )
}
