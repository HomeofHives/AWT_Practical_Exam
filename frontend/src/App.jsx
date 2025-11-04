import { useState, useEffect } from 'react';
import ComplaintForm from './components/Complaintform';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:5000/api/data')
      .then(response => response.json())
      .then(data => {
        setMessage(data.message);
        console.log(data)
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setMessage('Failed to load data.');
      });
  }, []);

  return (
    <>
      <ComplaintForm></ComplaintForm>
      {/* <div className="App">
        <h1>COMPLAINT MANAGEMENT FORM</h1>
        <p>Data from Server: **{message}**</p>
      </div> */}
    </>
  );
}

export default App;