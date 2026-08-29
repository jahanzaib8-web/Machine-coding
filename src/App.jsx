import React from 'react';
import './App.css';

function App() {
  return (
    <div>
      <button popovertarget="my-popover">
        Click Me to show popover
      </button>

      <div id="my-popover" popover="auto">
        <div>My Popover Content</div>
        <h1>Hey there, how are you?</h1>
        <button popovertarget="my-popover" popovertargetaction="hide">
          Close Popover
        </button>
      </div>
    </div>
  );
}

export default App;