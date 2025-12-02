import React, { useState } from 'react';   // Import React and useState hook
import axios from 'axios';                 // Import Axios for making HTTP requests

function Fileupload() {
  // State to store the selected file
  const [file, setFile] = useState(null);

  // State to store the message (success or error)
  const [message, setMessage] = useState('');

  // Handle file selection from the input field
  const handleChange = (e) => {
    // Get the first selected file (assuming single file upload)
    setFile(e.target.files[0]);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form behavior (page reload)

    // If no file is selected, show an error message
    if (!file) return setMessage('Please select a file.');

    // Create FormData object to send the file via POST request
    const formData = new FormData();
    formData.append('file', file);  // Append the file under the key 'file'

    try {
      // Send the POST request to the backend upload endpoint
      const res = await axios.post('http://localhost:8181/upload', formData);

      // If upload is successful, display the server's message
      setMessage(res.data.message);
    } catch (err) {
      // If an error occurs, display a failure message
      setMessage('File upload failed.');
    }
  };

  // Component UI
  return (
    <div style={{ padding: '2rem' }}>
      {/* Form with file input and submit button */}
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleChange} />
        <button type="submit">Upload</button>
      </form>

      {/* Display upload status message if it exists */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Fileupload;  // Export the component
