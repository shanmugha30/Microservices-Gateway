

import { configureStore } from '@reduxjs/toolkit'
import UserReducer from './userSlice';

import React from 'react'

export const appStore=configureStore({
    reducer:{
        user:UserReducer,
    }
});


