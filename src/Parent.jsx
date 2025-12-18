import React, { Component } from "react";
import Child from "./Child";

class Parent extends Component {
  constructor() {
    super();
    this.state = {
      count: "0", 
      message: "Hello from parent"
    };
  }

  increaseCount = () => {
    this.setState({ count: this.state.count + 1 }); 
    
  };

  render() {
    return (
      <div>
        <h2>Parent Component</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increaseCount}>Increase</button>

        <Child msgg={this.state.message} />
        {/* ❌ BUG: wrong prop name msgg instead of msg */}
      </div>
    );
  }
}

export default Parent;
