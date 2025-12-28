import { useState, useEffect } from 'react';
import io from 'socket.io-client';

const useHandTracking = (serverUrl = 'http://localhost:5000') => {
  const [handData, setHandData] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socket = io(serverUrl);

    socket.on('connect', () => {
      console.log('Connected to Hand Tracking Server');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from Hand Tracking Server');
      setIsConnected(false);
    });

    socket.on('hand_data', (data) => {
      // Data structure: { hands: [[{id:0, x:..., ...}, ...], ...] }
      if (data && data.hands) {
        setHandData(data.hands);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [serverUrl]);

  return { handData, isConnected };
};

export default useHandTracking;
