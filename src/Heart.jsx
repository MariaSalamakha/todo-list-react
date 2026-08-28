import { Component } from "react";

export class Heart extends Component {
   constructor() {
     super();
   }

   state = {
      userInput: "",
      toDo: []
   }

   onChangeEvent (e) {
    this.setState({userInput: e})
   }

   addItem (apple) {
    if ((apple === "") || (apple === " ")) {
           alert ("Please enter a task!")
    }
    else{
       let listArray = this.state.toDo;
       listArray.push(apple);
       this.setState({toDo: listArray, userInput : ""})
   }}
   crossword (e) {
    const one = e.target;
    one.classList.toggle('crossed');
   }

   deleteItem() {
    let listArray = this.state.toDo;
    listArray = [];
    this.setState({toDo: listArray})
   }
   
   onFormSubmit(e) {
     e.preventDefault();
   }
   render() {
     return(
            <form onSubmit={this.onFormSubmit}>
                <div className='container'>
                  <input type="text" placeholder="What you are going to do today?" 
                   onChange={(e) => {this.onChangeEvent(e.target.value)}} value ={this.state.userInput}/>
                </div>
                <div className='container'>
                   <button onClick={() => this.addItem (this.state.userInput)} className="btn btn-add">Add
                   </button>
                </div>
                <div className='container'>
                   <button onClick={() => this.deleteItem ()} className="btn btn-delete">Delete
                   </button>
                </div>
                <div className='container'>
                   <ul>
                   {this.state.toDo.map((item,index) => (
                      <li onClick ={this.crossword} key ={index} >{item}</li>)
                   )}
                   </ul>
                </div>
            </form>
     )
   }
}