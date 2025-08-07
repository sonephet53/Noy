import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import List from "./list";
import NetworkInfo from './components/NetworkInfo'
const Router = () => {
    return (
        <BrowserRouter basename="/Noy">
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/list" element={<List />} />
            </Routes>
            <NetworkInfo />
        </BrowserRouter>
    )
}

export default Router