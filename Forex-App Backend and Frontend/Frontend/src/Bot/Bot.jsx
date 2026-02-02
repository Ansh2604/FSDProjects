import React from 'react';
import ChatBot from 'react-simple-chatbot';
import { ThemeProvider } from 'styled-components';

const theme = {
  background: 'white',
  fontFamily: 'Arial, sans-serif',
  headerBgColor: 'blue',
  headerFontColor: 'white',
  headerFontSize: '16px',
  botBubbleColor: 'blue',
  botFontColor: 'white',
  userBubbleColor: 'white',
  userFontColor: 'black',
};

const steps = [
  {
    id: '0',
    message: 'Hey User!',
    trigger: '1',
  },
  {
    id: '1',
    message: 'Can I have your name, please?',
    trigger: '2',
  },
  {
    id: '2',
    user: true,
    trigger: '3',
  },
  {
    id: '3',
    message: 'Hi {previousValue}, how can I help you with Curreny Transfer?',
    trigger: '4',
  },
  {
    id: '4',
    options: [
      { value: 1, label: 'View Products' },
      { value: 2, label: 'Help' },
    ],
    end: true,
  },
];

const config = {
  floating: true,
};

function Bot() {
  return (
    <div className="Newbot">
      <ThemeProvider theme={theme}>
        <ChatBot
          headerTitle="Cora"
          steps={steps}
          {...config}
        />
      </ThemeProvider>
    </div>
  );
}

export default Bot;
