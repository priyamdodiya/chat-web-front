// src/redux/messageSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Fetch messages
export const fetchMessages = createAsyncThunk(
  'messages/fetchMessages',
  async (receiverId, { rejectWithValue }) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get(`https://chat-app-6z87.onrender.com/api/v1/message/${receiverId}`);
      const data = Array.isArray(res.data) ? res.data : []; // Ensure it's an array
      localStorage.setItem(`messages_${receiverId}`, JSON.stringify(data));
      return data;
    } catch (error) {
      const saved = localStorage.getItem(`messages_${receiverId}`);
      return saved ? JSON.parse(saved) : rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Send message
export const sendMessage = createAsyncThunk(
  'messages/sendMessage',
  async ({ receiverId, message, senderId,socket }, { rejectWithValue }) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(`https://chat-app-6z87.onrender.com/api/v1/message/send/${receiverId}`, {
        message,
      });

      const sent = {
        ...res.data,
        senderId,
        receiverId,
        message,
      };

      const existing = JSON.parse(localStorage.getItem(`messages_${receiverId}`)) || [];
      const updated = [...existing, sent];
      localStorage.setItem(`messages_${receiverId}`, JSON.stringify(updated));

socket?.emit("sendMessage", sent);

      return sent;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Slice
const messageSlice = createSlice({
  name: 'messages',
  initialState: {
    items: [], // This must be an array
    loading: false,
    error: null,
  },
  reducers: {
    clearMessages: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
        console.log("Fetched Messages:", state.items);
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        if (!Array.isArray(state.items)) {
          state.items = []; // fallback if it ever becomes invalid
        }
        state.items.push(action.payload);
        console.log("Sent Message:", action.payload);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearMessages } = messageSlice.actions;
export default messageSlice.reducer;
