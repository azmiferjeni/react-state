import React from "react";

function Child(props) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Child Component</h3>
      <p>Message from parent: {props.msg}</p>
    </div>
  );
}

export default Child;
