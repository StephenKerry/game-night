import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "./authContext";
import {
    getTonight,
    addToTonight as addToTonightAPI,
    removeFromTonight as removeFromTonightAPI,
    clearTonight as clearTonightAPI
} from "../api/games-api";

export const TonightContext = React.createContext(null); // eslint-disable-line

const TonightContextProvider = (props) => {
    const context = useContext(AuthContext);
    const [tonight, setTonight] = useState([]);

    // Load the user's Tonight list when they log in
    useEffect(() => {
        if (context.isAuthenticated) {
            getTonight().then(list => {
                setTonight(list);
            });
        }
    }, [context.isAuthenticated]);

    const addToTonight = async (game) => {
        const newTonight = await addToTonightAPI(game._id);
        setTonight(newTonight);
    };

    const removeFromTonight = async (game) => {
        const newTonight = await removeFromTonightAPI(game._id);
        setTonight(newTonight);
    };

    const clearTonight = async () => {
        const newTonight = await clearTonightAPI();
        setTonight(newTonight);
    };

    return (
        <TonightContext.Provider
            value={{
                tonight: context.isAuthenticated ? tonight : [],
                addToTonight,
                removeFromTonight,
                clearTonight
            }}
        >
            {props.children}
        </TonightContext.Provider>
    );
};

export default TonightContextProvider;