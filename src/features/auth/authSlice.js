import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    // user : {Email : "namrata@123"},
    user : null,
    isLoading : false,
    isSuccess : false,
    isError : false,
    errorMessage : ""  // message ayega yha but false k bad b message chl rha h
}

const authSlice = createSlice({

    name : 'auth',
    initialState,
    reducers : {}
})

export default authSlice.reducer;


 
// rxslice is a short key to create Redux slices easily with less boilerplate code.
  