import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { retry } from "@reduxjs/toolkit/query";
import axios from "axios";
import { activeAnimations } from "framer-motion";
import { AArrowDownIcon } from "lucide-react";
import { act } from "react";
import { data } from "react-router-dom";


// Запрос к Django для отправки данных на Email
export const requestReset = createAsyncThunk(
    'resetPassword/requestReset',
    async (email, { rejecWithValue }) => {
        console.log('Отправляем на сервер ', email) // проверка
        try{
            const response = await axios.post('http://127.0.0.1:8000/api/request-password-reset/', { email });
            console.log('Ответ от сервира ', response,data); // проверка
            return response.data;
        } catch (err) {
            console.log('ошибка при запросе ', err.response?.data || err.message);
            return rejecWithValue(err.response?.data || err.message);
        }
    }
);

// Проверка Кода
export const verifyCode = createAsyncThunk(
    'resetPassword/verifyCode',
    async ( {email, code}, { rejecWithValue }) => {
        console.log('отправляем на сервер ',{ email, code }) // проверка
        try{
            const response = await axios.post('http://127.0.0.1:8000/api/virify-code/', { email, code });
            return response.data;
        } catch (err) {
            return rejecWithValue(err.response?.data || 'Ошибка проверки кода');
        }
    }
);

// Изминение пароля
export const changePassword = createAsyncThunk(
    'resetPassword/changePassword',
    async ({ email, code, new_password }, { rejecWithValue }) => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/reset-password/', { email, code, new_password });
            return response.data;
        } catch (err) {
            return rejecWithValue(err.response?.data || 'Ошибка изминение пароля');
        }
    }
);

const resetPasswordSlice = createSlice({
    name: 'resetPassword',
    initialState: {
        loading: false,
        error: null,
        requestSuccess: null,
        verifySuccess: null,
        changeSuccess: null,
        step: 1,
        email: '',
    },
    reducers: {
        setStep: (state, action) => {
            state.step = action.payload;
        },
        setEmail: (state, action) => {
            state.email = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(requestReset.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(requestReset.fulfilled, (state, action) => {
                state.loading = false;
                state.requestSuccess = action.payload.message;
                state.step = 2;
            })
            .addCase(requestReset.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload || 'Неизвестноя ошибка';
            })

            .addCase(verifyCode.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyCode.fulfilled, (state, action) => {
                state.loading = false;
                state.verifySuccess = action.payload.message;
                state.step = 3;
            })
            .addCase(verifyCode.rejected, (state, action) => {
                state.loading = false,
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload || 'Неизвестноя ошибка';
            })

            .addCase(changePassword.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                state.loading = false;
                state.changeSuccess = action.payload;
                state.step = 1;
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string'
                    ? action.payload
                    : action.payload || 'Неизвестноя ошибка';
            });
    }
})

export const  { setStep, setEmail } = resetPasswordSlice.actions;
export default  resetPasswordSlice.reducer