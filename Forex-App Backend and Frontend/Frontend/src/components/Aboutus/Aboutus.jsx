import React from 'react';
export default function Aboutus() {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'row', // Horizontal layout
    alignItems: 'center', // Vertically center content
    justifyContent: 'space-between', // Space evenly between text and image
    padding: '20px', // Add padding for spacing
    backgroundColor: '#F0F0F0', // Set background color
  };
  const textContainerStyle = {
    flex: 1, // Take up half of the container width
    padding: '20px', // Add padding for spacing
  };
  const imageContainerStyle = {
    flex: 1, // Take up half of the container width
    display: 'flex',
    justifyContent: 'center', // Horizontally center image
    alignItems: 'center', // Vertically center image
  };
  const imageStyle = {
    maxWidth: '90%', // Ensure the image doesn't exceed its container
    maxHeight: '120%', // Ensure the image doesn't exceed its container
  };
  return (
    <div style={containerStyle}>
      <div style={textContainerStyle}>
        <b>NatWest Group is a relationship bank for a digital world.
          We champion potential, breaking down barriers and building financial confidence.
          Manage your day-to-day banking and stay in control of your money by seeing where
          you're spending it, create budgets, and add accounts with other banks.
          You're on the move and so are the markets. Manage your account and
          trade on the go with power and ease on Natwest Forex-App.</b>
      </div>
      <div style={imageContainerStyle}>
        <img
          src="https://cdn.dribbble.com/users/2162645/screenshots/15911343/media/e698ebd40e6590757f80fdde5a6aa0ee.gif"
          alt="NatWest"
          style={imageStyle}
        />
      </div>
    </div>
  );
}