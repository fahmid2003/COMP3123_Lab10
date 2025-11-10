import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import DataEntryForm from './MyForm'; 

function App() {
  return (
    // We are replacing the default <header> content with our form.
    <div className="App">
      <DataEntryForm />
    </div>
  );
}

export default App;
